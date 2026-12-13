import { getDmState } from './storage.js';
import { showToast } from './talespire.js';
import { GEAR_AND_MAGIC_ITEMS } from '../data/magic_items.js';
import { OFFICIAL_SPELLS } from '../data/spells.js';
import { DMG_MAGIC_ITEMS } from '../data/dmg_items.js';

const CR_TIERS = {
    t1: { label: 'ND 0–4 (Patamar 1)' },
    t2: { label: 'ND 5–10 (Patamar 2)' },
    t3: { label: 'ND 11–16 (Patamar 3)' },
    t4: { label: 'ND 17+ (Patamar 4)' }
};

// ==========================================
// GEMAS E OBJETOS DE ARTE (DMG CAP. 7)
// ==========================================

const GEMS_BY_VALUE = {
    10:   ['Azurita', 'Ágata Bandada', 'Quartzo Azul', 'Ágata Olho', 'Hematita', 'Lápis-Lazúli', 'Malaquita', 'Ágata Musgo', 'Obsidiana', 'Rodocrosita', 'Olho de Tigre', 'Turquesa'],
    50:   ['Pedra de Sangue', 'Cornalina', 'Calcedônia', 'Crisópraso', 'Citrino', 'Jaspe', 'Pedra da Lua', 'Ônix', 'Quartzo', 'Sardônica', 'Quartzo Rosa Estrela', 'Zircão'],
    100:  ['Âmbar', 'Ametista', 'Crisoberilo', 'Coral', 'Granada', 'Jade', 'Azeviche', 'Pérola', 'Espinélio', 'Turmalina'],
    500:  ['Alexandrita', 'Água-Marinha', 'Pérola Negra', 'Espinélio Azul', 'Peridoto', 'Topázio'],
    1000: ['Opala Negra', 'Safira Azul', 'Esmeralda', 'Opala de Fogo', 'Opala', 'Rubi Estrela', 'Safira Estrela', 'Safira Amarela'],
    5000: ['Safira Negra', 'Diamante', 'Jacinto', 'Rubi']
};

const ART_BY_VALUE = {
    25:   ['Jarro de prata', 'Estátua de osso entalhado', 'Bracelete de ouro pequeno', 'Vestimenta de tecido dourado', 'Máscara de veludo negro costurada com fio de prata', 'Cálice de cobre com filigrana de prata', 'Par de dados de osso gravados', 'Espelho pequeno em moldura de madeira pintada', 'Lenço de seda bordado', 'Medalhão de ouro com retrato pintado'],
    250:  ['Anel de ouro com pedra de sangue', 'Ídolo de osso entalhado', 'Bracelete de ouro grande', 'Colar de prata com pingente de pedra preciosa', 'Coroa de bronze', 'Manto de seda com bordado de ouro', 'Tapeçaria grande bem tecida', 'Caneca de latão com incrustações de jade', 'Caixa de miniaturas de animais em turquesa', 'Gaiola de ouro com filigrana de electro'],
    750:  ['Cálice de prata cravejado de pedras da lua', 'Espada longa de aço prateado com azeviche no punho', 'Harpa entalhada em madeira exótica com marfim e zircões', 'Ídolo pequeno de ouro', 'Pente de ouro em forma de dragão com olhos de granada', 'Rolha de garrafa gravada com folhas de ouro e ametistas', 'Adaga cerimonial de electro com pérola negra no pomo', 'Broche de prata e ouro', 'Estátua de obsidiana com incrustações de ouro', 'Máscara de guerra de ouro pintada'],
    2500: ['Corrente fina de ouro com pingente de opala de fogo', 'Pintura antiga de obra-prima', 'Manto de seda e veludo bordado com pedras da lua', 'Bracelete de platina cravejado de safira', 'Luva bordada com lascas de joias', 'Tornozeleira com joias', 'Caixa de música de ouro', 'Tiara de ouro com quatro águas-marinhas', 'Tapa-olho com olho falso de safira azul e pedra da lua', 'Colar de pérolas rosadas pequenas'],
    7500: ['Coroa de ouro com joias', 'Anel de platina com joias', 'Estátua pequena de ouro cravejada de rubis', 'Taça de ouro cravejada de esmeraldas', 'Caixa de joias de ouro com filigrana de platina', 'Sarcófago infantil de ouro pintado', 'Jogo de tabuleiro de jade com peças de ouro maciço', 'Chifre de beber de marfim cravejado com filigrana de ouro']
};

// ==========================================
// TABELAS DE ITENS MÁGICOS A–I (DMG CAP. 7)
// ==========================================

const MAGIC_TABLES_DMG = {
    A: {
        rarity: 'Comum',
        maxXgeRarity: 0,
        entries: [
            { w: 50, name: 'Poção de Cura', kind: 'potion', desc: 'Recupera 2d4 + 2 PV (Ação).' },
            { w: 10, kind: 'scroll', spellLevel: 0 },
            { w: 10, name: 'Poção de Escalada', kind: 'potion', desc: 'Deslocamento de escalada igual ao de caminhada por 1 hora.' },
            { w: 20, kind: 'scroll', spellLevel: 1 },
            { w: 4,  kind: 'scroll', spellLevel: 2 },
            { w: 4,  name: 'Poção de Cura Maior', kind: 'potion', desc: 'Recupera 4d4 + 4 PV (Ação).' },
            { w: 1,  name: 'Mochila de Carga', kind: 'wondrous', desc: 'Interior extradimensional (até 250 kg / 1,8 m³); sempre pesa 7,5 kg.' },
            { w: 1,  name: 'Globo de Fluxo', kind: 'wondrous', desc: 'Flutua e emite luz plena 60 ft. (como magia Luz do Dia 1x/dia).' }
        ]
    },
    B: {
        rarity: 'Incomum',
        maxXgeRarity: 1,
        entries: [
            { w: 15, name: 'Poção de Cura Maior', kind: 'potion', desc: 'Recupera 4d4 + 4 PV (Ação).' },
            { w: 7,  name: 'Poção de Sopro de Fogo', kind: 'potion', desc: 'Exala fogo (3x): 4d6 de fogo, cone de 30 ft., TR DES CD 13.' },
            { w: 7,  name: 'Poção de Resistência', kind: 'potion', desc: 'Resistência a 1 tipo de dano por 1 hora.', sub: ['Ácido', 'Frio', 'Fogo', 'Força', 'Elétrico', 'Necrótico', 'Veneno', 'Psíquico', 'Radiante', 'Trovejante'] },
            { w: 5,  name: 'Munição +1', kind: 'weapon', desc: '+1 em jogadas de ataque e dano (1d6+4 unidades).' },
            { w: 5,  name: 'Poção de Amizade Animal', kind: 'potion', desc: 'Conjura Amizade Animal (CD 13) por 1 hora.' },
            { w: 5,  name: 'Poção de Força do Gigante da Colina', kind: 'potion', desc: 'Força torna-se 21 por 1 hora.' },
            { w: 5,  name: 'Poção de Crescimento', kind: 'potion', desc: 'Efeito Aumentar da magia Aumentar/Reduzir por 1d4 horas.' },
            { w: 5,  name: 'Poção de Respirar na Água', kind: 'potion', desc: 'Respira debaixo d\'água por 1 hora.' },
            { w: 5,  kind: 'scroll', spellLevel: 2 },
            { w: 5,  kind: 'scroll', spellLevel: 3 },
            { w: 3,  name: 'Mochila de Carga', kind: 'wondrous', desc: 'Espaço extradimensional (250 kg).' },
            { w: 3,  name: 'Unguento de Keoghtom', kind: 'potion', desc: '1d4+1 doses: cura 2d8+2 PV e encerra veneno e doença.' },
            { w: 3,  name: 'Óleo de Escorregar', kind: 'potion', desc: 'Concede efeito de Movimentação Livre por 8 horas.' },
            { w: 2,  name: 'Pó do Desaparecimento', kind: 'wondrous', desc: 'Deixa criaturas a até 10 ft. invisíveis por 2d4 minutos.' },
            { w: 2,  name: 'Pó da Seca', kind: 'wondrous', desc: '1d6+4 pitadas; transforma cubo de 15 ft. de água em bolinha.' },
            { w: 2,  name: 'Pó de Espirrar e Engasgar', kind: 'wondrous', desc: 'TR CON CD 15 ou incapacitado e sufocando.' },
            { w: 2,  name: 'Gema Elemental', kind: 'wondrous', desc: 'Ao quebrar, conjura Invocar Elemental.', sub: ['Ar (Safira)', 'Terra (Diamante Amarelo)', 'Fogo (Corindo Vermelho)', 'Água (Esmeralda)'] },
            { w: 2,  name: 'Filtro do Amor', kind: 'potion', desc: 'Enfeitiça quem beber por 1 hora.' },
            { w: 3,  name: 'Jarro de Alquimia', kind: 'wondrous', desc: 'Produz diariamente ácido, veneno, óleo, vinho, água ou maionese.' },
            { w: 3,  name: 'Capuz de Respirar na Água', kind: 'wondrous', desc: 'Permite respirar normalmente debaixo d\'água.' },
            { w: 3,  name: 'Manto da Arraia', kind: 'wondrous', desc: 'Respira sob a água e deslocamento de natação 60 ft.' },
            { w: 3,  name: 'Óculos Noturnos', kind: 'wondrous', desc: 'Visão no Escuro 60 ft. (ou +60 ft. se já possuir).' },
            { w: 3,  name: 'Corda de Escalada', kind: 'wondrous', desc: '60 ft. de corda de seda que dá nós e se prende sob comando.' },
            { w: 2,  name: 'Aljava de Ehlonna', kind: 'wondrous', desc: 'Armazena até 60 flechas, 18 azagaias e 6 arcos/cajados.' }
        ]
    },
    C: {
        rarity: 'Raro',
        maxXgeRarity: 2,
        entries: [
            { w: 15, name: 'Poção de Cura Superior', kind: 'potion', desc: 'Recupera 8d4 + 8 PV (Ação).' },
            { w: 7,  kind: 'scroll', spellLevel: 4 },
            { w: 5,  name: 'Munição +2', kind: 'weapon', desc: '+2 em jogadas de ataque e dano (1d6+4 unidades).' },
            { w: 5,  name: 'Poção de Clarividência', kind: 'potion', desc: 'Concede efeito da magia Clarividência.' },
            { w: 5,  name: 'Poção de Diminuição', kind: 'potion', desc: 'Efeito Reduzir da magia Aumentar/Reduzir por 1d4 horas.' },
            { w: 5,  name: 'Poção de Forma Gasosa', kind: 'potion', desc: 'Concede efeito de Forma Gasosa por 1 hora.' },
            { w: 5,  name: 'Poção de Força do Gigante do Gelo', kind: 'potion', desc: 'Força torna-se 23 por 1 hora.' },
            { w: 5,  name: 'Poção de Força do Gigante de Pedra', kind: 'potion', desc: 'Força torna-se 23 por 1 hora.' },
            { w: 5,  name: 'Poção de Heroísmo', kind: 'potion', desc: '10 PV temporários + efeito de Bênção por 1 hora.' },
            { w: 5,  name: 'Poção de Invulnerabilidade', kind: 'potion', desc: 'Resistência a todos os tipos de dano por 1 minuto.' },
            { w: 5,  name: 'Poção de Ler Mentes', kind: 'potion', desc: 'Concede efeito de Detectar Pensamentos (CD 13).' },
            { w: 5,  kind: 'scroll', spellLevel: 5 },
            { w: 4,  name: 'Elixir de Saúde', kind: 'potion', desc: 'Cura qualquer doença e remove cego, surdo, paralisado e envenenado.' },
            { w: 4,  name: 'Óleo de Forma Etérea', kind: 'potion', desc: 'Concede efeito da magia Forma Etérea por 1 hora.' },
            { w: 4,  name: 'Poção de Força do Gigante do Fogo', kind: 'potion', desc: 'Força torna-se 25 por 1 hora.' },
            { w: 3,  name: 'Pena de Quaal', kind: 'wondrous', desc: 'Transforma-se em âncora, pássaro, leque, barco-cisne, árvore ou chicote.' },
            { w: 3,  name: 'Pergaminho de Proteção', kind: 'scroll', desc: 'Cria barreira de 5 ft. contra um tipo de criatura por 5 min.' },
            { w: 3,  name: 'Mochila Prestativa de Heward', kind: 'wondrous', desc: '3 bolsos extraplanares; item desejado sempre fica no topo.' },
            { w: 3,  name: 'Contas de Força', kind: 'wondrous', desc: '1d4+4 contas; 5d4 força + aprisiona em esfera de força (CD 15 DES).' },
            { w: 2,  name: 'Colar de Bolas de Fogo', kind: 'wondrous', desc: '1d6+3 contas; arremessa Bola de Fogo (CD 15 DES).' },
            { w: 2,  name: 'Ferraduras da Velocidade', kind: 'wondrous', desc: 'Aumenta deslocamento da montaria em +30 ft.' }
        ]
    },
    D: {
        rarity: 'Muito Raro',
        maxXgeRarity: 3,
        entries: [
            { w: 20, name: 'Poção de Cura Suprema', kind: 'potion', desc: 'Recupera 10d4 + 20 PV (Ação).' },
            { w: 10, name: 'Poção de Invisibilidade', kind: 'potion', desc: 'Fica invisível por 1 hora (termina se atacar ou conjurar).' },
            { w: 10, name: 'Poção de Velocidade', kind: 'potion', desc: 'Efeito da magia Velocidade por 1 minuto (sem letargia depois).' },
            { w: 10, kind: 'scroll', spellLevel: 6 },
            { w: 7,  kind: 'scroll', spellLevel: 7 },
            { w: 5,  name: 'Munição +3', kind: 'weapon', desc: '+3 em jogadas de ataque e dano (1d6+4 unidades).' },
            { w: 5,  name: 'Óleo de Precisão', kind: 'potion', desc: 'Arma ou 5 munições ganham +3 em ataque e dano por 1 hora.' },
            { w: 5,  name: 'Poção de Voo', kind: 'potion', desc: 'Deslocamento de voo igual ao de caminhada por 1 hora.' },
            { w: 5,  name: 'Poção de Força do Gigante das Nuvens', kind: 'potion', desc: 'Força torna-se 27 por 1 hora.' },
            { w: 5,  name: 'Poção de Longevidade', kind: 'potion', desc: 'Reduz idade física em 1d6+6 anos.' },
            { w: 5,  name: 'Poção de Vitalidade', kind: 'potion', desc: 'Remove toda exaustão, cura doença/veneno e maximiza Dados de Vida por 24h.' },
            { w: 5,  kind: 'scroll', spellLevel: 8 },
            { w: 4,  name: 'Buraco Portátil', kind: 'wondrous', desc: 'Pano preto que abre poço extradimensional de 6 ft. × 10 ft.' },
            { w: 4,  name: 'Pigmentos Maravilhosos de Nolzur', kind: 'wondrous', desc: 'Objetos pintados tornam-se reais.' }
        ]
    },
    E: {
        rarity: 'Lendário',
        maxXgeRarity: 4,
        entries: [
            { w: 30, kind: 'scroll', spellLevel: 8 },
            { w: 25, name: 'Poção de Força do Gigante da Tempestade', kind: 'potion', desc: 'Força torna-se 29 por 1 hora.' },
            { w: 15, name: 'Poção de Cura Suprema', kind: 'potion', desc: 'Recupera 10d4 + 20 PV (Ação).' },
            { w: 15, kind: 'scroll', spellLevel: 9 },
            { w: 8,  name: 'Solvente Universal', kind: 'potion', desc: 'Dissolve instantaneamente qualquer adesivo, incluindo Cola Soberana.' },
            { w: 5,  name: 'Flecha Matadora', kind: 'weapon', desc: 'TR CON CD 17 ou +6d10 perfurante (metade se passar) contra tipo específico.' },
            { w: 2,  name: 'Cola Soberana', kind: 'potion', desc: 'Cola permanentemente quaisquer dois objetos (só sai com Desejo ou Solvente).' }
        ]
    },
    F: {
        rarity: 'Incomum',
        maxXgeRarity: 1,
        entries: [
            { w: 15, name: 'Arma +1', kind: 'weapon', desc: '+1 em jogadas de ataque e dano (mágica).', sub: ['Espada Longa', 'Espada Curta', 'Adaga', 'Arco Longo', 'Machado de Batalha', 'Martelo de Guerra', 'Rapieira', 'Espada Grande'] },
            { w: 5,  name: 'Escudo +1', kind: 'armor', desc: '+1 na CA além do bônus normal de escudo (+3 CA total).' },
            { w: 4,  name: 'Escudo Sentinela', kind: 'armor', desc: 'Vantagem em Iniciativa e testes de Sabedoria (Percepção).' },
            { w: 4,  name: 'Botas Élficas', kind: 'wondrous', desc: 'Passos silenciosos; vantagem em Furtividade para se mover sem som.' },
            { w: 4,  name: 'Botas de Salto e Caminhada', kind: 'wondrous', desc: 'Sint. • Deslocamento mín. 30 ft., ignora penalidade de carga, salto 3×.' },
            { w: 4,  name: 'Manto Élfico', kind: 'wondrous', desc: 'Sint. • Vantagem em Furtividade; desvantagem em Percepção para vê-lo.' },
            { w: 5,  name: 'Manto de Proteção', kind: 'wondrous', desc: 'Sint. • +1 na CA e em todos os testes de resistência.' },
            { w: 5,  name: 'Manoplas de Força do Ogro', kind: 'wondrous', desc: 'Sint. • Força torna-se 19.' },
            { w: 4,  name: 'Chapéu de Disfarce', kind: 'wondrous', desc: 'Sint. • Conjura Disfarçar-se à vontade.' },
            { w: 4,  name: 'Azagaia de Relâmpago', kind: 'weapon', desc: '1x/dia transforma-se em raio (4d6 elétrico em linha, CD 13 DES).' },
            { w: 4,  name: 'Pérola do Poder', kind: 'wondrous', desc: 'Sint. • 1x/dia recupera 1 espaço de magia até 3º círculo.' },
            { w: 4,  name: 'Bastão do Guardião do Pacto +1', kind: 'wondrous', desc: 'Sint. Bruxo • +1 Atq/CD de magia; 1x/dia recupera 1 espaço.' },
            { w: 4,  name: 'Chinelos de Patas de Aranha', kind: 'wondrous', desc: 'Sint. • Anda em paredes e tetos sem usar as mãos.' },
            { w: 4,  name: 'Cajado da Píton', kind: 'wondrous', desc: 'Sint. Clérigo/Druida/Bruxo • Transforma-se em cobra constritora gigante.' },
            { w: 4,  name: 'Varinha de Mísseis Mágicos', kind: 'wondrous', desc: '7 cargas; conjura Mísseis Mágicos sem precisar de sintonização.' },
            { w: 4,  name: 'Varinha do Mago de Guerra +1', kind: 'wondrous', desc: 'Sint. • +1 em ataques com magia; ignora meia cobertura.' },
            { w: 4,  name: 'Arma de Alerta', kind: 'weapon', desc: 'Sint. • Vantagem em Iniciativa; você e aliados a 30 ft. não podem ser surpreendidos.' },
            { w: 4,  name: 'Amuleto de Prova contra Detecção', kind: 'wondrous', desc: 'Sint. • Esconde de magias de adivinhação e sensores mágicos.' },
            { w: 4,  name: 'Botas Aladas', kind: 'wondrous', desc: 'Sint. • Voo por até 4 horas/dia.' },
            { w: 4,  name: 'Braçadeiras de Arqueiro', kind: 'wondrous', desc: 'Sint. • Proficiência com arco longo/curto e +2 no dano.' },
            { w: 4,  name: 'Anel de Salto', kind: 'wondrous', desc: 'Sint. • Conjura Salto em si mesmo como ação bônus.' },
            { w: 4,  name: 'Anel de Proteção Mental', kind: 'wondrous', desc: 'Sint. • Imune a leitura de mentes e detecção de mentiras.' },
            { w: 4,  name: 'Vassoura Voadora', kind: 'wondrous', desc: 'Deslocamento de voo 50 ft. (até 100 kg).' }
        ]
    },
    G: {
        rarity: 'Raro',
        maxXgeRarity: 2,
        entries: [
            { w: 12, name: 'Arma +2', kind: 'weapon', desc: '+2 em jogadas de ataque e dano (mágica).', sub: ['Espada Longa', 'Espada Grande', 'Machado Grande', 'Arco Longo', 'Rapieira', 'Martelo de Guerra', 'Adaga'] },
            { w: 8,  name: 'Armadura +1', kind: 'armor', desc: '+1 na CA além da armadura base.', sub: ['Couro Batido', 'Camisão de Malha', 'Peitoral', 'Meia-Armadura', 'Cota de Malha', 'Placas'] },
            { w: 6,  name: 'Escudo +2', kind: 'armor', desc: '+2 na CA além do bônus normal de escudo (+4 CA total).' },
            { w: 6,  name: 'Espada Flamejante', kind: 'weapon', desc: 'Sint. • Ação bônus acende lâmina: +2d6 de dano de fogo e luz 40 ft.' },
            { w: 5,  name: 'Anel de Proteção', kind: 'wondrous', desc: 'Sint. • +1 na CA e em todos os testes de resistência.' },
            { w: 5,  name: 'Anel de Armazenar Magias', kind: 'wondrous', desc: 'Sint. • Armazena até 5 círculos de magias conjuradas nele.' },
            { w: 5,  name: 'Anel de Evasão', kind: 'wondrous', desc: 'Sint. • 3 cargas/dia: reação transforma falha em TR DES em sucesso.' },
            { w: 5,  name: 'Amuleto de Saúde', kind: 'wondrous', desc: 'Sint. • Constituição torna-se 19.' },
            { w: 5,  name: 'Cinturão de Força do Gigante da Colina', kind: 'wondrous', desc: 'Sint. • Força torna-se 21.' },
            { w: 5,  name: 'Botas de Velocidade', kind: 'wondrous', desc: 'Sint. • Ação bônus dobra deslocamento e impõe desvantagem em ataques de oportunidade.' },
            { w: 5,  name: 'Manto de Deslocamento', kind: 'wondrous', desc: 'Sint. • Ataques contra você têm desvantagem até você sofrer dano no turno.' },
            { w: 5,  name: 'Braçadeiras de Defesa', kind: 'wondrous', desc: 'Sint. • +2 na CA sem usar armadura ou escudo.' },
            { w: 5,  name: 'Lâmina Solar', kind: 'weapon', desc: 'Sint. • Espada longa +2 com Acuidade; dano radiante (+1d8 vs mortos-vivos).' },
            { w: 5,  name: 'Varinha de Bolas de Fogo', kind: 'wondrous', desc: 'Sint. • 7 cargas; conjura Bola de Fogo (CD 15 DES).' },
            { w: 5,  name: 'Varinha de Relâmpagos', kind: 'wondrous', desc: 'Sint. • 7 cargas; conjura Relâmpago (CD 15 DES).' },
            { w: 5,  name: 'Varinha do Mago de Guerra +2', kind: 'wondrous', desc: 'Sint. • +2 em ataques com magia; ignora meia cobertura.' },
            { w: 4,  name: 'Cajado de Cura', kind: 'wondrous', desc: 'Sint. Bardo/Clérigo/Druida • 10 cargas: Curar Ferimentos, Restauração Menor, Curar em Massa.' },
            { w: 4,  name: 'Manto do Morcego', kind: 'wondrous', desc: 'Sint. • Vantagem em Furtividade; voo 40 ft. na penumbra/escuridão.' }
        ]
    },
    H: {
        rarity: 'Muito Raro',
        maxXgeRarity: 3,
        entries: [
            { w: 12, name: 'Arma +3', kind: 'weapon', desc: '+3 em jogadas de ataque e dano (mágica).', sub: ['Espada Longa', 'Espada Grande', 'Arco Longo', 'Rapieira', 'Machado de Batalha', 'Martelo de Guerra'] },
            { w: 8,  name: 'Armadura +2', kind: 'armor', desc: '+2 na CA além da armadura base.', sub: ['Couro Batido', 'Peitoral', 'Meia-Armadura', 'Placas'] },
            { w: 6,  name: 'Escudo +3', kind: 'armor', desc: '+3 na CA além do bônus normal de escudo (+5 CA total).' },
            { w: 6,  name: 'Cajado do Poder', kind: 'wondrous', desc: 'Sint. • +2 CA, TR e Atq de magia; 20 cargas (Bola de Fogo, Cone de Frio, Muralha de Energia...).' },
            { w: 6,  name: 'Espada Dançante', kind: 'weapon', desc: 'Sint. • Ação bônus faz a espada flutuar e atacar sozinha por 4 rodadas.' },
            { w: 6,  name: 'Marca Gélida', kind: 'weapon', desc: 'Sint. • +1d6 frio, resistência a fogo, luz em temperaturas congelantes.' },
            { w: 6,  name: 'Lâmina da Rapidez', kind: 'weapon', desc: 'Sint. • Cimitarra +2; 1 ataque extra como ação bônus.' },
            { w: 6,  name: 'Anel de Regeneração', kind: 'wondrous', desc: 'Sint. • Recupera 1d6 PV a cada 10 min e regenera membros perdidos.' },
            { w: 6,  name: 'Anel de Telecinese', kind: 'wondrous', desc: 'Sint. • Conjura Telecinese à vontade.' },
            { w: 6,  name: 'Manto de Estrelas', kind: 'wondrous', desc: 'Sint. • +1 TR; 6 estrelas (Mísseis Mágicos nv. 5) e entrada no Plano Astral.' },
            { w: 6,  name: 'Cinturão de Força do Gigante do Fogo', kind: 'wondrous', desc: 'Sint. • Força torna-se 25.' },
            { w: 6,  name: 'Varinha de Polimorfia', kind: 'wondrous', desc: 'Sint. • 7 cargas; conjura Metamorfose (CD 15 SAB).' },
            { w: 6,  name: 'Varinha do Mago de Guerra +3', kind: 'wondrous', desc: 'Sint. • +3 em ataques com magia; ignora meia cobertura.' },
            { w: 5,  name: 'Manual de Saúde Corporal', kind: 'wondrous', desc: '48h de leitura: +2 permanente em Constituição (e no máximo).' },
            { w: 5,  name: 'Tomo de Pensamento Claro', kind: 'wondrous', desc: '48h de leitura: +2 permanente em Inteligência (e no máximo).' },
            { w: 4,  name: 'Tapete Voador', kind: 'wondrous', desc: 'Voo de 40 a 80 ft. conforme o tamanho.' }
        ]
    },
    I: {
        rarity: 'Lendário',
        maxXgeRarity: 4,
        entries: [
            { w: 10, name: 'Armadura +3', kind: 'armor', desc: '+3 na CA além da armadura base.', sub: ['Couro Batido', 'Meia-Armadura', 'Placas'] },
            { w: 9,  name: 'Espada Vorpal', kind: 'weapon', desc: 'Sint. • +3; ignora resistência a corte; 20 natural decapita (+6d8 se imune).' },
            { w: 9,  name: 'Vingadora Sagrada', kind: 'weapon', desc: 'Sint. Paladino • +3; +2d10 radiante vs corruptores/mortos-vivos; aura de vantagem em TR vs magia.' },
            { w: 9,  name: 'Defensora', kind: 'weapon', desc: 'Sint. • +3; pode transferir parte ou todo o bônus para a CA.' },
            { w: 9,  name: 'Cajado do Arcano', kind: 'wondrous', desc: 'Sint. • +2 Atq de magia, 50 cargas, absorve magias e conjura magias de 7º círculo.' },
            { w: 8,  name: 'Manto da Invisibilidade', kind: 'wondrous', desc: 'Sint. • Capuz puxado deixa invisível (até 2 horas de uso).' },
            { w: 8,  name: 'Anel de Invisibilidade', kind: 'wondrous', desc: 'Sint. • Ação deixa invisível à vontade até remover ou atacar.' },
            { w: 8,  name: 'Anel de Três Desejos', kind: 'wondrous', desc: '3 cargas para conjurar a magia Desejo.' },
            { w: 8,  name: 'Cinturão de Força do Gigante da Tempestade', kind: 'wondrous', desc: 'Sint. • Força torna-se 29.' },
            { w: 8,  name: 'Espada da Sorte', kind: 'weapon', desc: 'Sint. • +1 Atq/dano/TR; 1x/dia rerrola; 1d3 cargas de Desejo.' },
            { w: 7,  name: 'Armadura da Invulnerabilidade', kind: 'armor', desc: 'Sint. • Placas; resistência a dano não-mágico e 1x/dia imunidade por 10 min.' },
            { w: 7,  name: 'Escaravelho de Proteção', kind: 'wondrous', desc: 'Sint. • Vantagem em TR vs magia; 12 cargas contra necromancia e mortos-vivos.' }
        ]
    }
};

// ==========================================
// TABELAS DE PILHA DE TESOURO (DMG PÁGS. 137–139)
// ==========================================

const HOARD_TABLES = {
    t1: {
        coins: () => ({ pc: roll(6, 6) * 100, pp: roll(3, 6) * 100, pe: 0, po: roll(2, 6) * 10, pl: 0 }),
        rows: [
            { max: 6,   val: null,                     mag: null },
            { max: 16,  val: ['gem', 10, 2, 6],        mag: null },
            { max: 26,  val: ['art', 25, 2, 4],        mag: null },
            { max: 36,  val: ['gem', 50, 2, 6],        mag: null },
            { max: 44,  val: ['gem', 10, 2, 6],        mag: ['A', 1, 6] },
            { max: 52,  val: ['art', 25, 2, 4],        mag: ['A', 1, 6] },
            { max: 60,  val: ['gem', 50, 2, 6],        mag: ['A', 1, 6] },
            { max: 65,  val: ['gem', 10, 2, 6],        mag: ['B', 1, 4] },
            { max: 70,  val: ['art', 25, 2, 4],        mag: ['B', 1, 4] },
            { max: 75,  val: ['gem', 50, 2, 6],        mag: ['B', 1, 4] },
            { max: 78,  val: ['gem', 10, 2, 6],        mag: ['C', 1, 4] },
            { max: 80,  val: ['art', 25, 2, 4],        mag: ['C', 1, 4] },
            { max: 85,  val: ['gem', 50, 2, 6],        mag: ['C', 1, 4] },
            { max: 92,  val: ['art', 25, 2, 4],        mag: ['F', 1, 4] },
            { max: 97,  val: ['gem', 50, 2, 6],        mag: ['F', 1, 4] },
            { max: 99,  val: ['art', 25, 2, 4],        mag: ['G', 1, 1] },
            { max: 100, val: ['gem', 50, 2, 6],        mag: ['G', 1, 1] }
        ]
    },
    t2: {
        coins: () => ({ pc: roll(2, 6) * 100, pp: roll(2, 6) * 1000, pe: 0, po: roll(6, 6) * 100, pl: roll(3, 6) * 10 }),
        rows: [
            { max: 4,   val: null,                     mag: null },
            { max: 10,  val: ['art', 25, 2, 4],        mag: null },
            { max: 16,  val: ['gem', 50, 3, 6],        mag: null },
            { max: 22,  val: ['gem', 100, 3, 6],       mag: null },
            { max: 28,  val: ['art', 250, 2, 4],       mag: null },
            { max: 32,  val: ['art', 25, 2, 4],        mag: ['A', 1, 6] },
            { max: 36,  val: ['gem', 50, 3, 6],        mag: ['A', 1, 6] },
            { max: 40,  val: ['gem', 100, 3, 6],       mag: ['A', 1, 6] },
            { max: 44,  val: ['art', 250, 2, 4],       mag: ['A', 1, 6] },
            { max: 49,  val: ['art', 25, 2, 4],        mag: ['B', 1, 4] },
            { max: 54,  val: ['gem', 50, 3, 6],        mag: ['B', 1, 4] },
            { max: 59,  val: ['gem', 100, 3, 6],       mag: ['B', 1, 4] },
            { max: 63,  val: ['art', 250, 2, 4],       mag: ['B', 1, 4] },
            { max: 66,  val: ['art', 25, 2, 4],        mag: ['C', 1, 4] },
            { max: 69,  val: ['gem', 50, 3, 6],        mag: ['C', 1, 4] },
            { max: 72,  val: ['gem', 100, 3, 6],       mag: ['C', 1, 4] },
            { max: 74,  val: ['art', 250, 2, 4],       mag: ['C', 1, 4] },
            { max: 76,  val: ['art', 25, 2, 4],        mag: ['D', 1, 1] },
            { max: 78,  val: ['gem', 50, 3, 6],        mag: ['D', 1, 1] },
            { max: 79,  val: ['gem', 100, 3, 6],       mag: ['D', 1, 1] },
            { max: 80,  val: ['art', 250, 2, 4],       mag: ['D', 1, 1] },
            { max: 84,  val: ['art', 25, 2, 4],        mag: ['F', 1, 4] },
            { max: 88,  val: ['gem', 50, 3, 6],        mag: ['F', 1, 4] },
            { max: 91,  val: ['gem', 100, 3, 6],       mag: ['F', 1, 4] },
            { max: 94,  val: ['art', 250, 2, 4],       mag: ['F', 1, 4] },
            { max: 96,  val: ['gem', 100, 3, 6],       mag: ['G', 1, 4] },
            { max: 98,  val: ['art', 250, 2, 4],       mag: ['G', 1, 4] },
            { max: 99,  val: ['gem', 100, 3, 6],       mag: ['H', 1, 1] },
            { max: 100, val: ['art', 250, 2, 4],       mag: ['H', 1, 1] }
        ]
    },
    t3: {
        coins: () => ({ pc: 0, pp: 0, pe: 0, po: roll(4, 6) * 1000, pl: roll(5, 6) * 100 }),
        rows: [
            { max: 3,   val: null,                     mag: null },
            { max: 6,   val: ['art', 250, 2, 4],       mag: null },
            { max: 9,   val: ['art', 750, 2, 4],       mag: null },
            { max: 12,  val: ['gem', 500, 3, 6],       mag: null },
            { max: 15,  val: ['gem', 1000, 3, 6],      mag: null },
            { max: 19,  val: ['art', 250, 2, 4],       mag: ['A', 1, 4], mag2: ['B', 1, 6] },
            { max: 23,  val: ['art', 750, 2, 4],       mag: ['A', 1, 4], mag2: ['B', 1, 6] },
            { max: 26,  val: ['gem', 500, 3, 6],       mag: ['A', 1, 4], mag2: ['B', 1, 6] },
            { max: 29,  val: ['gem', 1000, 3, 6],      mag: ['A', 1, 4], mag2: ['B', 1, 6] },
            { max: 35,  val: ['art', 250, 2, 4],       mag: ['C', 1, 6] },
            { max: 40,  val: ['art', 750, 2, 4],       mag: ['C', 1, 6] },
            { max: 45,  val: ['gem', 500, 3, 6],       mag: ['C', 1, 6] },
            { max: 50,  val: ['gem', 1000, 3, 6],      mag: ['C', 1, 6] },
            { max: 54,  val: ['art', 250, 2, 4],       mag: ['D', 1, 4] },
            { max: 58,  val: ['art', 750, 2, 4],       mag: ['D', 1, 4] },
            { max: 62,  val: ['gem', 500, 3, 6],       mag: ['D', 1, 4] },
            { max: 66,  val: ['gem', 1000, 3, 6],      mag: ['D', 1, 4] },
            { max: 68,  val: ['art', 250, 2, 4],       mag: ['E', 1, 1] },
            { max: 70,  val: ['art', 750, 2, 4],       mag: ['E', 1, 1] },
            { max: 72,  val: ['gem', 500, 3, 6],       mag: ['E', 1, 1] },
            { max: 74,  val: ['gem', 1000, 3, 6],      mag: ['E', 1, 1] },
            { max: 76,  val: ['art', 250, 2, 4],       mag: ['F', 1, 1], mag2: ['G', 1, 4] },
            { max: 78,  val: ['art', 750, 2, 4],       mag: ['F', 1, 1], mag2: ['G', 1, 4] },
            { max: 80,  val: ['gem', 500, 3, 6],       mag: ['F', 1, 1], mag2: ['G', 1, 4] },
            { max: 82,  val: ['gem', 1000, 3, 6],      mag: ['F', 1, 1], mag2: ['G', 1, 4] },
            { max: 85,  val: ['art', 250, 2, 4],       mag: ['H', 1, 4] },
            { max: 88,  val: ['art', 750, 2, 4],       mag: ['H', 1, 4] },
            { max: 90,  val: ['gem', 500, 3, 6],       mag: ['H', 1, 4] },
            { max: 92,  val: ['gem', 1000, 3, 6],      mag: ['H', 1, 4] },
            { max: 94,  val: ['art', 250, 2, 4],       mag: ['I', 1, 1] },
            { max: 96,  val: ['art', 750, 2, 4],       mag: ['I', 1, 1] },
            { max: 98,  val: ['gem', 500, 3, 6],       mag: ['I', 1, 1] },
            { max: 100, val: ['gem', 1000, 3, 6],      mag: ['I', 1, 1] }
        ]
    },
    t4: {
        coins: () => ({ pc: 0, pp: 0, pe: 0, po: roll(12, 6) * 1000, pl: roll(8, 6) * 1000 }),
        rows: [
            { max: 2,   val: null,                     mag: null },
            { max: 5,   val: ['gem', 1000, 3, 6],      mag: ['C', 1, 8] },
            { max: 8,   val: ['art', 2500, 1, 10],     mag: ['C', 1, 8] },
            { max: 11,  val: ['art', 7500, 1, 4],      mag: ['C', 1, 8] },
            { max: 14,  val: ['gem', 5000, 1, 8],      mag: ['C', 1, 8] },
            { max: 22,  val: ['gem', 1000, 3, 6],      mag: ['D', 1, 6] },
            { max: 30,  val: ['art', 2500, 1, 10],     mag: ['D', 1, 6] },
            { max: 38,  val: ['art', 7500, 1, 4],      mag: ['D', 1, 6] },
            { max: 46,  val: ['gem', 5000, 1, 8],      mag: ['D', 1, 6] },
            { max: 52,  val: ['gem', 1000, 3, 6],      mag: ['E', 1, 6] },
            { max: 58,  val: ['art', 2500, 1, 10],     mag: ['E', 1, 6] },
            { max: 63,  val: ['art', 7500, 1, 4],      mag: ['E', 1, 6] },
            { max: 68,  val: ['gem', 5000, 1, 8],      mag: ['E', 1, 6] },
            { max: 69,  val: ['gem', 1000, 3, 6],      mag: ['G', 1, 4] },
            { max: 70,  val: ['art', 2500, 1, 10],     mag: ['G', 1, 4] },
            { max: 71,  val: ['art', 7500, 1, 4],      mag: ['G', 1, 4] },
            { max: 72,  val: ['gem', 5000, 1, 8],      mag: ['G', 1, 4] },
            { max: 74,  val: ['gem', 1000, 3, 6],      mag: ['H', 1, 4] },
            { max: 76,  val: ['art', 2500, 1, 10],     mag: ['H', 1, 4] },
            { max: 78,  val: ['art', 7500, 1, 4],      mag: ['H', 1, 4] },
            { max: 80,  val: ['gem', 5000, 1, 8],      mag: ['H', 1, 4] },
            { max: 85,  val: ['gem', 1000, 3, 6],      mag: ['I', 1, 4] },
            { max: 90,  val: ['art', 2500, 1, 10],     mag: ['I', 1, 4] },
            { max: 95,  val: ['art', 7500, 1, 4],      mag: ['I', 1, 4] },
            { max: 100, val: ['gem', 5000, 1, 8],      mag: ['I', 1, 4] }
        ]
    }
};

let treasureUi = {
    mode: 'hoard', // 'hoard' | 'individual' | 'table'
    tier: 't2',
    qty: 1,
    guaranteeLoot: true,
    includeXgeTce: true,
    lastResult: null
};

function esc(str = '') {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function norm(str = '') {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function roll(count, sides) {
    let total = 0;
    for (let i = 0; i < count; i++) {
        total += Math.floor(Math.random() * sides) + 1;
    }
    return total;
}

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function pickWeighted(entries) {
    const total = entries.reduce((sum, e) => sum + (e.w || 1), 0);
    let r = Math.random() * total;
    for (const entry of entries) {
        r -= (entry.w || 1);
        if (r <= 0) return entry;
    }
    return entries[entries.length - 1];
}

function pickSpellNameByLevel(level) {
    const list = (OFFICIAL_SPELLS || []).filter(s => (parseInt(s.level ?? s.circle ?? 0, 10) || 0) === level);
    if (list.length === 0) return null;
    return pick(list).name;
}

function detectXgeRarityLevel(item) {
    const s = norm(item.summary || '');
    if (s.startsWith('artefato')) return 5;
    if (s.startsWith('lendari')) return 4;
    if (s.startsWith('muito rar')) return 3;
    if (s.startsWith('rar')) return 2;
    if (s.startsWith('incomum')) return 1;
    if (s.startsWith('comum')) return 0;
    return -1;
}

function rollFromMagicTable(tableKey) {
    const tbl = MAGIC_TABLES_DMG[tableKey];
    if (!tbl) return null;

    // 35% de chance de sortear do catálogo expandido (DMG completo + XGE/TCE se marcado) na mesma raridade
    if (['F', 'G', 'H', 'I'].includes(tableKey) && Math.random() < 0.35) {
        const dmgPool = (DMG_MAGIC_ITEMS || []).filter(i => i.rarity === tbl.rarity);
        const xgePool = treasureUi.includeXgeTce
            ? (GEAR_AND_MAGIC_ITEMS || []).filter(i => detectXgeRarityLevel(i) === tbl.maxXgeRarity)
            : [];
        const combined = [...dmgPool, ...xgePool];
        if (combined.length > 0) {
            const it = pick(combined);
            return {
                name: it.name,
                table: `Tab. ${tableKey}`,
                rarity: tbl.rarity,
                kind: it.subtype || (it.consumable ? 'potion' : 'wondrous'),
                source: it.source || 'DMG',
                summary: it.summary || ''
            };
        }
    }

    const entry = pickWeighted(tbl.entries);
    if (entry.kind === 'scroll' && entry.spellLevel !== undefined) {
        const spName = pickSpellNameByLevel(entry.spellLevel);
        const lvlTxt = entry.spellLevel === 0 ? 'Truque' : `${entry.spellLevel}º Círculo`;
        return {
            name: spName ? `Pergaminho de Magia (${lvlTxt}): ${spName}` : `Pergaminho de Magia (${lvlTxt})`,
            table: `Tab. ${tableKey}`,
            rarity: tbl.rarity,
            kind: 'scroll',
            source: 'DMG',
            summary: `Pergaminho mágico de ${lvlTxt.toLowerCase()} (uso único).`
        };
    }

    const sub = Array.isArray(entry.sub) ? ` (${pick(entry.sub)})` : '';
    return {
        name: `${entry.name}${sub}`,
        table: `Tab. ${tableKey}`,
        rarity: tbl.rarity,
        kind: entry.kind || 'wondrous',
        source: 'DMG',
        summary: entry.desc || ''
    };
}

function rollIndividualCoins(tier) {
    const d100 = roll(1, 100);
    const coins = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };

    if (tier === 't1') {
        if (d100 <= 30) coins.pc = roll(5, 6);
        else if (d100 <= 60) coins.pp = roll(4, 6);
        else if (d100 <= 70) coins.pe = roll(3, 6);
        else if (d100 <= 95) coins.po = roll(3, 6);
        else coins.pl = roll(1, 6);
    } else if (tier === 't2') {
        if (d100 <= 30) { coins.pc = roll(4, 6) * 100; coins.pe = roll(1, 6) * 10; }
        else if (d100 <= 60) { coins.pp = roll(6, 6) * 10; coins.po = roll(2, 6) * 10; }
        else if (d100 <= 70) { coins.pe = roll(3, 6) * 10; coins.po = roll(2, 6) * 10; }
        else if (d100 <= 95) { coins.po = roll(4, 6) * 10; }
        else { coins.po = roll(2, 6) * 10; coins.pl = roll(3, 6); }
    } else if (tier === 't3') {
        if (d100 <= 20) { coins.pp = roll(4, 6) * 100; coins.po = roll(1, 6) * 100; }
        else if (d100 <= 35) { coins.pe = roll(1, 6) * 100; coins.po = roll(1, 6) * 100; }
        else if (d100 <= 75) { coins.po = roll(2, 6) * 100; coins.pl = roll(1, 6) * 10; }
        else { coins.po = roll(2, 6) * 100; coins.pl = roll(2, 6) * 10; }
    } else {
        if (d100 <= 15) { coins.pe = roll(2, 6) * 1000; coins.po = roll(8, 6) * 100; }
        else if (d100 <= 55) { coins.po = roll(1, 6) * 1000; coins.pl = roll(1, 6) * 100; }
        else { coins.po = roll(1, 6) * 1000; coins.pl = roll(2, 6) * 100; }
    }
    return coins;
}

function rollHoard(tier) {
    const cfg = HOARD_TABLES[tier] || HOARD_TABLES.t1;
    const coins = cfg.coins();
    const valuables = [];
    const magicItems = [];

    let row = null;
    let d100 = 0;

    if (treasureUi.guaranteeLoot) {
        const validRows = cfg.rows.filter(r => r.val && r.mag);
        const minRoll = validRows.length > 0
            ? (cfg.rows[cfg.rows.indexOf(validRows[0]) - 1]?.max || 0) + 1
            : 1;
        d100 = minRoll + Math.floor(Math.random() * (100 - minRoll + 1));
    } else {
        d100 = roll(1, 100);
    }

    row = cfg.rows.find(r => d100 <= r.max) || cfg.rows[cfg.rows.length - 1];

    if (row.val) {
        const [kind, unitGp, diceCnt, diceSides] = row.val;
        const qty = roll(diceCnt, diceSides);
        const pool = kind === 'gem' ? GEMS_BY_VALUE[unitGp] : ART_BY_VALUE[unitGp];
        valuables.push({
            kind,
            label: `${qty}× ${pick(pool)}`,
            unitGp,
            totalGp: qty * unitGp
        });
    }

    const rollMagSpec = (spec) => {
        if (!spec) return;
        const [tblKey, dCnt, dSides] = spec;
        const qty = dSides === 1 ? dCnt : roll(dCnt, dSides);
        for (let i = 0; i < qty; i++) {
            const it = rollFromMagicTable(tblKey);
            if (it) magicItems.push(it);
        }
    };

    rollMagSpec(row.mag);
    rollMagSpec(row.mag2);

    return { d100, coins, valuables, magicItems };
}

function generateTreasure() {
    const coins = { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 };
    const valuables = [];
    const magicItems = [];
    let d100 = null;
    const count = Math.max(1, Math.min(20, parseInt(treasureUi.qty, 10) || 1));

    if (treasureUi.mode === 'individual') {
        for (let i = 0; i < count; i++) {
            const c = rollIndividualCoins(treasureUi.tier);
            Object.keys(coins).forEach(k => { coins[k] += c[k]; });
        }
    } else {
        const h = rollHoard(treasureUi.tier);
        d100 = h.d100;
        Object.assign(coins, h.coins);
        valuables.push(...h.valuables);
        magicItems.push(...h.magicItems);
    }

    const coinsGp = (coins.pc / 100) + (coins.pp / 10) + (coins.pe / 2) + coins.po + (coins.pl * 10);
    const valGp = valuables.reduce((s, v) => s + v.totalGp, 0);

    treasureUi.lastResult = {
        mode: treasureUi.mode,
        tierLabel: CR_TIERS[treasureUi.tier].label,
        d100,
        qty: count,
        coins,
        valuables,
        magicItems,
        totalGp: Math.round((coinsGp + valGp) * 100) / 100
    };
}

function rollSingleTableItem(tableKey) {
    const it = rollFromMagicTable(tableKey);
    if (!it) return;
    treasureUi.lastResult = {
        mode: 'table',
        tierLabel: `Tabela de Itens Mágicos ${tableKey} (${MAGIC_TABLES_DMG[tableKey].rarity})`,
        d100: null,
        qty: 1,
        coins: { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 },
        valuables: [],
        magicItems: [it],
        totalGp: 0
    };
}

function formatResultAsText(res, partySize) {
    const header = res.mode === 'table'
        ? `=== ITEM MÁGICO (${res.tierLabel}) ===`
        : `=== TESOURO (${res.mode === 'hoard' ? `Pilha / Covil • d100=${res.d100}` : `${res.qty}× Individual`} • ${res.tierLabel}) ===`;
    const lines = [header];

    const coinParts = [
        res.coins.pl ? `${res.coins.pl} pl` : '',
        res.coins.po ? `${res.coins.po} po` : '',
        res.coins.pe ? `${res.coins.pe} pe` : '',
        res.coins.pp ? `${res.coins.pp} pp` : '',
        res.coins.pc ? `${res.coins.pc} pc` : ''
    ].filter(Boolean);
    if (coinParts.length) lines.push(`Moedas: ${coinParts.join(', ')}`);

    if (res.valuables.length) {
        lines.push(`Gemas / Arte: ${res.valuables.map(v => `${v.label} (${v.unitGp} po cada)`).join('; ')}`);
    }
    if (res.magicItems.length) {
        lines.push('Itens Mágicos / Poções / Pergaminhos:');
        res.magicItems.forEach(m => lines.push(`- ${m.name} [${m.table} • ${m.rarity}]${m.summary ? ` — ${m.summary}` : ''}`));
    }
    if (res.totalGp > 0) {
        lines.push(`Valor em Moedas/Gemas: ${res.totalGp.toLocaleString('pt-BR')} po` + (partySize > 1 ? ` (~${Math.round(res.totalGp / partySize)} po por jogador)` : ''));
    }
    return lines.join('\n');
}

export function renderTreasureSubtab(container) {
    if (!container) return;
    const state = getDmState();
    const partySize = Math.max(1, (state.party || []).length);
    const res = treasureUi.lastResult;

    container.innerHTML = `
        <div class="ddb-box dm-lookup-card dm-shop-wrap">
            <div class="dm-lookup-mode-btns" style="margin-bottom:8px;">
                <button type="button" class="dm-seg-btn ${treasureUi.mode === 'hoard' ? 'active' : ''}" data-tr-mode="hoard">PILHA / COVIL</button>
                <button type="button" class="dm-seg-btn ${treasureUi.mode === 'individual' ? 'active' : ''}" data-tr-mode="individual">INDIVIDUAL</button>
                <button type="button" class="dm-seg-btn ${treasureUi.mode === 'table' ? 'active' : ''}" data-tr-mode="table">TABELAS A–I</button>
            </div>

            ${treasureUi.mode === 'table' ? `
                <div class="dm-tr-table-picker">
                    <span class="label-xs">SORTEAR 1 ITEM DIRETO DA TABELA DO GUIA DO MESTRE:</span>
                    <div class="dm-tr-table-grid">
                        ${Object.entries(MAGIC_TABLES_DMG).map(([k, v]) => `
                            <button type="button" class="btn-outline dm-tr-tbl-btn" data-roll-tbl="${k}" title="${esc(v.rarity)}">
                                <strong>${k}</strong><span>${esc(v.rarity)}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            ` : `
                <div class="dm-hb-form-grid-2" style="margin-bottom:8px;">
                    <label class="dm-hb-field">
                        <span>FAIXA DE ND</span>
                        <select id="tr-tier" class="dm-campaign-select">
                            ${Object.entries(CR_TIERS).map(([k, v]) =>
                                `<option value="${k}" ${treasureUi.tier === k ? 'selected' : ''}>${esc(v.label)}</option>`
                            ).join('')}
                        </select>
                    </label>
                    ${treasureUi.mode === 'individual' ? `
                        <label class="dm-hb-field">
                            <span>QTD. CRIATURAS</span>
                            <input type="number" id="tr-qty" class="dm-campaign-input" min="1" max="20" value="${treasureUi.qty}">
                        </label>
                    ` : `
                        <div class="dm-hb-field">
                            <span>GRUPO ATUAL</span>
                            <div class="dm-tr-party-info">${partySize} ${partySize === 1 ? 'jogador' : 'jogadores'}</div>
                        </div>
                    `}
                </div>

                ${treasureUi.mode === 'hoard' ? `
                    <div class="dm-tr-checks">
                        <label class="dm-lookup-check-item">
                            <input type="checkbox" id="tr-guarantee" ${treasureUi.guaranteeLoot ? 'checked' : ''}>
                            <span>Garantir gemas/arte + itens mágicos (evita pilha só com moedas)</span>
                        </label>
                        <label class="dm-lookup-check-item">
                            <input type="checkbox" id="tr-xge" ${treasureUi.includeXgeTce ? 'checked' : ''}>
                            <span>Misturar itens de XGE / TCE junto com as Tabelas A–I do DMG</span>
                        </label>
                    </div>
                ` : ''}

                <button type="button" class="btn-small" id="btn-tr-roll" style="width:100%;margin-bottom:10px;">ROLAR TESOURO (DMG)</button>
            `}

            ${res ? `
                <div class="dm-tr-result">
                    ${res.totalGp > 0 ? `
                        <div class="dm-shop-card-top">
                            <strong>${res.totalGp.toLocaleString('pt-BR')} po (moedas + gemas/arte)</strong>
                            <div style="display:flex;gap:4px;">
                                ${res.d100 ? `<span class="dm-mini-pill">d100: ${res.d100}</span>` : ''}
                                ${partySize > 1 ? `<span class="dm-mini-pill">~${Math.round(res.totalGp / partySize).toLocaleString('pt-BR')} po / PJ</span>` : ''}
                            </div>
                        </div>
                    ` : ''}

                    ${(res.coins.pl || res.coins.po || res.coins.pe || res.coins.pp || res.coins.pc) ? `
                        <div class="dm-tr-coins">
                            ${res.coins.pl ? `<span class="dm-tr-coin is-pl">${res.coins.pl.toLocaleString('pt-BR')} PL</span>` : ''}
                            ${res.coins.po ? `<span class="dm-tr-coin is-po">${res.coins.po.toLocaleString('pt-BR')} PO</span>` : ''}
                            ${res.coins.pe ? `<span class="dm-tr-coin is-pe">${res.coins.pe.toLocaleString('pt-BR')} PE</span>` : ''}
                            ${res.coins.pp ? `<span class="dm-tr-coin is-pp">${res.coins.pp.toLocaleString('pt-BR')} PP</span>` : ''}
                            ${res.coins.pc ? `<span class="dm-tr-coin is-pc">${res.coins.pc.toLocaleString('pt-BR')} PC</span>` : ''}
                        </div>
                    ` : ''}

                    ${res.valuables.length ? `
                        <div class="dm-tr-block">
                            <span class="label-xs">GEMAS &amp; OBJETOS DE ARTE</span>
                            ${res.valuables.map(v => `<div class="dm-tr-line">• <strong>${esc(v.label)}</strong> (${v.unitGp.toLocaleString('pt-BR')} po cada • total ${v.totalGp.toLocaleString('pt-BR')} po)</div>`).join('')}
                        </div>
                    ` : ''}

                    ${res.magicItems.length ? `
                        <div class="dm-tr-block">
                            <span class="label-xs">ITENS MÁGICOS, POÇÕES &amp; PERGAMINHOS (${res.magicItems.length})</span>
                            ${res.magicItems.map(m => `
                                <div class="dm-tr-magic is-kind-${esc(m.kind)}">
                                    <div class="dm-shop-card-top">
                                        <strong>${esc(m.name)}</strong>
                                        <span class="dm-mini-pill">${esc(m.table)} • ${esc(m.rarity)}</span>
                                    </div>
                                    ${m.summary ? `<div class="label-xs">${esc(m.summary)}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    <button type="button" class="btn-outline" id="btn-tr-copy" style="width:100%;">COPIAR TESOURO</button>
                </div>
            ` : '<p class="empty-msg">Escolha a faixa de ND e clique em <strong>ROLAR TESOURO (DMG)</strong> ou sorteie direto nas <strong>TABELAS A–I</strong>.</p>'}
        </div>
    `;

    container.querySelectorAll('[data-tr-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            treasureUi.mode = btn.dataset.trMode;
            renderTreasureSubtab(container);
        });
    });

    container.querySelector('#tr-tier')?.addEventListener('change', (e) => {
        treasureUi.tier = e.target.value;
    });

    container.querySelector('#tr-qty')?.addEventListener('change', (e) => {
        treasureUi.qty = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
    });

    container.querySelector('#tr-guarantee')?.addEventListener('change', (e) => {
        treasureUi.guaranteeLoot = e.target.checked;
    });

    container.querySelector('#tr-xge')?.addEventListener('change', (e) => {
        treasureUi.includeXgeTce = e.target.checked;
    });

    container.querySelector('#btn-tr-roll')?.addEventListener('click', () => {
        generateTreasure();
        renderTreasureSubtab(container);
    });

    container.querySelectorAll('[data-roll-tbl]').forEach(btn => {
        btn.addEventListener('click', () => {
            rollSingleTableItem(btn.dataset.rollTbl);
            renderTreasureSubtab(container);
        });
    });

    container.querySelector('#btn-tr-copy')?.addEventListener('click', async () => {
        if (!treasureUi.lastResult) return;
        const txt = formatResultAsText(treasureUi.lastResult, partySize);
        try {
            await navigator.clipboard.writeText(txt);
            showToast('Tesouro copiado para a área de transferência!', 2400);
        } catch {
            showToast('Não foi possível copiar o texto.', 2400);
        }
    });
}