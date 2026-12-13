@echo off
cd /d "%~dp0"
chcp 65001 >nul
echo Gerando versao offline do Painel do Mestre 5e...

where node >nul 2>nul
if errorlevel 1 (
    echo [ERRO] Node.js nao encontrado. Instale a versao LTS em https://nodejs.org e rode novamente.
    pause
    exit /b 1
)

call npx --yes esbuild js/main.js --bundle --format=iife --outfile=Painel-Mestre-Offline/js/bundle.js
if errorlevel 1 (
    echo [ERRO] Falha ao gerar o js/bundle.js do Painel.
    pause
    exit /b 1
)

if exist "ficha\js\main.js" (
    call npx --yes esbuild ficha/js/main.js --bundle --format=iife --outfile=Painel-Mestre-Offline/ficha/js/bundle.js
    if errorlevel 1 (
        echo [ERRO] Falha ao gerar o bundle da Ficha embutida.
        pause
        exit /b 1
    )
)

node -e "const fs=require('fs');const out='Painel-Mestre-Offline';fs.cpSync('css',out+'/css',{recursive:true});if(fs.existsSync('assets'))fs.cpSync('assets',out+'/assets',{recursive:true});if(fs.existsSync('data'))fs.cpSync('data',out+'/data',{recursive:true});const html=fs.readFileSync('index.html','utf8').replace(/<script[^>]+main\.js[^>]*><\/script>/i,'<script src=\x22js/bundle.js\x22></script>');fs.writeFileSync(out+'/index.html',html,'utf8');if(fs.existsSync('ficha/index.html')){if(fs.existsSync('ficha/css'))fs.cpSync('ficha/css',out+'/ficha/css',{recursive:true});if(fs.existsSync('ficha/assets'))fs.cpSync('ficha/assets',out+'/ficha/assets',{recursive:true});const fhtml=fs.readFileSync('ficha/index.html','utf8').replace(/<script[^>]+main\.js[^>]*><\/script>/i,'<script src=\x22js/bundle.js\x22></script>');fs.writeFileSync(out+'/ficha/index.html',fhtml,'utf8');}"
if errorlevel 1 (
    echo [ERRO] Falha ao montar a pasta Painel-Mestre-Offline.
    pause
    exit /b 1
)

echo.
echo [OK] Pasta "Painel-Mestre-Offline" gerada com sucesso!
pause