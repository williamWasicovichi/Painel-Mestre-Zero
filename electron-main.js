const { app, BrowserWindow, Tray, Menu, globalShortcut, shell, nativeImage, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
const fs = require('fs');
const { startDesktopServer, installSymbioteBridge } = require('./desktop-server.js');

const PORT = 8765;
const HOST = '127.0.0.1';
const GH_OWNER = 'williamWasicovichi';
const GH_REPO = 'Painel-Mestre-Zero';

let mainWindow = null;
let tray = null;
let serverInstance = null;
let isOverlay = false;
let currentOpacity = 1;
let isQuitting = false;

// Estado do Auto-Updater do Painel
const updaterState = {
    status: 'idle', // idle | checking | available | not-available | downloading | downloaded | error
    currentVersion: app.getVersion(),
    availableVersion: null,
    progress: 0,
    message: ''
};

// Trava de instância única (reabre a janela da bandeja se o painel já estiver aberto)
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
    isQuitting = true;
    app.quit();
} else {
    app.on('second-instance', () => showMainWindow());
}

function getDataDir() {
    if (app.isPackaged) {
        return path.join(app.getPath('userData'), 'dados');
    }
    return path.join(__dirname, 'dados-desktop');
}

function getUpdaterConfigPath() {
    return path.join(app.getPath('userData'), 'updater-config.json');
}

function readUpdaterToken() {
    try {
        const cfgPath = getUpdaterConfigPath();
        if (!fs.existsSync(cfgPath)) return '';
        const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
        return String(parsed.token || '').trim();
    } catch {
        return '';
    }
}

function saveUpdaterToken(token) {
    const clean = String(token || '').trim();
    fs.mkdirSync(app.getPath('userData'), { recursive: true });
    fs.writeFileSync(getUpdaterConfigPath(), JSON.stringify({ token: clean }, null, 2), 'utf8');
    return clean;
}

// ==========================================
// AUTO-UPDATER DO PAINEL (GITHUB PRIVADO)
// ==========================================

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

autoUpdater.on('checking-for-update', () => {
    updaterState.status = 'checking';
    updaterState.message = 'Verificando atualizações...';
});

autoUpdater.on('update-available', (info) => {
    updaterState.status = 'available';
    updaterState.availableVersion = info?.version || 'nova';
    updaterState.message = `Versão ${updaterState.availableVersion} disponível!`;
});

autoUpdater.on('update-not-available', () => {
    updaterState.status = 'not-available';
    updaterState.availableVersion = null;
    updaterState.message = 'Você já está na versão mais recente.';
});

autoUpdater.on('download-progress', (prog) => {
    updaterState.status = 'downloading';
    updaterState.progress = Math.round(prog?.percent || 0);
    updaterState.message = `Baixando atualização... ${updaterState.progress}%`;
});

autoUpdater.on('update-downloaded', (info) => {
    updaterState.status = 'downloaded';
    updaterState.availableVersion = info?.version || updaterState.availableVersion;
    updaterState.progress = 100;
    updaterState.message = 'Atualização pronta! Clique para reiniciar e instalar.';
});

autoUpdater.on('error', (err) => {
    updaterState.status = 'error';
    updaterState.message = err?.message || 'Erro ao verificar atualização.';
});

async function checkAppUpdate() {
    if (!app.isPackaged) {
        updaterState.status = 'error';
        updaterState.message = 'Auto-update funciona apenas no aplicativo instalado (Setup.exe).';
        return updaterState;
    }
    const token = readUpdaterToken();
    if (!token) {
        updaterState.status = 'error';
        updaterState.message = 'Informe a Chave de Acesso (Token) para checar atualizações.';
        return updaterState;
    }
    autoUpdater.setFeedURL({
        provider: 'github',
        owner: GH_OWNER,
        repo: GH_REPO,
        private: true,
        token
    });
    try {
        await autoUpdater.checkForUpdates();
    } catch (err) {
        updaterState.status = 'error';
        updaterState.message = err.message;
    }
    return updaterState;
}

// ==========================================
// BANDEJA E CONTROLES DA JANELA
// ==========================================

function getWindowIconPath() {
    const icoPath = path.join(__dirname, 'assets', 'icon.ico');
    if (fs.existsSync(icoPath)) return icoPath;
    const pngPath = path.join(__dirname, 'assets', 'icon.png');
    if (fs.existsSync(pngPath)) return pngPath;
    return null;
}

function createTrayIcon() {
    const pngPath = path.join(__dirname, 'assets', 'icon.png');
    const icoPath = path.join(__dirname, 'assets', 'icon.ico');
    const chosen = fs.existsSync(pngPath) ? pngPath : (fs.existsSync(icoPath) ? icoPath : null);
    if (chosen) {
        return nativeImage.createFromPath(chosen).resize({ width: 16, height: 16 });
    }
    const size = 16;
    const buf = Buffer.alloc(size * size * 4);
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const idx = (y * size + x) * 4;
            const border = x === 0 || y === 0 || x === size - 1 || y === size - 1;
            if (border) {
                buf[idx] = 0x14; buf[idx + 1] = 0x11; buf[idx + 2] = 0x10; buf[idx + 3] = 0xff;
            } else {
                buf[idx] = 0x3b; buf[idx + 1] = 0x3b; buf[idx + 2] = 0xc9; buf[idx + 3] = 0xff;
            }
        }
    }
    return nativeImage.createFromBitmap(buf, { width: size, height: size });
}

function showMainWindow() {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
}

function toggleWindowDrawer() {
    if (!mainWindow) return;
    if (mainWindow.isVisible() && mainWindow.isFocused()) {
        mainWindow.hide();
    } else {
        showMainWindow();
    }
}

function setOverlayMode(enabled) {
    isOverlay = Boolean(enabled);
    if (mainWindow) {
        mainWindow.setAlwaysOnTop(isOverlay, isOverlay ? 'screen-saver' : 'normal');
        mainWindow.setVisibleOnAllWorkspaces(isOverlay, { visibleOnFullScreen: true });
    }
    rebuildTrayMenu();
    return isOverlay;
}

function rebuildTrayMenu() {
    if (!tray) return;
    const dataDir = getDataDir();
    const menu = Menu.buildFromTemplate([
        { label: 'Mostrar / Ocultar Painel (Alt+M)', click: () => toggleWindowDrawer() },
        {
            label: 'Modo Overlay (Sempre no topo)',
            type: 'checkbox',
            checked: isOverlay,
            click: (item) => setOverlayMode(item.checked)
        },
        { type: 'separator' },
        {
            label: 'Instalar Ponte no TaleSpire',
            click: () => {
                try {
                    const target = installSymbioteBridge(__dirname);
                    dialog.showMessageBox({
                        type: 'info',
                        title: 'Ponte Instalada',
                        message: 'Symbiote Ponte instalado com sucesso!',
                        detail: `Pasta: ${target}\n\nReinicie ou recarregue os Symbiotes no TaleSpire.`
                    });
                } catch (err) {
                    dialog.showErrorBox('Erro ao instalar Ponte', err.message);
                }
            }
        },
        { label: 'Abrir pasta de Dados', click: () => shell.openPath(dataDir) },
        { type: 'separator' },
        {
            label: 'Sair de verdade',
            click: () => {
                isQuitting = true;
                app.quit();
            }
        }
    ]);
    tray.setContextMenu(menu);
}

async function handleWindowControl(body = {}) {
    const dataDir = getDataDir();

    if (body.action === 'toggleOverlay') {
        const active = setOverlayMode(!isOverlay);
        return { ok: true, alwaysOnTop: active };
    }
    if (body.action === 'setOpacity') {
        currentOpacity = Math.max(0.45, Math.min(1, Number(body.opacity) || 1));
        if (mainWindow) mainWindow.setOpacity(currentOpacity);
        return { ok: true, opacity: currentOpacity };
    }
    if (body.action === 'openDataDir') {
        await shell.openPath(dataDir);
        return { ok: true, dataDir };
    }

    // --- Auto-Updater do Painel ---
    if (body.action === 'updaterStatus') {
        return { ok: true, updater: updaterState, hasToken: Boolean(readUpdaterToken()) };
    }
    if (body.action === 'updaterSaveToken') {
        saveUpdaterToken(body.token);
        return { ok: true, hasToken: Boolean(readUpdaterToken()) };
    }
    if (body.action === 'updaterCheck') {
        await checkAppUpdate();
        return { ok: true, updater: updaterState };
    }
    if (body.action === 'updaterDownload') {
        try {
            autoUpdater.downloadUpdate();
            return { ok: true, updater: updaterState };
        } catch (err) {
            return { ok: false, error: err.message };
        }
    }
    if (body.action === 'updaterInstall') {
        isQuitting = true;
        setImmediate(() => autoUpdater.quitAndInstall());
        return { ok: true };
    }

    return { ok: false, error: 'Ação desconhecida.' };
}

async function boot() {
    if (!gotLock) return;
    const dataDir = getDataDir();

    try {
        serverInstance = await startDesktopServer({
            rootDir: __dirname,
            dataDir,
            host: HOST,
            port: PORT,
            isElectron: true,
            onControl: handleWindowControl
        });
    } catch (err) {
        const isPortBusy = err?.code === 'EADDRINUSE' || String(err?.message || '').includes('EADDRINUSE');
        dialog.showErrorBox(
            isPortBusy ? 'Painel do Mestre já está aberto' : 'Erro ao iniciar servidor local',
            isPortBusy
                ? `Já existe uma instância rodando na porta ${PORT} (verifique os ícones ocultos perto do relógio ou pressione Alt+M).`
                : `Não foi possível abrir a porta ${PORT}.\nDetalhe: ${err.message}`
        );
        isQuitting = true;
        app.quit();
        return;
    }

    const windowIcon = getWindowIconPath();

    mainWindow = new BrowserWindow({
        width: 1280,
        height: 820,
        minWidth: 420,
        minHeight: 560,
        title: 'Painel do Mestre 5e',
        icon: windowIcon || undefined,
        backgroundColor: '#101114',
        autoHideMenuBar: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (url.startsWith(`http://${HOST}:${PORT}`)) {
            return { action: 'allow' };
        }
        shell.openExternal(url);
        return { action: 'deny' };
    });

    mainWindow.on('close', (event) => {
        if (!isQuitting) {
            event.preventDefault();
            mainWindow.hide();
        }
    });

    await mainWindow.loadURL(serverInstance.url);

    tray = new Tray(createTrayIcon());
    tray.setToolTip('Painel do Mestre 5e (Alt+M para mostrar/ocultar)');
    tray.on('click', () => toggleWindowDrawer());
    rebuildTrayMenu();

    globalShortcut.register('Alt+M', () => toggleWindowDrawer());

    // Verifica atualização silenciosamente 5 segundos após abrir (se instalado e com chave)
    if (app.isPackaged && readUpdaterToken()) {
        setTimeout(() => { checkAppUpdate().catch(() => {}); }, 5000);
    }
}

if (gotLock) {
    app.whenReady().then(boot);
}

app.on('before-quit', () => {
    isQuitting = true;
});

app.on('will-quit', () => {
    globalShortcut.unregisterAll();
    if (serverInstance?.server) {
        try { serverInstance.server.close(); } catch {}
    }
});

app.on('window-all-closed', (e) => {
    if (!isQuitting) e.preventDefault();
});