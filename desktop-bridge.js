(function () {
    const CLIENT_ID = 'cli_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
    window.__DM_DESKTOP_SERVER__ = true;
    window.__DM_CLIENT_ID__ = CLIENT_ID;

    // Se estiver rodando nativamente como Symbiote completo, não intercepta window.TS
    const hasNativeTs = Boolean(
        window.TS?.localStorage || window.com?.bouncyrock?.talespire?.localStorage
    );

    let ws = null;
    let symbioteOnline = false;
    let rpcSeq = 0;
    const pendingRpcs = new Map();

    function rpcCall(method, args = [], timeoutMs = 15000) {
        return new Promise((resolve, reject) => {
            if (!ws || ws.readyState !== WebSocket.OPEN || !symbioteOnline) {
                return reject(new Error('TaleSpire (Symbiote Ponte) desconectado.'));
            }
            const id = `${CLIENT_ID}_${++rpcSeq}`;
            const timer = setTimeout(() => {
                pendingRpcs.delete(id);
                reject(new Error(`Tempo esgotado na chamada ${method}.`));
            }, timeoutMs);

            pendingRpcs.set(id, { resolve, reject, timer });
            ws.send(JSON.stringify({ type: 'ts:rpc', id, method, args }));
        });
    }

    // Proxy transparente de window.TS (sem .localStorage para não interferir no salvamento em disco)
    const tsProxy = {
        hasInitialized: true,
        _isDesktopBridge: true,
        dice: {
            putDiceInTray: (diceTray, quiet) => rpcCall('dice.putDiceInTray', [diceTray, quiet]),
            evaluateDiceResultsGroup: (group) => rpcCall('dice.evaluateDiceResultsGroup', [group]),
            sendDiceResult: (groups, rollId) => rpcCall('dice.sendDiceResult', [groups, rollId])
        },
        chat: {
            send: (text, target) => rpcCall('chat.send', [text, target])
        },
        creatures: {
            getSelectedCreatures: () => rpcCall('creatures.getSelectedCreatures', []),
            getMoreInfo: (ids) => rpcCall('creatures.getMoreInfo', [ids])
        }
    };

    function applyBridgePresence(online) {
        symbioteOnline = Boolean(online);
        if (!hasNativeTs) {
            if (symbioteOnline) {
                window.TS = tsProxy;
            } else if (window.TS?._isDesktopBridge) {
                delete window.TS;
            }
        }
        window.dispatchEvent(new CustomEvent('ts:bridgeStatus', { detail: { symbioteOnline } }));
        updateBridgeBadge();
    }

    function connect() {
        const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
        try {
            ws = new WebSocket(`${proto}//${location.host}`);
        } catch {
            setTimeout(connect, 2000);
            return;
        }

        ws.onopen = () => {
            ws.send(JSON.stringify({
                type: 'hello',
                role: 'desktop',
                clientId: CLIENT_ID,
                isTop: window === window.top
            }));
        };

        ws.onmessage = (ev) => {
            let msg;
            try { msg = JSON.parse(ev.data); } catch { return; }

            if (msg.type === 'presence') {
                applyBridgePresence(msg.symbioteOnline);
            } else if (msg.type === 'ts:rpcResult') {
                const entry = pendingRpcs.get(msg.id);
                if (!entry) return;
                clearTimeout(entry.timer);
                pendingRpcs.delete(msg.id);
                if (msg.ok) entry.resolve(msg.result);
                else entry.reject(new Error(msg.error || 'Erro na Ponte TaleSpire.'));
            } else if (msg.type === 'ts:event') {
                if (msg.handler === 'handleRollResult' && typeof window.handleRollResult === 'function') {
                    window.handleRollResult(msg.event);
                } else if (msg.handler === 'handleCreatureSelectionChange' && typeof window.handleCreatureSelectionChange === 'function') {
                    window.handleCreatureSelectionChange(msg.event);
                } else if (msg.handler === 'handleChatMessage' && typeof window.handleChatMessage === 'function') {
                    window.handleChatMessage(msg.event);
                }
            } else if (msg.type === 'store:updated') {
                if (msg.senderId !== CLIENT_ID) {
                    window.dispatchEvent(new CustomEvent('ts:desktopStoreUpdated', {
                        detail: { scope: msg.scope }
                    }));
                }
            }
        };

        ws.onclose = () => {
            applyBridgePresence(false);
            for (const [id, entry] of pendingRpcs.entries()) {
                clearTimeout(entry.timer);
                entry.reject(new Error('Conexão local encerrada.'));
                pendingRpcs.delete(id);
            }
            setTimeout(connect, 2000);
        };
    }

    // ==========================================
    // CABEÇALHO LIMPO: STATUS + VERSÃO + ENGRENAGEM
    // ==========================================

    function updateBridgeBadge() {
        const badge = document.getElementById('dm-bridge-pill');
        if (!badge) return;
        badge.textContent = symbioteOnline ? '● TaleSpire: Conectado' : '○ TaleSpire: Offline';
        badge.style.color = symbioteOnline ? '#86efac' : '#fca5a5';
        badge.style.borderColor = symbioteOnline ? 'rgba(134,239,172,0.35)' : 'rgba(252,165,165,0.3)';
        badge.style.background = symbioteOnline ? 'rgba(21,128,61,0.16)' : 'rgba(153,27,27,0.16)';
    }

    async function mountDesktopBar() {
        if (window !== window.top) return; // não duplica dentro do iframe da Ficha
        const titleRow = document.querySelector('.dm-title-row');
        if (!titleRow || document.getElementById('dm-desktop-menu-wrap')) return;

        // Oculta o contador antigo de armazenamento (não é necessário no modo Desktop em disco)
        const storageBadge = document.getElementById('dm-storage-badge');
        if (storageBadge) storageBadge.style.display = 'none';

        let info = { isElectron: false, version: '' };
        try {
            const res = await fetch('/api/ping');
            info = await res.json();
        } catch {
            // segue com padrão
        }

        // Agrupa o título "PAINEL DO MESTRE" + status do TaleSpire juntos à esquerda
        const h1 = titleRow.querySelector('h1');
        const leftGroup = document.createElement('div');
        leftGroup.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;';
        if (h1) {
            titleRow.insertBefore(leftGroup, h1);
            leftGroup.appendChild(h1);
        } else {
            titleRow.prepend(leftGroup);
        }

        const pill = document.createElement('span');
        pill.id = 'dm-bridge-pill';
        pill.style.cssText = [
            'padding:2px 8px', 'border-radius:999px', 'font-size:11px', 'font-weight:700',
            'border:1px solid rgba(252,165,165,0.3)', 'white-space:nowrap', 'line-height:1.4'
        ].join(';');
        leftGroup.appendChild(pill);
        updateBridgeBadge();

        // Versão + botão de engrenagem + menu suspenso no canto superior direito
        const menuWrap = document.createElement('div');
        menuWrap.id = 'dm-desktop-menu-wrap';
        menuWrap.style.cssText = 'position:relative;display:flex;align-items:center;gap:6px;';

        const itemBtnStyle = [
            'width:100%', 'display:flex', 'align-items:center', 'justify-content:space-between',
            'gap:8px', 'background:#1a1e28', 'color:#e2e8f0', 'border:1px solid #2b3242',
            'border-radius:5px', 'padding:7px 9px', 'font-size:12px', 'font-weight:600',
            'cursor:pointer', 'text-align:left'
        ].join(';');

        menuWrap.innerHTML = `
            <span id="dm-version-badge"
                style="display:none;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:0.4px;color:#9398a3;background:#191a1f;border:1px solid #2e3038;border-radius:5px;padding:4px 7px;line-height:1;user-select:none;white-space:nowrap;"></span>

            <button type="button" id="btn-dm-gear" title="Configurações do Painel" aria-label="Configurações do Painel"
                style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;background:#1a1e28;color:#cbd5e1;border:1px solid #334155;border-radius:6px;cursor:pointer;padding:0;">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
            </button>

            <div id="dm-desktop-dropdown"
                style="display:none;position:absolute;top:calc(100% + 6px);right:0;width:240px;background:#12151d;border:1px solid #334155;border-radius:8px;padding:10px;box-shadow:0 12px 30px rgba(0,0,0,0.65);z-index:11000;flex-direction:column;gap:7px;">
                <div style="font-size:10px;font-weight:700;letter-spacing:0.06em;color:#94a3b8;text-transform:uppercase;padding-bottom:4px;border-bottom:1px solid rgba(255,255,255,0.08);">
                    Opções Desktop
                </div>

                ${info.isElectron ? `
                    <button type="button" id="btn-dm-overlay" style="${itemBtnStyle}" title="Alternar janela sempre no topo (Atalho: Alt+M)">
                        <span>📌 Modo Overlay</span>
                        <span id="lbl-dm-overlay" style="font-size:10px;color:#94a3b8;">OFF</span>
                    </button>

                    <div style="background:#1a1e28;border:1px solid #2b3242;border-radius:5px;padding:7px 9px;display:flex;flex-direction:column;gap:5px;">
                        <div style="display:flex;justify-content:space-between;font-size:11px;color:#cbd5e1;font-weight:600;">
                            <span>Opacidade</span>
                            <span id="lbl-dm-opacity" style="color:#94a3b8;">100%</span>
                        </div>
                        <input type="range" id="rng-dm-opacity" min="45" max="100" value="100" style="width:100%;cursor:pointer;margin:0;">
                    </div>

                    <button type="button" id="btn-dm-data-dir" style="${itemBtnStyle}" title="Abrir pasta dos arquivos salvos">
                        <span>📁 Pasta de Dados</span>
                    </button>

                    <button type="button" id="btn-dm-updates" style="${itemBtnStyle}" title="Atualizações do Painel do Mestre">
                        <span>🔄 Atualizações</span>
                    </button>
                ` : ''}

                <button type="button" id="btn-dm-install-bridge" style="${itemBtnStyle}" title="Copia o Symbiote Ponte direto para a pasta do TaleSpire">
                    <span>🔌 Instalar Ponte</span>
                </button>
            </div>
        `;

        titleRow.appendChild(menuWrap);

        const versionBadge = menuWrap.querySelector('#dm-version-badge');
        const gearBtn = menuWrap.querySelector('#btn-dm-gear');
        const dropdown = menuWrap.querySelector('#dm-desktop-dropdown');

        function syncVersionBadge(rawVer, updater = null) {
            const clean = String(rawVer || '').replace(/^v/i, '').trim();
            if (!clean || !versionBadge) return;
            const label = `v${clean}`;
            const hasUpd = updater && (updater.status === 'available' || updater.status === 'downloaded');
            versionBadge.textContent = hasUpd ? `${label} • Atualização` : label;
            versionBadge.style.display = 'inline-flex';
            versionBadge.style.cursor = info.isElectron ? 'pointer' : 'default';
            if (hasUpd) {
                versionBadge.style.borderColor = '#f59e0b';
                versionBadge.style.color = '#fde68a';
                versionBadge.style.background = 'rgba(245, 158, 11, 0.14)';
                versionBadge.title = `Versão ${label} — Nova versão v${updater.availableVersion} disponível (clique para atualizar)`;
            } else {
                versionBadge.style.borderColor = '#2e3038';
                versionBadge.style.color = '#9398a3';
                versionBadge.style.background = '#191a1f';
                versionBadge.title = info.isElectron
                    ? `Versão atual: ${label} (clique para verificar atualizações)`
                    : `Versão atual: ${label}`;
            }
        }

        if (info.version) {
            syncVersionBadge(info.version);
        }

        function setMenuOpen(open) {
            dropdown.style.display = open ? 'flex' : 'none';
            gearBtn.style.borderColor = open ? '#c93b3b' : '#334155';
            gearBtn.style.color = open ? '#ffffff' : '#cbd5e1';
        }

        gearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = dropdown.style.display === 'flex';
            setMenuOpen(!isOpen);
        });

        document.addEventListener('click', (e) => {
            if (!menuWrap.contains(e.target)) setMenuOpen(false);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setMenuOpen(false);
        });

        async function callCtrl(payload) {
            const res = await fetch('/api/window-control', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            return res.json();
        }

        async function openUpdatesModal() {
            setMenuOpen(false);
            document.getElementById('dm-updates-modal')?.remove();
            const wrap = document.createElement('div');
            wrap.id = 'dm-updates-modal';
            wrap.style.cssText = 'position:fixed;inset:0;z-index:11500;background:rgba(0,0,0,0.72);display:flex;align-items:center;justify-content:center;padding:16px;';
            wrap.innerHTML = `
                <div style="width:min(460px,100%);background:#14171f;border:1.5px solid #c93b3b;border-radius:8px;padding:14px;color:#f1f5f9;display:flex;flex-direction:column;gap:12px;font-size:12px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <strong style="font-size:14px;">🔄 Atualizações do Painel</strong>
                        <button type="button" id="upd-close" style="background:transparent;border:none;color:#94a3b8;font-size:16px;cursor:pointer;">✕</button>
                    </div>

                    <div style="background:#0f1218;border:1px solid #2b303d;border-radius:6px;padding:10px;display:flex;flex-direction:column;gap:8px;">
                        <strong>Painel do Mestre (GitHub Privado)</strong>
                        <div id="upd-app-status" style="color:#94a3b8;">Carregando status...</div>
                        <div style="display:flex;gap:6px;">
                            <input type="password" id="upd-token-inp" placeholder="Cole a Chave de Acesso (GitHub Token)" style="flex:1;background:#161a24;border:1px solid #334155;color:#fff;border-radius:4px;padding:5px 8px;font-size:11px;">
                            <button type="button" id="upd-save-token" style="background:#1f2430;color:#fff;border:1px solid #334155;border-radius:4px;padding:5px 8px;cursor:pointer;font-size:11px;">Salvar Chave</button>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                            <button type="button" id="upd-check-btn" style="flex:1;background:#b92b2b;color:#fff;border:none;border-radius:4px;padding:6px 8px;font-weight:700;cursor:pointer;">Verificar Atualização</button>
                            <button type="button" id="upd-action-btn" style="flex:1;background:#15803d;color:#fff;border:none;border-radius:4px;padding:6px 8px;font-weight:700;cursor:pointer;display:none;"></button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(wrap);

            const appStatusEl = wrap.querySelector('#upd-app-status');
            const actionBtn = wrap.querySelector('#upd-action-btn');

            async function refresh() {
                const uRes = await callCtrl({ action: 'updaterStatus' });
                if (uRes.ok) {
                    const u = uRes.updater;
                    syncVersionBadge(u.currentVersion, u);
                    appStatusEl.textContent = `v${u.currentVersion} • ${u.message || (uRes.hasToken ? 'Chave configurada.' : 'Sem chave de acesso.')}`;
                    if (u.status === 'available') {
                        actionBtn.style.display = '';
                        actionBtn.textContent = `Baixar v${u.availableVersion}`;
                        actionBtn.dataset.mode = 'download';
                    } else if (u.status === 'downloaded') {
                        actionBtn.style.display = '';
                        actionBtn.textContent = 'Reiniciar e Instalar';
                        actionBtn.dataset.mode = 'install';
                    } else {
                        actionBtn.style.display = 'none';
                    }
                }
            }

            wrap.querySelector('#upd-close').addEventListener('click', () => wrap.remove());
            wrap.querySelector('#upd-save-token').addEventListener('click', async () => {
                const token = wrap.querySelector('#upd-token-inp').value.trim();
                await callCtrl({ action: 'updaterSaveToken', token });
                wrap.querySelector('#upd-token-inp').value = '';
                refresh();
            });
            wrap.querySelector('#upd-check-btn').addEventListener('click', async () => {
                appStatusEl.textContent = 'Verificando no GitHub...';
                await callCtrl({ action: 'updaterCheck' });
                setTimeout(refresh, 1200);
            });
            actionBtn.addEventListener('click', async () => {
                if (actionBtn.dataset.mode === 'download') {
                    await callCtrl({ action: 'updaterDownload' });
                    const iv = setInterval(async () => {
                        await refresh();
                        if (!document.getElementById('dm-updates-modal') || actionBtn.dataset.mode === 'install') {
                            clearInterval(iv);
                        }
                    }, 1000);
                } else if (actionBtn.dataset.mode === 'install') {
                    await callCtrl({ action: 'updaterInstall' });
                }
            });

            refresh();
        }

        if (info.isElectron) {
            versionBadge?.addEventListener('click', openUpdatesModal);
            callCtrl({ action: 'updaterStatus' })
                .then(r => { if (r.ok) syncVersionBadge(r.updater.currentVersion, r.updater); })
                .catch(() => {});
            setTimeout(() => {
                callCtrl({ action: 'updaterStatus' })
                    .then(r => { if (r.ok) syncVersionBadge(r.updater.currentVersion, r.updater); })
                    .catch(() => {});
            }, 6500);
        }

        menuWrap.querySelector('#btn-dm-install-bridge')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            btn.disabled = true;
            try {
                const res = await fetch('/api/install-symbiote', { method: 'POST' });
                const data = await res.json();
                if (data.ok) {
                    btn.innerHTML = '<span>✓ Ponte Instalada!</span>';
                    setTimeout(() => { btn.innerHTML = '<span>🔌 Instalar Ponte</span>'; btn.disabled = false; }, 3000);
                } else {
                    alert('Erro ao instalar ponte: ' + (data.error || 'desconhecido'));
                    btn.disabled = false;
                }
            } catch (err) {
                alert('Erro: ' + err.message);
                btn.disabled = false;
            }
        });

        menuWrap.querySelector('#btn-dm-overlay')?.addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            const lbl = btn.querySelector('#lbl-dm-overlay');
            const data = await callCtrl({ action: 'toggleOverlay' });
            if (data.ok) {
                btn.style.background = data.alwaysOnTop ? '#7f1d1d' : '#1a1e28';
                btn.style.borderColor = data.alwaysOnTop ? '#ef4444' : '#2b3242';
                if (lbl) {
                    lbl.textContent = data.alwaysOnTop ? 'ON' : 'OFF';
                    lbl.style.color = data.alwaysOnTop ? '#fecaca' : '#94a3b8';
                }
            }
        });

        menuWrap.querySelector('#rng-dm-opacity')?.addEventListener('input', (e) => {
            const pct = Math.max(45, Math.min(100, Number(e.target.value) || 100));
            const lbl = menuWrap.querySelector('#lbl-dm-opacity');
            if (lbl) lbl.textContent = `${pct}%`;
            callCtrl({ action: 'setOpacity', opacity: pct / 100 }).catch(() => {});
        });

        menuWrap.querySelector('#btn-dm-data-dir')?.addEventListener('click', () => {
            setMenuOpen(false);
            callCtrl({ action: 'openDataDir' }).catch(() => {});
        });

        menuWrap.querySelector('#btn-dm-updates')?.addEventListener('click', openUpdatesModal);
    }

    connect();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountDesktopBar);
    } else {
        mountDesktopBar();
    }
})();