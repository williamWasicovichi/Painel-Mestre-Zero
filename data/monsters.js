export const SRD_MONSTERS = [
    {
        id: 'srd_plebeu', name: 'Plebeu', size: 'Médio', type: 'Humanoide (qualquer)', align: 'qualquer',
        cr: '0', xp: 10, ac: 10, acNote: '', hp: 4, hitDice: '1d8', speed: '9m',
        scores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 10', langs: 'um idioma qualquer (geralmente Comum)',
        traits: [],
        actions: [
            { name: 'Clava', text: 'Ataque Corpo a Corpo com Arma: +2 para acertar, alcance 1,5m, um alvo. Acerto: 2 (1d4) de dano de concussão.' }
        ]
    },
    {
        id: 'srd_rato_gigante', name: 'Rato Gigante', size: 'Pequeno', type: 'Besta', align: 'sem alinhamento',
        cr: '1/8', xp: 25, ac: 12, acNote: '', hp: 7, hitDice: '2d6', speed: '9m',
        scores: { str: 7, dex: 15, con: 11, int: 2, wis: 10, cha: 4 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 10', langs: '—',
        traits: [
            { name: 'Faro Aguçado', text: 'O rato tem vantagem em testes de Sabedoria (Percepção) relacionados ao olfato.' },
            { name: 'Táticas de Matilha', text: 'O rato tem vantagem nas jogadas de ataque contra uma criatura se pelo menos um dos aliados do rato estiver a 1,5m da criatura e não estiver incapacitado.' }
        ],
        actions: [
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 4 (1d4 + 2) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_bandido', name: 'Bandido', size: 'Médio', type: 'Humanoide (qualquer)', align: 'qualquer não leal',
        cr: '1/8', xp: 25, ac: 12, acNote: 'armadura de couro', hp: 11, hitDice: '2d8+2', speed: '9m',
        scores: { str: 11, dex: 12, con: 12, int: 10, wis: 10, cha: 10 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 10', langs: 'um idioma qualquer (geralmente Comum)',
        traits: [],
        actions: [
            { name: 'Cimitarra', text: 'Ataque Corpo a Corpo com Arma: +3 para acertar, alcance 1,5m, um alvo. Acerto: 4 (1d6 + 1) de dano cortante.' },
            { name: 'Besta Leve', text: 'Ataque à Distância com Arma: +3 para acertar, distância 24/96m, um alvo. Acerto: 5 (1d8 + 1) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_guarda', name: 'Guarda', size: 'Médio', type: 'Humanoide (qualquer)', align: 'qualquer',
        cr: '1/8', xp: 25, ac: 16, acNote: 'camisão de malha, escudo', hp: 11, hitDice: '2d8+2', speed: '9m',
        scores: { str: 13, dex: 12, con: 12, int: 10, wis: 11, cha: 10 },
        saves: '', skills: 'Percepção +2', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 12', langs: 'um idioma qualquer (geralmente Comum)',
        traits: [],
        actions: [
            { name: 'Lança', text: 'Ataque Corpo a Corpo ou à Distância com Arma: +3 para acertar, alcance 1,5m ou distância 6/18m, um alvo. Acerto: 4 (1d6 + 1) de dano perfurante, ou 5 (1d8 + 1) com duas mãos.' }
        ]
    },
    {
        id: 'srd_kobold', name: 'Kobold', size: 'Pequeno', type: 'Humanoide (kobold)', align: 'Leal e Mau',
        cr: '1/8', xp: 25, ac: 12, acNote: '', hp: 5, hitDice: '2d6-2', speed: '9m',
        scores: { str: 7, dex: 15, con: 9, int: 8, wis: 7, cha: 8 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 8', langs: 'Comum, Dracônico',
        traits: [
            { name: 'Sensibilidade à Luz Solar', text: 'Sob luz solar, o kobold tem desvantagem em ataques e em testes de Percepção baseados em visão.' },
            { name: 'Táticas de Matilha', text: 'Vantagem no ataque se um aliado não incapacitado estiver a 1,5m do alvo.' }
        ],
        actions: [
            { name: 'Adaga', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 4 (1d4 + 2) de dano perfurante.' },
            { name: 'Funda', text: 'Ataque à Distância com Arma: +4 para acertar, distância 9/36m, um alvo. Acerto: 4 (1d4 + 2) de dano de concussão.' }
        ]
    },
    {
        id: 'srd_goblin', name: 'Goblin', size: 'Pequeno', type: 'Humanoide (goblinoide)', align: 'Neutro e Mau',
        cr: '1/4', xp: 50, ac: 15, acNote: 'armadura de couro, escudo', hp: 7, hitDice: '2d6', speed: '9m',
        scores: { str: 8, dex: 14, con: 10, int: 10, wis: 8, cha: 8 },
        saves: '', skills: 'Furtividade +6', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 9', langs: 'Comum, Goblin',
        traits: [
            { name: 'Escapada Ágil', text: 'O goblin pode usar Desengajar ou Esconder como ação bônus em cada um dos seus turnos.' }
        ],
        actions: [
            { name: 'Cimitarra', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 5 (1d6 + 2) de dano cortante.' },
            { name: 'Arco Curto', text: 'Ataque à Distância com Arma: +4 para acertar, distância 24/96m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_esqueleto', name: 'Esqueleto', size: 'Médio', type: 'Morto-vivo', align: 'Leal e Mau',
        cr: '1/4', xp: 50, ac: 13, acNote: 'restos de armadura', hp: 13, hitDice: '2d8+4', speed: '9m',
        scores: { str: 10, dex: 14, con: 15, int: 6, wis: 8, cha: 5 },
        saves: '', skills: '', resist: '', immune: 'veneno', vuln: 'concussão', condImmune: 'exaustão, envenenado',
        senses: 'Visão no Escuro 18m, Percepção Passiva 9', langs: 'entende os idiomas que conhecia em vida, mas não fala',
        traits: [],
        actions: [
            { name: 'Espada Curta', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante.' },
            { name: 'Arco Curto', text: 'Ataque à Distância com Arma: +4 para acertar, distância 24/96m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_zumbi', name: 'Zumbi', size: 'Médio', type: 'Morto-vivo', align: 'Neutro e Mau',
        cr: '1/4', xp: 50, ac: 8, acNote: '', hp: 22, hitDice: '3d8+9', speed: '6m',
        scores: { str: 13, dex: 6, con: 16, int: 3, wis: 6, cha: 5 },
        saves: 'Sab +0', skills: '', resist: '', immune: 'veneno', vuln: '', condImmune: 'envenenado',
        senses: 'Visão no Escuro 18m, Percepção Passiva 8', langs: 'entende os idiomas que conhecia em vida, mas não fala',
        traits: [
            { name: 'Fortitude de Morto-Vivo', text: 'Se um dano reduzir o zumbi a 0 PV, ele faz um TR de Constituição com CD 5 + o dano sofrido (exceto radiante ou crítico). Se passar, fica com 1 PV.' }
        ],
        actions: [
            { name: 'Pancada', text: 'Ataque Corpo a Corpo com Arma: +3 para acertar, alcance 1,5m, um alvo. Acerto: 4 (1d6 + 1) de dano de concussão.' }
        ]
    },
    {
        id: 'srd_lobo', name: 'Lobo', size: 'Médio', type: 'Besta', align: 'sem alinhamento',
        cr: '1/4', xp: 50, ac: 13, acNote: 'armadura natural', hp: 11, hitDice: '2d8+2', speed: '12m',
        scores: { str: 12, dex: 15, con: 12, int: 3, wis: 12, cha: 6 },
        saves: '', skills: 'Percepção +3, Furtividade +4', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 13', langs: '—',
        traits: [
            { name: 'Audição e Faro Aguçados', text: 'Vantagem em testes de Percepção relacionados à audição ou olfato.' },
            { name: 'Táticas de Matilha', text: 'Vantagem no ataque se um aliado não incapacitado estiver a 1,5m do alvo.' }
        ],
        actions: [
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 7 (2d4 + 2) de dano perfurante. Se o alvo for criatura, TR de Força CD 11 ou cai prostrado.' }
        ]
    },
    {
        id: 'srd_orc', name: 'Orc', size: 'Médio', type: 'Humanoide (orc)', align: 'Caótico e Mau',
        cr: '1/2', xp: 100, ac: 13, acNote: 'armadura de peles', hp: 15, hitDice: '2d8+6', speed: '9m',
        scores: { str: 16, dex: 12, con: 16, int: 7, wis: 11, cha: 10 },
        saves: '', skills: 'Intimidação +2', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 10', langs: 'Comum, Orc',
        traits: [
            { name: 'Agressivo', text: 'Como ação bônus, o orc pode se mover até seu deslocamento em direção a uma criatura hostil que ele possa ver.' }
        ],
        actions: [
            { name: 'Machado Grande', text: 'Ataque Corpo a Corpo com Arma: +5 para acertar, alcance 1,5m, um alvo. Acerto: 9 (1d12 + 3) de dano cortante.' },
            { name: 'Azagaia', text: 'Ataque Corpo a Corpo ou à Distância com Arma: +5 para acertar, alcance 1,5m ou 9/36m. Acerto: 6 (1d6 + 3) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_hobgoblin', name: 'Hobgoblin', size: 'Médio', type: 'Humanoide (goblinoide)', align: 'Leal e Mau',
        cr: '1/2', xp: 100, ac: 18, acNote: 'cota de malha, escudo', hp: 11, hitDice: '2d8+2', speed: '9m',
        scores: { str: 13, dex: 12, con: 12, int: 10, wis: 10, cha: 9 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 10', langs: 'Comum, Goblin',
        traits: [
            { name: 'Vantagem Marcial', text: 'Uma vez por turno, o hobgoblin causa 7 (2d6) de dano extra a uma criatura que acertar com ataque com arma se ela estiver a 1,5m de um aliado do hobgoblin.' }
        ],
        actions: [
            { name: 'Espada Longa', text: 'Ataque Corpo a Corpo com Arma: +3 para acertar, alcance 1,5m, um alvo. Acerto: 5 (1d8 + 1) de dano cortante, ou 6 (1d10 + 1) com duas mãos.' },
            { name: 'Arco Longo', text: 'Ataque à Distância com Arma: +3 para acertar, distância 45/180m. Acerto: 5 (1d8 + 1) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_bugbear', name: 'Bugbear', size: 'Médio', type: 'Humanoide (goblinoide)', align: 'Caótico e Mau',
        cr: '1', xp: 200, ac: 16, acNote: 'armadura de peles, escudo', hp: 27, hitDice: '5d8+5', speed: '9m',
        scores: { str: 15, dex: 14, con: 13, int: 8, wis: 11, cha: 9 },
        saves: '', skills: 'Furtividade +6, Sobrevivência +2', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 10', langs: 'Comum, Goblin',
        traits: [
            { name: 'Bruto', text: 'Armas corpo a corpo causam um dado extra de dano (já incluído no ataque).' },
            { name: 'Ataque Surpresa', text: 'Se surpreender uma criatura e acertá-la na primeira rodada, causa 7 (2d6) de dano extra.' }
        ],
        actions: [
            { name: 'Maça Estrela', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m, um alvo. Acerto: 11 (2d8 + 2) de dano perfurante.' },
            { name: 'Azagaia', text: 'Ataque Corpo a Corpo ou à Distância: +4 para acertar, alcance 1,5m ou 9/36m. Acerto: 9 (2d6 + 2) corpo a corpo ou 5 (1d6 + 2) à distância.' }
        ]
    },
    {
        id: 'srd_carnical', name: 'Carniçal (Ghoul)', size: 'Médio', type: 'Morto-vivo', align: 'Caótico e Mau',
        cr: '1', xp: 200, ac: 12, acNote: '', hp: 22, hitDice: '5d8', speed: '9m',
        scores: { str: 13, dex: 15, con: 10, int: 7, wis: 10, cha: 6 },
        saves: '', skills: '', resist: '', immune: 'veneno', vuln: '', condImmune: 'enfeitiçado, exaustão, envenenado',
        senses: 'Visão no Escuro 18m, Percepção Passiva 10', langs: 'Comum',
        traits: [],
        actions: [
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +2 para acertar, alcance 1,5m. Acerto: 9 (2d6 + 2) de dano perfurante.' },
            { name: 'Garras', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m. Acerto: 7 (2d4 + 2) de dano cortante. Se não for elfo ou morto-vivo, TR de Constituição CD 10 ou fica Paralisado por 1 minuto.' }
        ]
    },
    {
        id: 'srd_aranha_gigante', name: 'Aranha Gigante', size: 'Grande', type: 'Besta', align: 'sem alinhamento',
        cr: '1', xp: 200, ac: 14, acNote: 'armadura natural', hp: 26, hitDice: '4d10+4', speed: '9m, escalada 9m',
        scores: { str: 14, dex: 16, con: 12, int: 2, wis: 11, cha: 4 },
        saves: '', skills: 'Furtividade +7', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção às Cegas 3m, Visão no Escuro 18m, Percepção Passiva 10', langs: '—',
        traits: [
            { name: 'Escalada Aracnídea', text: 'Escala superfícies difíceis e tetos sem precisar de teste.' },
            { name: 'Andar na Teia', text: 'Ignora restrições de movimento causadas por teias.' }
        ],
        actions: [
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +5 para acertar, alcance 1,5m. Acerto: 7 (1d8 + 3) perfurante + TR de Constituição CD 11 sofrendo 9 (2d8) de dano de veneno (metade se passar).' },
            { name: 'Teia (Recarga 5–6)', text: 'Ataque à Distância: +5 para acertar, distância 9/18m. Acerto: alvo fica Contido pela teia (Ação + Força CD 12 para escapar).' }
        ]
    },
    {
        id: 'srd_ogro', name: 'Ogro', size: 'Grande', type: 'Gigante', align: 'Caótico e Mau',
        cr: '2', xp: 450, ac: 11, acNote: 'armadura de peles', hp: 59, hitDice: '7d10+21', speed: '12m',
        scores: { str: 19, dex: 8, con: 16, int: 5, wis: 7, cha: 7 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 8', langs: 'Comum, Gigante',
        traits: [],
        actions: [
            { name: 'Clava Grande', text: 'Ataque Corpo a Corpo com Arma: +6 para acertar, alcance 1,5m. Acerto: 13 (2d8 + 4) de dano de concussão.' },
            { name: 'Azagaia', text: 'Ataque Corpo a Corpo ou à Distância: +6 para acertar, alcance 1,5m ou 9/36m. Acerto: 11 (2d6 + 4) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_mimico', name: 'Mímico', size: 'Médio', type: 'Monstruosidade (metamorfo)', align: 'Neutro',
        cr: '2', xp: 450, ac: 12, acNote: 'armadura natural', hp: 58, hitDice: '9d8+18', speed: '4,5m',
        scores: { str: 17, dex: 12, con: 15, int: 5, wis: 13, cha: 8 },
        saves: '', skills: 'Furtividade +5', resist: '', immune: 'ácido', vuln: '', condImmune: 'prostrado',
        senses: 'Visão no Escuro 18m, Percepção Passiva 11', langs: '—',
        traits: [
            { name: 'Adesivo (Forma de Objeto)', text: 'Qualquer criatura Grande ou menor que tocar o mímico fica Agarrada (CD 13 para escapar).' },
            { name: 'Aparência Falsa', text: 'Enquanto permanecer imóvel em forma de objeto, é indistinguível de um objeto comum.' }
        ],
        actions: [
            { name: 'Pseudópode', text: 'Ataque Corpo a Corpo com Arma: +5 para acertar, alcance 1,5m. Acerto: 7 (1d8 + 3) concussão (e agarra se em forma de objeto).' },
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +5 para acertar, alcance 1,5m. Acerto: 7 (1d8 + 3) perfurante mais 4 (1d8) de dano de ácido.' }
        ]
    },
    {
        id: 'srd_cubo_gelatinoso', name: 'Cubo Gelatinoso', size: 'Grande', type: 'Limo', align: 'sem alinhamento',
        cr: '2', xp: 450, ac: 6, acNote: '', hp: 84, hitDice: '8d10+40', speed: '4,5m',
        scores: { str: 14, dex: 3, con: 20, int: 1, wis: 6, cha: 1 },
        saves: '', skills: '', resist: '', immune: '', vuln: '', condImmune: 'cego, enfeitiçado, surdo, exaustão, amedrontado, prostrado',
        senses: 'Percepção às Cegas 18m (cego além disso), Percepção Passiva 8', langs: '—',
        traits: [
            { name: 'Transparente', text: 'Percepção CD 15 para notar o cubo se ele não tiver se movido nem atacado.' }
        ],
        actions: [
            { name: 'Pseudópode', text: 'Ataque Corpo a Corpo com Arma: +4 para acertar, alcance 1,5m. Acerto: 10 (3d6) de dano de ácido.' },
            { name: 'Engolfar', text: 'Move-se sobre criaturas Grandes ou menores. TR de Destreza CD 12 ou fica engolfada, sofrendo 10 (3d6) de ácido e 21 (6d6) no início de cada turno do cubo (Força CD 12 para puxar).' }
        ]
    },
    {
        id: 'srd_urso_coruja', name: 'Urso-Coruja', size: 'Grande', type: 'Monstruosidade', align: 'sem alinhamento',
        cr: '3', xp: 700, ac: 13, acNote: 'armadura natural', hp: 59, hitDice: '7d10+21', speed: '12m',
        scores: { str: 20, dex: 12, con: 17, int: 3, wis: 12, cha: 7 },
        saves: '', skills: 'Percepção +3', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 13', langs: '—',
        traits: [
            { name: 'Visão e Olfato Aguçados', text: 'Vantagem em testes de Percepção relacionados à visão ou olfato.' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'O urso-coruja realiza dois ataques: um com o Bico e um com as Garras.' },
            { name: 'Bico', text: 'Ataque Corpo a Corpo com Arma: +7 para acertar, alcance 1,5m. Acerto: 10 (1d10 + 5) de dano perfurante.' },
            { name: 'Garras', text: 'Ataque Corpo a Corpo com Arma: +7 para acertar, alcance 1,5m. Acerto: 14 (2d8 + 5) de dano cortante.' }
        ]
    },
    {
        id: 'srd_cavaleiro', name: 'Cavaleiro', size: 'Médio', type: 'Humanoide (qualquer)', align: 'qualquer',
        cr: '3', xp: 700, ac: 18, acNote: 'armadura de placas', hp: 52, hitDice: '8d8+16', speed: '9m',
        scores: { str: 16, dex: 11, con: 14, int: 11, wis: 11, cha: 15 },
        saves: 'Con +4, Sab +2', skills: '', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 10', langs: 'um idioma qualquer (geralmente Comum)',
        traits: [
            { name: 'Bravura', text: 'Vantagem em TRs contra ficar amedrontado.' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza dois ataques corpo a corpo.' },
            { name: 'Espada Grande', text: 'Ataque Corpo a Corpo com Arma: +5 para acertar, alcance 1,5m. Acerto: 10 (2d6 + 3) de dano cortante.' },
            { name: 'Besta Pesada', text: 'Ataque à Distância com Arma: +2 para acertar, distância 30/120m. Acerto: 5 (1d10) de dano perfurante.' },
            { name: 'Liderança (Recarga Descanso)', text: 'Por 1 minuto, aliados a até 9m adicionam 1d4 em jogadas de ataque ou TRs.' }
        ]
    },
    {
        id: 'srd_chuul', name: 'Chuul', size: 'Grande', type: 'Aberração', align: 'Caótico e Mau',
        cr: '4', xp: 1100, ac: 16, acNote: 'armadura natural', hp: 93, hitDice: '11d10+33', speed: '9m, natação 9m',
        scores: { str: 19, dex: 10, con: 16, int: 5, wis: 11, cha: 5 },
        saves: '', skills: 'Percepção +4', resist: '', immune: 'veneno', vuln: '', condImmune: 'envenenado',
        senses: 'Visão no Escuro 18m, Percepção Passiva 14', langs: 'entende Dialeto Obscuro, mas não fala',
        traits: [
            { name: 'Anfíbio', text: 'Pode respirar ar e água.' },
            { name: 'Sentir Magia', text: 'Sente magia a até 36m à vontade (como Detectar Magia).' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza dois ataques de Pinça. Se estiver agarrando uma criatura, pode usar Tentáculos uma vez.' },
            { name: 'Pinça', text: 'Ataque Corpo a Corpo com Arma: +6 para acertar, alcance 3m. Acerto: 11 (2d6 + 4) concussão e o alvo fica Agarrado (CD 14).' },
            { name: 'Tentáculos', text: 'Uma criatura agarrada faz TR de Constituição CD 13 ou fica Envenenada por 1 minuto (e Paralisada enquanto envenenada).' }
        ]
    },
    {
        id: 'srd_troll', name: 'Troll', size: 'Grande', type: 'Gigante', align: 'Caótico e Mau',
        cr: '5', xp: 1800, ac: 15, acNote: 'armadura natural', hp: 84, hitDice: '8d10+40', speed: '9m',
        scores: { str: 18, dex: 13, con: 20, int: 7, wis: 9, cha: 7 },
        saves: '', skills: 'Percepção +2', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 18m, Percepção Passiva 12', langs: 'Gigante',
        traits: [
            { name: 'Faro Aguçado', text: 'Vantagem em Percepção relacionada ao olfato.' },
            { name: 'Regeneração', text: 'Recupera 10 PV no início do turno. Se sofrer dano de ácido ou fogo, esta característica não funciona no próximo turno. Só morre se iniciar o turno com 0 PV e não regenerar.' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza três ataques: um de Mordida e dois de Garras.' },
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +7 para acertar, alcance 1,5m. Acerto: 7 (1d6 + 4) de dano perfurante.' },
            { name: 'Garras', text: 'Ataque Corpo a Corpo com Arma: +7 para acertar, alcance 1,5m. Acerto: 11 (2d6 + 4) de dano cortante.' }
        ]
    },
    {
        id: 'srd_diabo_farpado', name: 'Diabo Farpado', size: 'Médio', type: 'Corruptor (diabo)', align: 'Leal e Mau',
        cr: '5', xp: 1800, ac: 15, acNote: 'armadura natural', hp: 110, hitDice: '13d8+52', speed: '9m',
        scores: { str: 16, dex: 17, con: 18, int: 12, wis: 14, cha: 14 },
        saves: 'For +6, Con +7, Sab +5, Car +5', skills: 'Enganação +5, Intuição +5, Percepção +8',
        resist: 'frio; concussão, perfurante e cortante de ataques não mágicos sem prata',
        immune: 'fogo, veneno', vuln: '', condImmune: 'envenenado',
        senses: 'Visão no Escuro 36m, Percepção Passiva 18', langs: 'Infernal, telepatia 36m',
        traits: [
            { name: 'Couro Farpado', text: 'No início de cada turno, o diabo farpado causa 5 (1d10) de dano perfurante a qualquer criatura que o esteja agarrando.' },
            { name: 'Visão Diabólica', text: 'Escuridão mágica não impede a visão no escuro do diabo.' },
            { name: 'Resistência à Magia', text: 'Vantagem em TRs contra magias e outros efeitos mágicos.' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza três ataques corpo a corpo (uma Cauda e duas Garras) ou dois de Arremessar Chama.' },
            { name: 'Garra', text: 'Ataque Corpo a Corpo com Arma: +6 para acertar, alcance 1,5m. Acerto: 6 (1d6 + 3) de dano perfurante.' },
            { name: 'Cauda', text: 'Ataque Corpo a Corpo com Arma: +6 para acertar, alcance 1,5m. Acerto: 10 (2d6 + 3) de dano perfurante.' },
            { name: 'Arremessar Chama', text: 'Ataque à Distância com Magia: +5 para acertar, distância 45m. Acerto: 10 (3d6) de dano de fogo.' }
        ]
    },
    {
        id: 'srd_mago_npc', name: 'Mago (Conjurador)', size: 'Médio', type: 'Humanoide (qualquer)', align: 'qualquer',
        cr: '6', xp: 2300, ac: 12, acNote: '15 com Armadura Arcana', hp: 40, hitDice: '9d8', speed: '9m',
        scores: { str: 9, dex: 14, con: 11, int: 17, wis: 12, cha: 11 },
        saves: 'Int +6, Sab +4', skills: 'Arcanismo +6, História +6', resist: '', immune: '', vuln: '', condImmune: '',
        senses: 'Percepção Passiva 11', langs: 'quatro idiomas quaisquer',
        traits: [
            { name: 'Conjuração (CD 14, +6)', text: 'Conjurador 9º nível. Truques: Raio de Fogo (2d10), Luz, Mãos Mágicas, Prestidigitação. 1º (4): Detectar Magia, Armadura Arcana, Mísseis Mágicos, Escudo Arcano. 2º (3): Passo Nebuloso, Sugestão. 3º (3): Contramágica, Bola de Fogo (8d6), Voo. 4º (3): Invisibilidade Maior, Tempestade de Gelo (2d8 + 4d6). 5º (1): Cone de Frio (8d8).' }
        ],
        actions: [
            { name: 'Adaga', text: 'Ataque Corpo a Corpo ou à Distância: +5 para acertar, alcance 1,5m ou 6/18m. Acerto: 4 (1d4 + 2) de dano perfurante.' }
        ]
    },
    {
        id: 'srd_dragao_vermelho_jovem', name: 'Dragão Vermelho Jovem', size: 'Grande', type: 'Dragão', align: 'Caótico e Mau',
        cr: '10', xp: 5900, ac: 18, acNote: 'armadura natural', hp: 178, hitDice: '17d10+85', speed: '12m, escalada 12m, voo 24m',
        scores: { str: 23, dex: 10, con: 21, int: 14, wis: 11, cha: 19 },
        saves: 'Des +4, Con +9, Sab +4, Car +8', skills: 'Percepção +8, Furtividade +4',
        resist: '', immune: 'fogo', vuln: '', condImmune: '',
        senses: 'Percepção às Cegas 9m, Visão no Escuro 36m, Percepção Passiva 18', langs: 'Comum, Dracônico',
        traits: [],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza três ataques: uma Mordida e duas Garras.' },
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +10 para acertar, alcance 3m. Acerto: 17 (2d10 + 6) perfurante mais 3 (1d6) de fogo.' },
            { name: 'Garra', text: 'Ataque Corpo a Corpo com Arma: +10 para acertar, alcance 1,5m. Acerto: 13 (2d6 + 6) de dano cortante.' },
            { name: 'Sopro de Fogo (Recarga 5–6)', text: 'Cone de 9m. TR de Destreza CD 17 sofrendo 56 (16d6) de dano de fogo (metade se passar).' }
        ]
    },
    {
        id: 'srd_vampiro', name: 'Vampiro', size: 'Médio', type: 'Morto-vivo (metamorfo)', align: 'Leal e Mau',
        cr: '13', xp: 10000, ac: 16, acNote: 'armadura natural', hp: 144, hitDice: '17d8+68', speed: '9m',
        scores: { str: 18, dex: 18, con: 18, int: 17, wis: 15, cha: 18 },
        saves: 'Des +9, Sab +7, Car +9', skills: 'Percepção +7, Furtividade +9',
        resist: 'necrótico; concussão, perfurante e cortante de ataques não mágicos',
        immune: '', vuln: '', condImmune: '',
        senses: 'Visão no Escuro 36m, Percepção Passiva 17', langs: 'idiomas conhecidos em vida',
        traits: [
            { name: 'Resistência Lendária (3/Dia)', text: 'Se falhar em um TR, pode escolher ter sucesso.' },
            { name: 'Regeneração', text: 'Recupera 20 PV no início do turno se tiver pelo menos 1 PV e não estiver em luz solar ou água corrente.' }
        ],
        actions: [
            { name: 'Ataques Múltiplos', text: 'Realiza dois ataques, apenas um deles de Mordida.' },
            { name: 'Ataque Desarmado', text: 'Ataque Corpo a Corpo com Arma: +9 para acertar, alcance 1,5m. Acerto: 8 (1d8 + 4) concussão (ou agarra, CD 18).' },
            { name: 'Mordida', text: 'Ataque Corpo a Corpo com Arma: +9 para acertar (alvo disposto, agarrado, incapacitado ou contido). Acerto: 7 (1d6 + 4) perfurante mais 10 (3d6) necrótico (reduz PV máximo e cura o vampiro).' }
        ]
    },
    {
        id: 'srd_lich', name: 'Lich', size: 'Médio', type: 'Morto-vivo', align: 'qualquer Mau',
        cr: '21', xp: 33000, ac: 17, acNote: 'armadura natural', hp: 135, hitDice: '18d8+54', speed: '9m',
        scores: { str: 11, dex: 16, con: 16, int: 20, wis: 14, cha: 16 },
        saves: 'Con +10, Int +12, Sab +9', skills: 'Arcanismo +18, História +12, Intuição +9, Percepção +9',
        resist: 'frio, elétrico, necrótico',
        immune: 'veneno; concussão, perfurante e cortante de ataques não mágicos',
        vuln: '', condImmune: 'enfeitiçado, exaustão, amedrontado, paralisado, envenenado',
        senses: 'Visão Verdadeira 36m, Percepção Passiva 19', langs: 'Comum e até cinco outros idiomas',
        traits: [
            { name: 'Resistência Lendária (3/Dia)', text: 'Se falhar em um TR, pode escolher ter sucesso.' },
            { name: 'Conjuração (CD 20, +12)', text: 'Conjurador 18º nível (Mago). Destaques: Dedo da Morte (7d8 + 30), Desintegrar (10d6 + 40), Palavra de Poder: Matar, Contramágica, Bola de Fogo (8d6).' }
        ],
        actions: [
            { name: 'Toque Paralisante', text: 'Ataque Corpo a Corpo com Magia: +12 para acertar, alcance 1,5m. Acerto: 10 (3d6) de dano de frio e TR de Constituição CD 18 ou fica Paralisado por 1 minuto.' }
        ]
    }
];