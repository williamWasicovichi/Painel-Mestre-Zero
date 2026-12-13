# Roadmap — Painel do Mestre 5e (TaleSpire)

Revisado em 13/12/2026 contra o código atual (`main.js`, `bestiary.js`, `encounters.js`, `initiative.js`, `npcs.js`, `lookup.js`, `treasure.js`, `maps.js`, `sessions.js`, `storage.js`, `engine.js`, `talespire.js`, `electron-main.js`, `desktop-server.js`, `desktop-bridge.js`, `symbiote-ponte/`, `data/`).
Legenda: `[x]` pronto • `[ ]` pendente • 🐞 bug ou ajuste conhecido • ⚠️ decisão em aberto

---

## Decisões de projeto

- **Unidades:** o sistema usa pés (`ft`) como padrão, com referências em metros nas regras rápidas em PT-BR. Os JSONs do bestiário em PT trazem metros no texto das ações (ex.: `"alcance 1,5 m"`) — decidir se padroniza na carga ou mantém ambos. ⚠️
- **Bestiário:** vem dos JSONs de MM, VGM e MTF (PT e EN, alternáveis no botão de idioma) + homebrew.
- **Fluxo Ficha 5e × Painel do Mestre:** recomendado manter os dois Simbiontes separados — criar/editar personagens na Ficha 5e e importar o `.json` no Painel do Mestre. A aba `FICHA` embutida segue disponível, mas sujeita às restrições de `<iframe>` do WebView do TaleSpire.
- **Execução Desktop + TaleSpire:** o Painel roda como aplicativo Desktop Electron (`.exe`) servindo na porta local `127.0.0.1:8765`, conectado ao TaleSpire pelo **`symbiote-ponte`** (`Painel-Mestre-Ponte`) via WebSocket — liberando armazenamento ilimitado, rolagens 3D, chat e leitura de eventos sem depender de contas ou túneis externos.
- **Distribuição e Atualizações:** instalador Windows gerado via `electron-builder` e distribuído por GitHub Releases privados com `electron-updater` (`latest.yml`).
- **Licença:** MM, VGM e MTF não são conteúdo aberto (SRD). Ok para uso pessoal; antes de publicar o Symbiote, separar o que é SRD (CC-BY 4.0) do que não é. ⚠️

---

## Arquitetura (App Desktop Electron + Symbiote Ponte • Offline-First)

- `electron-main.js`, `desktop-server.js`, `desktop-bridge.js` — Aplicativo Desktop Electron, servidor HTTP/WebSocket local (`127.0.0.1:8765`) e integração com `electron-updater` (GitHub Releases).
- `symbiote-ponte/` — Symbiote leve (`index.html` + `manifest.json`) instalado no TaleSpire; faz a ponte WebSocket de rolagens (`onRollResults`), seleção de miniaturas (`onCreatureSelectionChange`) e RPCs da API `TS`.
- `manifest.json` — Manifesto independente do Painel caso rodado como Symbiote direto (`interop.id` próprio).
- `data/` — Compêndio local completo:
  - `spells.js` + `spells/level0–level9.js` (476 magias) e `spellLists.js` (`SPELL_CLASS_MAP`: magia → classes).
  - `items.js` (`weapons.js` + `armors.js` + `magic_items.js` + `dmg_items.js`) + `trade_goods.js` (integrados na Consulta, Lojas e Tesouro; duplicata de `phb_potion_healing` removida de `magic_items.js`).
  - `dmg_items.js` — Catálogo revisado de itens mágicos e artefatos do DMG (poções, óleos, pergaminhos, armaduras, escudos, armas, varinhas, cajados, varas, anéis, itens maravilhosos e artefatos).
  - `races.js`, `classes.js`, `subclasses.js`, `feats.js`, `backgrounds.js`.
  - `quickref.js` — Referência rápida separada em Jogador e Mestre (7 categorias completas do DMG/XGE).
  - `bestiary-*.json` — MM, VGM e MTF em PT e EN, carregados por `fetch`.
  - `monsters.js` — 26 monstros SRD (usado na aba Consulta → Raças/Criaturas).
- `Js/engine.js` & `Js/talespire.js` — Motor de regras e integração/interceptação de eventos da bandeja de dados do TaleSpire.
- `Js/storage.js` — Persistência isolada (`talespire_dm_screen_v1` em `localStorage` + `TS.localStorage.global`), multi-campanha, com indicador de uso/limite de armazenamento e estado de Grupo, Iniciativa, Bestiário, Homebrew, NPCs, Sessões, Notas, Lojas, Mapas e Atlas do Mundo.
- `Js/main.js`, `Js/bestiary.js`, `Js/encounters.js`, `Js/initiative.js`, `Js/npcs.js`, `Js/lookup.js`, `Js/treasure.js`, `Js/maps.js`, `Js/sessions.js`, `index.html`, `css/style.css` — Interface Dark Mode (preto e vermelho) otimizada para Desktop e painel lateral do TaleSpire.

---

## Fase 1 — Base, Persistência Isolada e Aba Grupo (Mini-Fichas) ✅

- [x] `manifest.json` com UUID exclusivo e `Js/storage.js` com chaves isoladas do Mestre.
- [x] Multi-campanha e indicador de armazenamento: seletor/editor de campanhas (`initCampaignBar`), exportação/importação de backup `.json` e badge de uso de espaço em bytes (`initStorageBadge`).
- [x] Cabeçalho enxuto e aba Grupo reorganizada: topo limpo apenas com título + status TaleSpire; controles de Campanha, Descansos, Importar Fichas e Sessões/XP consolidados na caixa compacta da aba `GRUPO`.
- [x] Importação de Grupo (`.json`): um ou vários arquivos exportados da Ficha dos Jogadores; reimportar atualiza o jogador com mesmo `id` ou nome.
- [x] Mini-Fichas da Party: Nome, Classe/Nível, PV com Dano/Cura, CA, passivos (Percepção, Investigação, Intuição), Condições, Concentração e Espaços de Magia (clique esquerdo gasta, botão direito recupera). Descanso Curto e Longo para o grupo todo.
- [x] Rolagem do Mestre: Percepção, Intuição, Investigação e Furtividade com os modificadores reais da ficha.
- [ ] PV Temp: hoje só é exibido e consumido pelo dano; falta um botão para adicionar.
- [ ] 🐞 Conferir no jogo se a rolagem secreta fica oculta aos jogadores (`rollDice`).

---

## Fase 2 — Bestiário, Etiquetas, Combate e Encontros 🔶

- [x] Compêndio de Monstros: MM, VGM, MTF e homebrew, com filtros por fonte, busca por nome/tipo/ND e busca avançada.
- [x] Alternância PT/EN do bestiário, mantendo PV, condições e nome das abas abertas.
- [x] Abas simultâneas de combate sem perder PV ou estado.
- [x] Ficha Interativa de Monstro: PV com DANO/CURA, rolar PV pelo dado de vida, rolagens no TaleSpire.
- [x] Criador de Monstros Homebrew (parcial).
  - 🐞 Faltam TRs, perícias, reações e ações lendárias; tamanho, tipo e alinhamento são fixos.
- [x] Categorização de fichas (`tableRole`): etiquetas de Jogador, NPC - Aliado e NPC - Inimigo.
- [x] Rastreador de Iniciativa: puxa Grupo, monstros e NPCs, ordena, controla Turno/Rodada e sincroniza Dano/Cura.
- [x] **Iniciativa Automática via TaleSpire (`v1.0.1`):** interceptação das rolagens de iniciativa do Symbiote da Ficha (`Nome • Iniciativa`) direto na fila de combate do Painel, sem precisar de contas ou servidor externo.
- [x] Gerador / Calculadora de Encontros (`Js/encounters.js`): cálculo de dificuldade e orçamento de XP integrado na aba `COMBATE`.
- [ ] 🐞 Conferir se fechar uma aba de monstro remove a entrada correspondente na iniciativa e se `ROLAR MONSTROS` ainda gera `1d20` extra na bandeja.

---

## Fase 3 — NPCs, Consulta Unificada, Homebrew, Calendário e Regras ✅

- [x] Aba NPCs (`Js/npcs.js`): criação, edição, atributos, ataques e envio direto para o Combate.
- [x] Consulta Unificada (`Js/lookup.js`):
  - [x] Magias: 476 magias com filtro por círculo e checkboxes por classe (`SPELL_CLASS_MAP`).
  - [x] Itens: armas, armaduras, escudos, equipamentos, consumíveis, mercadorias (`trade_goods.js`), itens mágicos de XGE/TCE (`magic_items.js`) e catálogo completo do DMG (`dmg_items.js`), sem duplicatas entre os arquivos.
  - [x] Classes, Raças/Criaturas, Antecedentes e Talentos integrados com cards expansíveis (`▼/▲`).
- [x] Sistema de Homebrew no Compêndio: janela suspensa (`+ HOMEBREW`) com formulário dinâmico por categoria (Magia, Item, Classe, Raça, Criatura, Antecedente, Talento e Regra), edição/exclusão no card e Importar/Exportar JSON.
- [x] Regras & Condições (Jogador vs. Mestre): alternador dedicado e 7 categorias completas de Regras do Mestre em `data/quickref.js`.
- [x] Notas da Campanha, Calendário e Gaveta de Sessões & XP (`Js/sessions.js`).
- [ ] Relógio de Tempo de Jogo: atalhos rápidos (`+10 min`, `+1 hora`, Descanso Curto/Longo) integrados ao campo `gameTimeMinutes` na interface, caso ainda não expostos no cabeçalho do calendário.

---

## Fase 4 — Mapas (Watabou + Atlas Azgaar), Lojas, Tesouro e Backup 🔶

### Geradores e Backup
- [x] **Gerador de Tesouro / Loot (`Js/treasure.js` — `CONSULTA → TESOURO`):**
  - [x] Tabelas oficiais do Capítulo 7 do Guia do Mestre: **Pilha / Covil** (d100 por faixa de ND 0–4, 5–10, 11–16, 17+ com moedas, gemas, objetos de arte e rolagens nas Tabelas A–I), **Individual** (1 a 20 criaturas) e sorteio avulso direto nas **Tabelas A–I**.
  - [x] Pergaminhos sorteiam magias reais do círculo correspondente a partir de `data/spells.js`.
  - [x] Integração com `data/dmg_items.js` + opção de misturar itens de XGE/TCE (`data/magic_items.js`), opção para garantir gemas/arte + itens mágicos, soma total em PO, divisão automática pelo número de jogadores do Grupo e cópia formatada em 1 clique.
- [x] **Gerador de Loja / Taverna (`CONSULTA → LOJAS`):**
  - [x] Integrado às cidades salvas na aba Mapas (botão `+ Loja` e badges clicáveis das lojas dentro do card da cidade; eventos `ts:openShopTab` / `ts:shopsChanged`).
  - [ ] Testar fluxo completo de geração, edição e filtros das lojas em uso real.
- [x] **Backup Completo da Campanha:** exportar/importar o estado inteiro em `.json` na aba `GRUPO`.

### Mapas (Watabou + Atlas Azgaar)
- [x] **Gerador de Cidades (Watabou):** presets (Vila, Cidade, Porto, Fortaleza, Capital), sliders (tamanho até 100, portões incluindo `Auto/-1`), seed, toggles, cópia de link e salvamento na campanha.
- [x] **Edição Inline na aba Cidades:** clicar em `✎ Editar` abre o formulário dentro do próprio card (sem redirecionar para a aba Gerador).
- [x] **Campo de Link Editável (`customUrl`):** permite colar (`Ctrl + V`) uma URL pronta do Watabou tanto ao criar uma cidade quanto ao editar uma salva, preservando o link exato e sincronizando os controles automaticamente.
- [x] **Atlas do Mundo (Azgaar FMG):** importação leve de `.json` (`Minimal` ou `Full` — descartando a malha pesada da RAM antes de gravar no `localStorage`), listagem de Reinos (com diplomacia), Locais, Culturas e Religiões.
- [x] **Visualizador Flutuante 100%:** abertura de Watabou e Azgaar em tela cheia com barra de controle (`🌍 Mundo` / `↺ Início` recriando o iframe, `↗` abrir fora, `✕` fechar + `ESC`).
- [x] **Gestão de Exclusão em Mapas:** apagar o Mundo remove automaticamente as cidades importadas do Azgaar; botão de exclusão em lote por filtro com confirmação em 2 cliques.
- [ ] 🐞 **Bug de fidelidade Azgaar → Watabou (explicado abaixo).**
- [ ] 🐞 **Posição final da barra flutuante do visualizador (`.dm-map-overlay-bar`):** atualmente no rodapé central, onde ainda encosta na barra de escala (`1 km / 2 km`) do Watabou; mover para um canto livre (ex.: inferior esquerdo ou superior esquerdo recolhível).

---

## 🐞 Diagnóstico do Erro — Mapas (Azgaar → Watabou)

### O que está acontecendo
Ao importar um mapa do **Azgaar FMG (v1.161.0)** e abrir uma cidade pelo Painel no **Watabou MFCG**, o desenho da cidade (ruas, bairros, costa e rios) sai diferente do preview exibido dentro do próprio Azgaar — especialmente em **cidades costeiras / portos** (ex.: *Traidebrastė*).

### Por que o erro ocorre (causa raiz)
1. **O JSON do Azgaar não contém links prontos do Watabou:**
   - Os objetos em `pack.burgs` exportam apenas atributos básicos (`population`, `port`, `citadel`, `walls`, `plaza`, `temple`, `shanty`, `cell`, `x`, `y`).
   - O campo `burg.link` só existe no JSON se o usuário tiver personalizado e salvo manualmente um link no editor do Azgaar. Caso contrário, o próprio Azgaar monta a URL do Watabou em tempo real na interface.
2. **Alta sensibilidade do Watabou MFCG aos parâmetros da URL:**
   - Qualquer diferença mínima na URL (um flag diferente ou uma casa decimal diferente em `sea`) faz o Watabou gerar uma geometria e nomes de bairros totalmente distintos.
   - Exemplo real comparado em *Traidebrastė*:
     - **URL gerada pelo Azgaar:** `?size=56&seed=9496129550023&name=Traidebrast%C4%97&population=48643&citadel=1&urban_castle=0&plaza=1&temple=0&walls=1&shantytown=1&coast=1&river=1&greens=1&gates=-1&sea=0.34`
   - **O que já foi corrigido:** envio de `name`, `population`, `greens=1`, `gates=-1`, cálculo de `size` com `urbanDensity` (até `100`), remoção de parâmetros que o Azgaar não envia (`farms=1` e `hub=false`) e leitura de `pack.cells` na RAM ao importar o **JSON Full**.
   - **O que ainda diverge:** o cálculo aproximado do ângulo da costa (`sea`) em `computeAzgaarSeaAngle()` (e a detecção de rio/costa no `JSON Minimal`, que não inclui `pack.cells`) não reproduz exatamente o valor gerado internamente pelo algoritmo do Azgaar v1.161.0 (ex.: `sea=0.34`).
3. **Bug secundário já corrigido (responsividade do Azgaar):**
   - Havia dois blocos `.dm-map-overlay-bar` no final do `css/style.css` (`top: 10px` e `bottom: 12px` ao mesmo tempo), criando uma faixa invisível no centro da tela que impedia cliques/arraste no Azgaar. Resolvido mantendo apenas um bloco com `pointer-events: none` no container e `pointer-events: auto` nos botões.
4. **Avisos no Console que NÃO são bugs do Painel:**
   - `Permissions policy violation: accelerometer / devicemotion` (`mfcg.js:28`) e `GET https://armoria.azgaarsfmg.com/api... 500` são avisos/erros internos externos do Watabou e da API do Armoria dentro do iframe.

### Contorno funcional atual
- Abrir a cidade no Azgaar, copiar a URL real do Watabou e colar no campo editável **Link do Mapa** (em `MAPAS → CIDADES → ✎ Editar → 💾 ATUALIZAR CIDADE`). O Painel salva esse link exato em `customUrl` e abre o mapa 100% idêntico.

### Plano para correção definitiva (quando retomar este módulo)
- [ ] Comparar caractere por caractere a URL copiada do Painel (`📋 Copiar`) com a URL real gerada pelo Azgaar para 2 ou 3 cidades (1 costeira com rio, 1 costeira sem rio, 1 interior com rio).
- [ ] Replicar exatamente a função de cálculo de `sea` (direção da costa via `haven` / vizinhos de água) e `river` do código-fonte do Azgaar v1.161.0 usando o **JSON Full** (mantendo o descarte da malha antes de salvar no `localStorage`).
- [ ] Avaliar botão rápido **"📋 Colar URL"** direto no card da cidade para agilizar a atualização manual quando o usuário usar JSON Minimal.

---

## Fase 5 — Integração em Tempo Real, Log por Sessão e Crônicas 🚀

### Integração Direta via TaleSpire (Sem Conta / Sem Servidor)
- [x] Captura automática de **Iniciativa** a partir das rolagens da Ficha 5e (`Nome • Iniciativa`).
- [ ] **Sincronização de PV / Dano / Cura via TaleSpire:** quando o jogador alterar o PV na Ficha 5e, enviar o novo valor com debounce (~1,5s) via `TS.dice.sendDiceResult` (`Nome • PV`) para o Painel interceptar em `Js/talespire.js` e atualizar automaticamente Grupo e Combate.
- [ ] **Log da Mesa separado por Sessão:** registrar automaticamente os eventos da sessão ativa (iniciativas, dano sofrido/cura, rolagens relevantes e marcos de combate) com horário, filtro por personagem/tipo e histórico organizado por sessão dentro da campanha.

### Sincronização Completa da Ficha (PeerJS / WebRTC)
- [ ] **Salas P2P com PeerJS (sem login e sem túnel):** o Painel do Mestre gera um código curto de sala (ex.: `MESA-4829`) e os jogadores conectam pela Ficha 5e; cada mestre mantém sua mesa 100% isolada.
- [ ] Atualização silenciosa e em tempo real de PV, PV Temp, CA, Condições, Concentração, Espaços de Magia e Inventário sem reenviar `.json`.
- [ ] Compêndio Homebrew compartilhado entre Mestre e jogadores. ⚠️ *(Avaliar se fica via P2P ou Firebase no futuro.)*

### Crônicas da Campanha (Inspirado no Chronicler)
- [ ] **Diário e Wiki de Campanha (100% local):** conectar automaticamente o Log de cada Sessão a notas de campanha, linha do tempo, NPCs, locais e facções.
- [ ] **Gravação e Resumo de Sessão (Futuro):** avaliar captura de áudio local no Electron + transcrição (Whisper) + resumo automático por IA. ⚠️

---

## Fase 6 — Infraestrutura, Empacotamento e Auto-Update ⚙️

- [x] App Desktop Electron empacotado (`npm run build:installer`) + Symbiote Ponte (`symbiote-ponte/`).
- [x] Auto-update funcional via GitHub Releases privados (`electron-updater` + `latest.yml`).
- [ ] **Atualização silenciosa:** alterar `autoUpdater.quitAndInstall(true, true)` no `electron-main.js` (e avaliar `"oneClick": true` no NSIS) para atualizar sem exibir o assistente de instalação.
- [ ] **CI/CD com GitHub Actions:** configurar `.github/workflows/release.yml` para compilar o instalador Windows e publicar o Release automaticamente ao enviar uma tag `v*`.

---

## Pendências técnicas (transversais)

- [ ] **Enxugar `css/style.css`:** remover ~900 linhas herdadas da Ficha 5e que não são usadas pelo Painel do Mestre (mantendo as classes compartilhadas) e revisar posicionamento fino de `.dm-map-overlay-bar`.
- [ ] **Padronização visual (zero emojis):** remover emojis remanescentes nos botões/toasts das abas Mapas, Monstros, Combate e NPCs.
- [ ] **Limpeza do `<iframe>` da aba `FICHA` (opcional):** se decidir usar apenas os Simbiontes separados, remover a subpasta `ficha/` para deixar o pacote mais leve.
- [ ] **Referência leve nas abas de monstro:** guardar apenas `baseKey` + alterações (PV, condições, nome) em vez do objeto completo.
- [ ] **Funções duplicadas:** centralizar `esc`/`escapeHtml` e `norm` em um `Js/utils.js`.
- [ ] **Documentação:** manter `README.md` e `TUTORIAL.md` atualizados.