const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js':   'application/javascript; charset=utf-8',
    '.mjs':  'application/javascript; charset=utf-8',
    '.css':  'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.svg':  'image/svg+xml',
    '.png':  'image/png',
    '.jpg':  'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif':  'image/gif',
    '.ico':  'image/x-icon',
    '.woff': 'font/woff',
    '.woff2':'font/woff2',
    '.ttf':  'font/ttf',
    '.map':  'application/json; charset=utf-8'
};

function wsSend(socket, data) {
    if (!socket || socket.destroyed || !socket.writable) return;
    const payload = Buffer.from(JSON.stringify(data), 'utf8');
    let header;
    if (payload.length < 126) {
        header = Buffer.from([0x81, payload.length]);
    } else if (payload.length < 65536) {
        header = Buffer.alloc(4);
        header[0] = 0x81;
        header[1] = 126;
        header.writeUInt16BE(payload.length, 2);
    } else {
        header = Buffer.alloc(10);
        header[0] = 0x81;
        header[1] = 127;
        header.writeBigUInt64BE(BigInt(payload.length), 2);
    }
    try {
        socket.write(Buffer.concat([header, payload]));
    } catch {
        // socket já fechado
    }
}

function readRequestBody(req, maxBytes = 100 * 1024 * 1024) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let total = 0;
        req.on('data', (chunk) => {
            total += chunk.length;
            if (total > maxBytes) {
                reject(new Error('Payload excedeu o limite máximo permitido.'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        req.on('error', reject);
    });
}

function installSymbioteBridge(rootDir) {
    const srcDir = path.join(rootDir, 'symbiote-ponte');
    const manifestSrc = path.join(srcDir, 'manifest.json');
    const indexSrc = path.join(srcDir, 'index.html');

    if (!fs.existsSync(manifestSrc) || !fs.existsSync(indexSrc)) {
        throw new Error('Pasta symbiote-ponte não encontrada no projeto.');
    }

    const symbiotesBase = path.join(
        os.homedir(),
        'AppData', 'LocalLow', 'BouncyRock Entertainment', 'TaleSpire', 'Symbiotes'
    );
    const targetDir = path.join(symbiotesBase, 'Painel-Mestre-Ponte');
    fs.mkdirSync(targetDir, { recursive: true });
    fs.copyFileSync(manifestSrc, path.join(targetDir, 'manifest.json'));
    fs.copyFileSync(indexSrc, path.join(targetDir, 'index.html'));
    return targetDir;
}

function startDesktopServer({
    rootDir = __dirname,
    dataDir = path.join(__dirname, 'dados-desktop'),
    host = '127.0.0.1',
    port = 8765,
    isElectron = false,
    onControl = null
} = {}) {
    fs.mkdirSync(dataDir, { recursive: true });

    let appVersion = '';
    try {
        const pkgPath = path.join(rootDir, 'package.json');
        if (fs.existsSync(pkgPath)) {
            appVersion = String(JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version || '').trim();
        }
    } catch {
        appVersion = '';
    }

    const clients = new Set();
    const pendingRpcMap = new Map(); // rpcId -> originClient

    function getSymbioteClient() {
        for (const c of clients) {
            if (c.role === 'symbiote' && !c.socket.destroyed) return c;
        }
        return null;
    }

    function broadcastDesktop(data, excludeClientId = null) {
        for (const c of clients) {
            if (c.role !== 'desktop') continue;
            if (excludeClientId && c.clientId === excludeClientId) continue;
            wsSend(c.socket, data);
        }
    }

    function syncPresence() {
        const symbioteOnline = Boolean(getSymbioteClient());
        broadcastDesktop({ type: 'presence', symbioteOnline });
    }

    function getStorePath(scope) {
        const fileName = scope === 'dm' ? 'painel-campanhas.json' : 'ficha-personagens.json';
        return path.join(dataDir, fileName);
    }

    const server = http.createServer(async (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Client-Id');

        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            return res.end();
        }

        const urlObj = new URL(req.url, `http://${host}:${port}`);
        const pathname = decodeURIComponent(urlObj.pathname);

        // 1. Ping / status do servidor
        if (pathname === '/api/ping') {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            return res.end(JSON.stringify({
                ok: true,
                desktop: true,
                isElectron,
                version: appVersion,
                symbioteOnline: Boolean(getSymbioteClient()),
                dataDir
            }));
        }

        // 2. Instalar Symbiote Ponte no TaleSpire em 1 clique
        if (pathname === '/api/install-symbiote' && req.method === 'POST') {
            try {
                const targetDir = installSymbioteBridge(rootDir);
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                return res.end(JSON.stringify({ ok: true, targetDir }));
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                return res.end(JSON.stringify({ ok: false, error: err.message }));
            }
        }

        // 3. Controles de janela Electron (Overlay / Opacidade / Pasta de Dados / Updates)
        if (pathname === '/api/window-control' && req.method === 'POST') {
            try {
                const body = JSON.parse(await readRequestBody(req) || '{}');
                const result = onControl ? await onControl(body) : { ok: false, error: 'Disponível apenas no executável Electron.' };
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                return res.end(JSON.stringify(result));
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                return res.end(JSON.stringify({ ok: false, error: err.message }));
            }
        }

        // 4. Armazenamento em disco sem limite de 5 MB (/api/store/dm e /api/store/ficha)
        const storeMatch = pathname.match(/^\/api\/store\/(dm|ficha)$/);
        if (storeMatch) {
            const scope = storeMatch[1];
            const filePath = getStorePath(scope);

            if (req.method === 'GET') {
                try {
                    if (!fs.existsSync(filePath)) {
                        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                        return res.end(JSON.stringify({ exists: false, bytes: 0, data: null }));
                    }
                    const raw = fs.readFileSync(filePath, 'utf8');
                    const bytes = Buffer.byteLength(raw, 'utf8');
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    return res.end(JSON.stringify({ exists: true, bytes, data: JSON.parse(raw) }));
                } catch (err) {
                    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                    return res.end(JSON.stringify({ exists: false, error: err.message }));
                }
            }

            if (req.method === 'PUT' || req.method === 'POST') {
                try {
                    const raw = await readRequestBody(req);
                    JSON.parse(raw); // valida JSON antes de sobrescrever
                    const tmpPath = filePath + '.tmp';
                    fs.writeFileSync(tmpPath, raw, 'utf8');
                    fs.renameSync(tmpPath, filePath);

                    const bytes = Buffer.byteLength(raw, 'utf8');
                    const senderId = req.headers['x-client-id'] || null;
                    broadcastDesktop({ type: 'store:updated', scope, senderId }, senderId);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    return res.end(JSON.stringify({ ok: true, bytes }));
                } catch (err) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    return res.end(JSON.stringify({ ok: false, error: err.message }));
                }
            }
        }

        // 5. Servir arquivos estáticos do Painel e da Ficha
        let relPath = pathname === '/' ? '/index.html' : pathname;
        if (relPath.endsWith('/')) relPath += 'index.html';

        const resolvedRoot = path.resolve(rootDir);
        const filePath = path.resolve(resolvedRoot, '.' + relPath);
        if (!filePath.startsWith(resolvedRoot)) {
            res.writeHead(403);
            return res.end('Acesso negado');
        }

        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
            res.writeHead(404);
            return res.end('Arquivo não encontrado: ' + relPath);
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        // Injeta o script da ponte no Painel e na Ficha sem alterar os HTMLs originais
        if (ext === '.html' && (relPath === '/index.html' || relPath.toLowerCase() === '/ficha/index.html')) {
            let html = fs.readFileSync(filePath, 'utf8');
            if (!html.includes('/desktop-bridge.js')) {
                html = html.replace('</head>', '    <script src="/desktop-bridge.js"></script>\n</head>');
            }
            res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
            return res.end(html);
        }

        res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
        fs.createReadStream(filePath).pipe(res);
    });

    // ==========================================
    // WEBSOCKET HUB (RPC + EVENTOS TALESPIRE)
    // ==========================================

    server.on('upgrade', (req, socket) => {
        const key = req.headers['sec-websocket-key'];
        if (!key) return socket.destroy();

        const accept = crypto
            .createHash('sha1')
            .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
            .digest('base64');

        socket.write(
            'HTTP/1.1 101 Switching Protocols\r\n' +
            'Upgrade: websocket\r\n' +
            'Connection: Upgrade\r\n' +
            'Sec-WebSocket-Accept: ' + accept + '\r\n\r\n'
        );

        const client = { socket, role: 'unknown', clientId: null };
        clients.add(client);
        let buf = Buffer.alloc(0);

        socket.on('data', (chunk) => {
            buf = Buffer.concat([buf, chunk]);
            while (buf.length >= 2) {
                const opcode = buf[0] & 0x0f;
                const masked = (buf[1] & 0x80) !== 0;
                let len = buf[1] & 0x7f;
                let offset = 2;

                if (len === 126) {
                    if (buf.length < 4) break;
                    len = buf.readUInt16BE(2);
                    offset = 4;
                } else if (len === 127) {
                    if (buf.length < 10) break;
                    len = Number(buf.readBigUInt64BE(2));
                    offset = 10;
                }

                const maskStart = offset;
                if (masked) offset += 4;
                if (buf.length < offset + len) break;

                const payload = Buffer.allocUnsafe(len);
                if (masked) {
                    for (let i = 0; i < len; i++) {
                        payload[i] = buf[offset + i] ^ buf[maskStart + (i % 4)];
                    }
                } else {
                    buf.copy(payload, 0, offset, offset + len);
                }
                buf = buf.subarray(offset + len);

                if (opcode === 0x8) { socket.end(); return; }
                if (opcode === 0x9) { socket.write(Buffer.from([0x8a, 0x00])); continue; }
                if (opcode !== 0x1) continue;

                try {
                    const msg = JSON.parse(payload.toString('utf8'));

                    if (msg.type === 'hello') {
                        client.role = msg.role || 'unknown';
                        client.clientId = msg.clientId || null;
                        syncPresence();
                    } else if (msg.type === 'ts:rpc') {
                        const sym = getSymbioteClient();
                        if (!sym) {
                            wsSend(client.socket, {
                                type: 'ts:rpcResult',
                                id: msg.id,
                                ok: false,
                                error: 'Symbiote Ponte desconectado do TaleSpire.'
                            });
                        } else {
                            pendingRpcMap.set(msg.id, client);
                            wsSend(sym.socket, msg);
                        }
                    } else if (msg.type === 'ts:rpcResult') {
                        const origin = pendingRpcMap.get(msg.id);
                        if (origin) {
                            pendingRpcMap.delete(msg.id);
                            wsSend(origin.socket, msg);
                        }
                    } else if (msg.type === 'ts:event') {
                        broadcastDesktop(msg);
                    }
                } catch (err) {
                    console.error('[WS] Mensagem inválida:', err.message);
                }
            }
        });

        const cleanup = () => {
            clients.delete(client);
            for (const [rpcId, origin] of pendingRpcMap.entries()) {
                if (origin === client || client.role === 'symbiote') {
                    if (client.role === 'symbiote' && origin !== client) {
                        wsSend(origin.socket, {
                            type: 'ts:rpcResult',
                            id: rpcId,
                            ok: false,
                            error: 'Symbiote Ponte desconectou durante a chamada.'
                        });
                    }
                    pendingRpcMap.delete(rpcId);
                }
            }
            syncPresence();
        };

        socket.on('close', cleanup);
        socket.on('error', cleanup);
    });

    return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, host, () => {
            console.log(`[Desktop] Painel rodando em http://${host}:${port}`);
            console.log(`[Desktop] Dados salvos em: ${dataDir}`);
            resolve({ server, host, port, url: `http://${host}:${port}`, dataDir });
        });
    });
}

module.exports = { startDesktopServer, installSymbioteBridge };

if (require.main === module) {
    startDesktopServer().catch((err) => {
        console.error('Erro ao iniciar servidor desktop:', err);
        process.exit(1);
    });
}