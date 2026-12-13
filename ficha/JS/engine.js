export const ABILITIES = [
    { id: 'str', name: 'Força', short: 'FOR' },
    { id: 'dex', name: 'Destreza', short: 'DES' },
    { id: 'con', name: 'Constituição', short: 'CON' },
    { id: 'int', name: 'Inteligência', short: 'INT' },
    { id: 'wis', name: 'Sabedoria', short: 'SAB' },
    { id: 'cha', name: 'Carisma', short: 'CAR' }
];

export const STAT_SHORT_PT = {
    str: 'FOR', dex: 'DES', con: 'CON', int: 'INT', wis: 'SAB', cha: 'CAR'
};

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];
export const POINT_BUY_BUDGET = 27;
export const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };

export function calcPointBuySpent(scores = {}) {
    return ABILITIES.reduce((sum, ab) => {
        const val = Math.max(8, Math.min(15, parseInt(scores?.[ab.id], 10) || 8));
        return sum + (POINT_BUY_COSTS[val] ?? 0);
    }, 0);
}

export const SKILLS = [
    { id: 'acrobatics', name: 'Acrobacia', stat: 'dex' },
    { id: 'animal', name: 'Adestrar Animais', stat: 'wis' },
    { id: 'arcana', name: 'Arcanismo', stat: 'int' },
    { id: 'athletics', name: 'Atletismo', stat: 'str' },
    { id: 'performance', name: 'Atuação', stat: 'cha' },
    { id: 'deception', name: 'Enganação', stat: 'cha' },
    { id: 'stealth', name: 'Furtividade', stat: 'dex' },
    { id: 'history', name: 'História', stat: 'int' },
    { id: 'intimidation', name: 'Intimidação', stat: 'cha' },
    { id: 'insight', name: 'Intuição', stat: 'wis' },
    { id: 'investigation', name: 'Investigação', stat: 'int' },
    { id: 'medicine', name: 'Medicina', stat: 'wis' },
    { id: 'nature', name: 'Natureza', stat: 'int' },
    { id: 'perception', name: 'Percepção', stat: 'wis' },
    { id: 'persuasion', name: 'Persuasão', stat: 'cha' },
    { id: 'sleight', name: 'Prestidigitação', stat: 'dex' },
    { id: 'religion', name: 'Religião', stat: 'int' },
    { id: 'survival', name: 'Sobrevivência', stat: 'wis' }
];

export const CONDITIONS_5E = [
    { id: 'blinded', name: 'Cego', tone: 'warn', desc: '• Falha automaticamente em qualquer teste de habilidade que exija visão.\n• Jogadas de ataque contra você têm vantagem e suas jogadas de ataque têm desvantagem.' },
    { id: 'charmed', name: 'Enfeitiçado', tone: 'warn', desc: '• Não pode atacar quem o enfeitiçou nem mirá-lo com habilidades ou efeitos mágicos nocivos.\n• Quem o enfeitiçou tem vantagem em testes de habilidade para interagir socialmente com você.' },
    { id: 'deafened', name: 'Surdo', tone: 'warn', desc: '• Não consegue ouvir e falha automaticamente em qualquer teste de habilidade que exija audição.' },
    { id: 'frightened', name: 'Amedrontado', tone: 'warn', desc: '• Desvantagem em testes de habilidade e jogadas de ataque enquanto a fonte do medo estiver na sua linha de visão.\n• Não pode se aproximar voluntariamente da fonte do medo.' },
    { id: 'grappled', name: 'Agarrado', tone: 'warn', desc: '• Seu deslocamento torna-se 0 e você não pode se beneficiar de nenhum bônus no deslocamento.\n• Termina se quem agarra ficar incapacitado ou se um efeito remover você do alcance.' },
    { id: 'incapacitated', name: 'Incapacitado', tone: 'danger', incapacitating: true, desc: '• Não pode realizar ações nem reações.\n• Quebra automaticamente a concentração em magias.' },
    { id: 'invisible', name: 'Invisível', tone: 'buff', desc: '• Impossível de ser visto sem magia ou sentido especial (considerado densamente obscurecido para se esconder).\n• Suas jogadas de ataque têm vantagem e jogadas de ataque contra você têm desvantagem.' },
    { id: 'paralyzed', name: 'Paralisado', tone: 'danger', incapacitating: true, desc: '• Fica Incapacitado, não pode se mover nem falar (deslocamento 0).\n• Falha automaticamente em testes de resistência de FOR e DES.\n• Ataques contra você têm vantagem; qualquer acerto de atacante a até 5 ft. é acerto crítico.' },
    { id: 'petrified', name: 'Petrificado', tone: 'danger', incapacitating: true, desc: '• Transformado em substância sólida inanimada (peso ×10); fica Incapacitado e não pode se mover nem falar.\n• Falha automaticamente em TR de FOR e DES; ataques contra você têm vantagem.\n• Resistência a todo dano e imunidade a veneno e doenças.' },
    { id: 'poisoned', name: 'Envenenado', tone: 'warn', desc: '• Desvantagem em todas as jogadas de ataque e em todos os testes de habilidade.' },
    { id: 'prone', name: 'Caído', tone: 'warn', desc: '• Só pode rastejar (cada pé custa +1 ft.) até gastar metade do deslocamento para levantar.\n• Desvantagem em jogadas de ataque.\n• Ataques a até 5 ft. contra você têm vantagem; ataques a mais de 5 ft. têm desvantagem.' },
    { id: 'restrained', name: 'Impedido', tone: 'warn', desc: '• Seu deslocamento torna-se 0 e não se beneficia de bônus no deslocamento.\n• Jogadas de ataque contra você têm vantagem e suas jogadas de ataque têm desvantagem.\n• Desvantagem em testes de resistência de Destreza.' },
    { id: 'stunned', name: 'Atordoado', tone: 'danger', incapacitating: true, desc: '• Fica Incapacitado, não pode se mover e só consegue falar com dificuldade (deslocamento 0).\n• Falha automaticamente em testes de resistência de FOR e DES.\n• Jogadas de ataque contra você têm vantagem.' },
    { id: 'unconscious', name: 'Inconsciente', tone: 'danger', incapacitating: true, desc: '• Fica Incapacitado, não pode se mover nem falar, fica sem noção do entorno, larga o que segura e cai no chão.\n• Falha automaticamente em TR de FOR e DES.\n• Ataques contra você têm vantagem; qualquer acerto de atacante a até 5 ft. é acerto crítico.' }
];

export const EXHAUSTION_LEVELS = [
    { level: 1, effect: 'Desvantagem em testes de habilidade' },
    { level: 2, effect: 'Deslocamento reduzido à metade' },
    { level: 3, effect: 'Desvantagem em jogadas de ataque e testes de resistência' },
    { level: 4, effect: 'Pontos de vida máximos reduzidos à metade' },
    { level: 5, effect: 'Deslocamento reduzido a 0' },
    { level: 6, effect: 'Morte' }
];

export const FIGHTING_STYLES = [
    { id: 'archery', name: 'Arquearia', source: 'PHB', classes: ['fighter', 'ranger'], desc: 'Você ganha +2 de bônus nas jogadas de ataque realizadas com uma arma de ataque à distância.' },
    { id: 'defense', name: 'Defesa', source: 'PHB', classes: ['fighter', 'paladin', 'ranger'], desc: 'Enquanto estiver usando armadura, você ganha +1 de bônus em sua Classe de Armadura (CA).' },
    { id: 'dueling', name: 'Duelismo', source: 'PHB', classes: ['fighter', 'paladin', 'ranger', 'bard_swords'], desc: 'Quando empunhar uma arma de ataque corpo a corpo em uma mão e nenhuma outra arma, você ganha +2 de bônus nas jogadas de dano com essa arma.' },
    { id: 'great_weapon', name: 'Combate com Armas Grandes', source: 'PHB', classes: ['fighter', 'paladin'], desc: 'Quando rolar 1 ou 2 em um dado de dano de ataque corpo a corpo com arma de Duas Mãos ou Versátil (usada com 2 mãos), pode rolar o dado novamente e usar o novo resultado.' },
    { id: 'two_weapon', name: 'Combate com Duas Armas', source: 'PHB', classes: ['fighter', 'ranger', 'bard_swords'], desc: 'Quando engajado em combate com duas armas, você pode adicionar seu modificador de habilidade ao dano do segundo ataque.' },
    { id: 'protection', name: 'Proteção', source: 'PHB', classes: ['fighter', 'paladin'], actionType: 'reaction', desc: 'Reação (usando escudo): quando uma criatura que você pode ver atacar um aliado a até 5 ft., impõe desvantagem na jogada de ataque.' },
    { id: 'interception', name: 'Intercepção', source: 'TCE', classes: ['fighter', 'paladin'], actionType: 'reaction', roll: '1d10', desc: 'Reação (usando escudo ou arma): quando uma criatura que você pode ver acertar um aliado a até 5 ft., reduz o dano em 1d10 + seu bônus de proficiência.' },
    { id: 'blind_fighting', name: 'Luta às Cegas', source: 'TCE', classes: ['fighter', 'paladin', 'ranger'], desc: 'Você possui Percepção às Cegas (Blindsight) com alcance de 10 ft., enxergando tudo fora de cobertura total mesmo na escuridão ou cego.' },
    { id: 'unarmed_fighting', name: 'Combate Desarmado', source: 'TCE', classes: ['fighter'], roll: '1d6', desc: 'Seus golpes desarmados causam 1d6 + mod. FOR de concussão (1d8 + mod. FOR sem armas ou escudo). No início do seu turno, causa 1d4 de concussão a 1 criatura agarrada.' },
    { id: 'thrown_weapon', name: 'Combate com Armas de Arremesso', source: 'TCE', classes: ['fighter', 'ranger'], desc: 'Você pode sacar uma arma com a propriedade Arremesso como parte do ataque e ganha +2 de dano ao realizar um ataque à distância com arma de arremesso.' },
    { id: 'superior_technique', name: 'Técnica Superior', source: 'TCE', classes: ['fighter'], max: 1, recovery: 'short', roll: '1d6', desc: 'Você aprende 1 Manobra de Mestre de Batalha e ganha 1 Dado de Superioridade (1d6), recuperado em Descanso Curto ou Longo.' },
    { id: 'blessed_warrior', name: 'Guerreiro Abençoado', source: 'TCE', classes: ['paladin'], desc: 'Você aprende 2 truques da lista de Clérigo (usando Carisma). Adicione-os em Magias → Gerenciar Magias como Sempre Preparadas.' },
    { id: 'druidic_warrior', name: 'Guerreiro Druídico', source: 'TCE', classes: ['ranger'], desc: 'Você aprende 2 truques da lista de Druida (usando Sabedoria). Adicione-os em Magias → Gerenciar Magias como Sempre Preparadas.' }
];

// Catálogos completos de Sub-Escolhas (PHB + XGE + TCE)
export const SUBCHOICE_CATALOGS = {
    invocations: [
        // PHB (32)
        { id: 'agonizing_blast', name: 'Rajada Agonizante', desc: 'Soma seu modificador de Carisma ao dano de cada feixe de Rajada Mística (aplicado automaticamente).' },
        { id: 'armor_of_shadows', name: 'Armadura de Sombras', desc: 'Conjura Armadura Arcana em si mesmo à vontade sem gastar espaço nem componentes materiais.' },
        { id: 'ascendant_step', name: 'Passo Ascendente (Nvl 9+)', desc: 'Conjura Levitação em si mesmo à vontade sem gastar espaço nem componentes materiais.' },
        { id: 'beast_speech', name: 'Fala das Bestas', desc: 'Conjura Falar com Animais à vontade sem gastar espaço de magia.' },
        { id: 'beguiling_influence', name: 'Influência Sedutora', desc: 'Você ganha proficiência nas perícias Enganação e Persuasão.' },
        { id: 'bewitching_whispers', name: 'Sussurros Fascinantes (Nvl 7+)', desc: 'Conjura Compulsão 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'book_of_ancient_secrets', name: 'Livro dos Segredos Antigos (Tomo)', desc: 'Aprende 2 rituais de 1º círculo de qualquer classe e pode copiar outros rituais no Livro das Sombras.' },
        { id: 'chains_of_carceri', name: 'Correntes de Carceri (Nvl 15+, Corrente)', desc: 'Conjura Imobilizar Monstro à vontade contra celestiais, corruptores ou elementais sem gastar espaço (1x/descanso longo por alvo).' },
        { id: 'devils_sight', name: 'Visão Diabólica', desc: 'Enxerga normalmente na escuridão comum e mágica até 120 ft.' },
        { id: 'dreadful_word', name: 'Palavra Terrível (Nvl 7+)', desc: 'Conjura Confusão 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'eldritch_sight', name: 'Visão Mística', desc: 'Conjura Detectar Magia à vontade sem gastar espaço de magia.' },
        { id: 'eldritch_spear', name: 'Lança Mística', desc: 'O alcance de sua magia Rajada Mística torna-se 300 ft.' },
        { id: 'eyes_of_the_rune_keeper', name: 'Olhos do Guardião das Runas', desc: 'Você consegue ler qualquer idioma escrito.' },
        { id: 'fiendish_vigor', name: 'Vigor Demoníaco', desc: 'Conjura Vitalidade Falsa em si mesmo à vontade como magia de 1º círculo sem gastar espaço nem componentes materiais.' },
        { id: 'gaze_of_two_minds', name: 'Olhar de Duas Mentes', desc: 'Usa ação para tocar um humanoide voluntário e perceber o ambiente através dos sentidos dele até o fim do seu próximo turno.' },
        { id: 'lifedrinker', name: 'Sorvedor de Vidas (Nvl 12+, Lâmina)', desc: 'Quando acerta uma criatura com sua arma de pacto, ela sofre dano necrótico extra igual ao seu modificador de Carisma (mín. 1).' },
        { id: 'mask_of_many_faces', name: 'Máscara de Muitas Faces', desc: 'Conjura Disfarçar-se à vontade sem gastar espaço de magia.' },
        { id: 'master_of_myriad_forms', name: 'Mestre das Infinitas Formas (Nvl 15+)', desc: 'Conjura Alterar-se à vontade sem gastar espaço de magia.' },
        { id: 'minions_of_chaos', name: 'Lacaios do Caos (Nvl 9+)', desc: 'Conjura Conjurar Elemental 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'mire_the_mind', name: 'Atolar a Mente (Nvl 5+)', desc: 'Conjura Lentidão 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'misty_visions', name: 'Visões Nebulosas', desc: 'Conjura Imagem Silenciosa à vontade sem gastar espaço nem componentes materiais.' },
        { id: 'one_with_shadows', name: 'Um com as Sombras (Nvl 5+)', desc: 'Em penumbra ou escuridão, usa ação para ficar Invisível até se mover ou realizar uma ação ou reação.' },
        { id: 'otherworldly_leap', name: 'Salto Sobrenatural (Nvl 9+)', desc: 'Conjura Salto em si mesmo à vontade sem gastar espaço nem componentes materiais.' },
        { id: 'repelling_blast', name: 'Rajada Repulsora', desc: 'Ao acertar com Rajada Mística, empurra a criatura até 10 ft. em linha reta para longe de você.' },
        { id: 'sculptor_of_flesh', name: 'Escultor de Carne (Nvl 7+)', desc: 'Conjura Metamorfose 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'sign_of_ill_omen', name: 'Sinal de Mau Agouro (Nvl 5+)', desc: 'Conjura Rogar Maldição 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'thief_of_five_fates', name: 'Ladrão dos Cinco Destinos', desc: 'Conjura Perdição 1x/descanso longo usando um espaço de magia de Bruxo.' },
        { id: 'thirsting_blade', name: 'Lâmina Sedenta (Nvl 5+, Lâmina)', desc: 'Ataca duas vezes em vez de uma com sua arma de pacto sempre que usar a ação de Ataque no seu turno.' },
        { id: 'visions_of_distant_realms', name: 'Visões de Reinos Distantes (Nvl 15+)', desc: 'Conjura Olho Arcano à vontade sem gastar espaço de magia.' },
        { id: 'voice_of_the_chain_master', name: 'Voz do Mestre das Correntes (Corrente)', desc: 'Comunica-se telepaticamente com seu familiar e percebe através dos sentidos dele a qualquer distância no mesmo plano.' },
        { id: 'whispers_of_the_grave', name: 'Sussurros do Túmulo (Nvl 9+)', desc: 'Conjura Falar com os Mortos à vontade sem gastar espaço de magia.' },
        { id: 'witch_sight', name: 'Visão da Bruxa (Nvl 15+)', desc: 'Enxerga a forma verdadeira de metamorfos ou criaturas ocultadas por magia de ilusão ou transmutação até 30 ft.' },

        // XGE (14)
        { id: 'aspect_of_the_moon', name: 'Aspecto da Lua (Tomo • XGE)', desc: 'Não precisa mais dormir nem pode ser forçado a dormir; pode fazer vigília leve durante o descanso longo.' },
        { id: 'cloak_of_flies', name: 'Manto de Moscas (Nvl 5+ • XGE)', desc: 'Ação bônus (1x/desc. curto): aura de 5 ft. dá vantagem em Intimidação, desvantagem em outros testes de CAR e causa dano de veneno igual ao mod. CAR a quem começa o turno nela.' },
        { id: 'eldritch_smite', name: 'Destruição Mística (Nvl 5+, Lâmina • XGE)', desc: '1x/turno ao acertar com arma de pacto, gasta espaço de Bruxo para +1d8 (+1d8/círculo) de força e derrubar alvo Enorme ou menor.' },
        { id: 'ghostly_gaze', name: 'Olhar Fantasmagórico (Nvl 7+ • XGE)', desc: 'Ação (1x/desc. curto, Conc. 1 min): ganha visão no escuro 30 ft. e enxerga através de objetos sólidos até 30 ft.' },
        { id: 'gift_of_the_depths', name: 'Dádiva das Profundezas (Nvl 5+ • XGE)', desc: 'Respira debaixo d\'água, ganha natação igual ao deslocamento e conjura Respirar na Água 1x/descanso longo sem gastar espaço.' },
        { id: 'gift_of_the_ever_living_ones', name: 'Dádiva dos Imortais (Corrente • XGE)', desc: 'Enquanto seu familiar estiver a até 100 ft., você trata qualquer dado rolado para recuperar seus PV como se tivesse tirado o valor máximo.' },
        { id: 'grasp_of_hadar', name: 'Aperto de Hadar (XGE)', desc: '1x/turno ao acertar uma criatura com Rajada Mística, pode puxá-la até 10 ft. em linha reta na sua direção.' },
        { id: 'improved_pact_weapon', name: 'Arma de Pacto Aprimorada (Lâmina • XGE)', desc: 'Sua arma de pacto serve como foco arcano, ganha +1 em ataque e dano (se já não tiver bônus mágico) e pode ser arco curto, arco longo, besta leve ou pesada.' },
        { id: 'lance_of_lethargy', name: 'Lança da Letargia (XGE)', desc: '1x/turno ao acertar uma criatura com Rajada Mística, reduz o deslocamento dela em 10 ft. até o fim do seu próximo turno.' },
        { id: 'maddening_hex', name: 'Maldição Enlouquecedora (Nvl 5+ • XGE)', desc: 'Ação bônus: causa dano psíquico igual ao mod. CAR (mín. 1) ao alvo da sua Bruxaria/maldição (até 30 ft.) e a criaturas à escolha a até 5 ft. dele.' },
        { id: 'relentless_hex', name: 'Maldição Implacável (Nvl 7+ • XGE)', desc: 'Ação bônus: teleporta-se magicamente até 30 ft. para um espaço desocupado a até 5 ft. do alvo da sua Bruxaria/maldição.' },
        { id: 'shroud_of_shadow', name: 'Mortalha das Sombras (Nvl 15+ • XGE)', desc: 'Conjura Invisibilidade à vontade sem gastar espaço de magia.' },
        { id: 'tomb_of_levistus', name: 'Tumba de Levistus (Nvl 5+ • XGE)', desc: 'Reação ao sofrer dano (1x/desc. curto): envolve-se em gelo ganhando 10 PV Temp por nível de Bruxo, vulnerabilidade a fogo e deslocamento 0/incapacitado até o fim do seu próximo turno.' },
        { id: 'tricksters_escape', name: 'Fuga do Trapaceiro (Nvl 7+ • XGE)', desc: 'Conjura Movimentação Livre em si mesmo 1x/descanso longo sem gastar espaço de magia.' },

        // TCE (8)
        { id: 'bond_of_the_talisman', name: 'Vínculo do Talismã (Nvl 12+, Talismã • TCE)', desc: 'Ação (prof./desc. longo): enquanto outra criatura usa seu talismã, você ou ela pode se teleportar para o espaço adjacente ao outro no mesmo plano.' },
        { id: 'eldritch_mind', name: 'Mente Mística (TCE)', desc: 'Vantagem em Testes de Resistência de Constituição para manter Concentração (aplicado automaticamente).' },
        { id: 'far_scribe', name: 'Escriba Distante (Nvl 5+, Tomo • TCE)', desc: 'Até prof. criaturas escrevem o nome no seu Livro das Sombras; você conjura Mensagem (Sending) à vontade para qualquer uma delas sem gastar espaço.' },
        { id: 'gift_of_the_protectors', name: 'Dádiva dos Protetores (Nvl 9+, Tomo • TCE)', desc: 'Até prof. criaturas escrevem o nome no Livro; 1x/descanso longo, quando uma delas cairia a 0 PV, cai para 1 PV em vez disso.' },
        { id: 'investment_of_the_chain_master', name: 'Investidura do Mestre das Correntes (Corrente • TCE)', desc: 'Seu familiar ganha voo ou natação 40 ft., ataques mágicos, usa sua CD de magia, ataca com sua ação bônus e você pode usar reação para dar resistência a dano a ele.' },
        { id: 'protection_of_the_talisman', name: 'Proteção do Talismã (Nvl 7+, Talismã • TCE)', desc: 'Quem veste seu talismã pode somar 1d4 a um teste de resistência que falhou (usos = prof./descanso longo).' },
        { id: 'rebuke_of_the_talisman', name: 'Repreensão do Talismã (Talismã • TCE)', desc: 'Reação quando o portador do talismã sofre dano de um atacante até 30 ft.: causa dano psíquico igual à sua proficiência e empurra 10 ft. (prof./descanso longo).' },
        { id: 'undying_servitude', name: 'Servidão Imortal (Nvl 5+ • TCE)', desc: 'Conjura Animar Mortos 1x/descanso longo sem gastar espaço de magia.' }
    ],
    metamagic: [
        { id: 'quickened', name: 'Magia Acelerada (2 pts)', desc: 'Muda o tempo de conjuração de 1 Ação para 1 Ação Bônus.' },
        { id: 'twinned', name: 'Magia Gêmea (1 pt/círc.)', desc: 'Afeta uma segunda criatura ao alcance com uma magia de alvo único.' },
        { id: 'subtle', name: 'Magia Sutil (1 pt)', desc: 'Conjura sem componentes verbais ou somáticos (imune a Contra-Mágica).' },
        { id: 'careful', name: 'Magia Cuidadosa (1 pt)', desc: 'Até mod. CAR aliados passam automaticamente no TR da magia.' },
        { id: 'empowered', name: 'Magia Potencializada (1 pt)', desc: 'Rola novamente até mod. CAR dados de dano da magia.' },
        { id: 'heightened', name: 'Magia Elevada (3 pts)', desc: 'Impõe desvantagem no primeiro TR de 1 alvo contra a magia.' },
        { id: 'distant', name: 'Magia Distante (1 pt)', desc: 'Dobra o alcance da magia (ou muda Toque para 30 ft.).' },
        { id: 'extended', name: 'Magia Estendida (1 pt)', desc: 'Dobra a duração da magia (máx. 24 horas).' },
        { id: 'transmuted', name: 'Magia Transmutada (1 pt • TCE)', desc: 'Altera o tipo de dano elemental entre ácido, frio, fogo, elétrico, veneno ou trovão.' },
        { id: 'seeking', name: 'Magia Perseguidora (2 pts • TCE)', desc: 'Quando erra uma jogada de ataque com uma magia, gasta 2 pontos de feitiçaria para rolar o d20 novamente e usar o novo resultado.' }
    ],
    maneuvers: [
        // PHB (16)
        { id: 'precision_attack', name: 'Ataque Preciso', desc: 'Soma 1 Dado de Superioridade à jogada de ataque com arma (antes ou depois de rolar, antes de saber o resultado).' },
        { id: 'trip_attack', name: 'Ataque Derrubador', desc: 'Ao acertar, soma o dado ao dano; alvo Grande ou menor faz TR FOR ou cai no chão (Caído).' },
        { id: 'menacing_attack', name: 'Ataque Ameaçador', desc: 'Ao acertar, soma o dado ao dano; alvo faz TR SAB ou fica Amedrontado por você até o fim do seu próximo turno.' },
        { id: 'riposte', name: 'Ripostar', desc: 'Reação quando um inimigo erra um ataque corpo a corpo contra você: faz 1 ataque corpo a corpo contra ele somando o dado ao dano.' },
        { id: 'disarming_attack', name: 'Ataque Desarmador', desc: 'Ao acertar, soma o dado ao dano; alvo faz TR FOR ou larga 1 item que esteja segurando aos pés dele.' },
        { id: 'pushing_attack', name: 'Ataque Empurrador', desc: 'Ao acertar, soma o dado ao dano; alvo Grande ou menor faz TR FOR ou é empurrado até 15 ft. para longe.' },
        { id: 'parry', name: 'Aparar', desc: 'Reação ao sofrer dano corpo a corpo: reduz o dano em 1 Dado de Superioridade + mod. DES.' },
        { id: 'feinting_attack', name: 'Ataque Fintado', desc: 'Ação bônus: ganha vantagem no próximo ataque neste turno contra 1 alvo a até 5 ft. e soma o dado ao dano se acertar.' },
        { id: 'commanders_strike', name: 'Golpe do Comandante', desc: 'Substitui 1 ataque + ação bônus para 1 aliado fazer 1 ataque usando reação, somando o dado ao dano.' },
        { id: 'distracting_strike', name: 'Golpe Distrativo', desc: 'Ao acertar, soma o dado ao dano; o próximo ataque de um aliado contra o alvo antes do seu próximo turno tem vantagem.' },
        { id: 'evasive_footwork', name: 'Jogo de Pés Evasivo', desc: 'Ao se mover, rola 1 Dado de Superioridade e soma à sua CA até parar de se mover.' },
        { id: 'goading_attack', name: 'Ataque Provocador', desc: 'Ao acertar, soma o dado ao dano; alvo faz TR SAB ou tem desvantagem em ataques contra qualquer alvo que não seja você até o fim do seu próximo turno.' },
        { id: 'lunging_attack', name: 'Ataque com Estocada', desc: 'Aumenta o alcance do seu ataque corpo a corpo em +5 ft. e, se acertar, soma o dado ao dano.' },
        { id: 'maneuvering_attack', name: 'Ataque de Manobra', desc: 'Ao acertar, soma o dado ao dano; 1 aliado pode usar reação para mover metade do deslocamento sem provocar ataques de oportunidade do alvo.' },
        { id: 'rally', name: 'Reagrupar', desc: 'Ação bônus: 1 aliado que possa ver ou ouvir você ganha PV Temporários iguais a 1 Dado de Superioridade + mod. CAR.' },
        { id: 'sweeping_attack', name: 'Ataque Amplo', desc: 'Ao acertar um ataque corpo a corpo, causa dano igual ao Dado de Superioridade a outra criatura a até 5 ft. do alvo (se a rolagem original também acertaria a CA dela).' },

        // TCE (7)
        { id: 'brace', name: 'Preparar-se (Brace • TCE)', desc: 'Reação quando uma criatura que você pode ver entra no alcance da sua arma corpo a corpo: faz 1 ataque contra ela somando o dado ao dano se acertar.' },
        { id: 'ambush', name: 'Emboscada (TCE)', desc: 'Ao rolar Furtividade ou Iniciativa (se não estiver incapacitado), soma 1 Dado de Superioridade ao resultado.' },
        { id: 'bait_and_switch', name: 'Isca e Troca (TCE)', desc: 'No seu turno, gasta 5 ft. de movimento para trocar de lugar com 1 aliado voluntário a até 5 ft. (sem provocar AdO); você ou o aliado soma o dado à CA até o início do seu próximo turno.' },
        { id: 'commanding_presence', name: 'Presença Comandante (TCE)', desc: 'Ao fazer um teste de Intimidação, Atuação ou Persuasão, soma 1 Dado de Superioridade ao resultado.' },
        { id: 'grappling_strike', name: 'Golpe Agarrador (TCE)', desc: 'Imediatamente após acertar um ataque corpo a corpo, usa ação bônus para tentar Agarrar o alvo, somando o dado ao teste de Atletismo.' },
        { id: 'quick_toss', name: 'Arremesso Rápido (TCE)', desc: 'Ação bônus: saca (se necessário) e faz 1 ataque à distância com arma de Arremesso, somando o dado ao dano se acertar.' },
        { id: 'tactical_assessment', name: 'Avaliação Tática (TCE)', desc: 'Ao fazer um teste de Investigação, História ou Intuição, soma 1 Dado de Superioridade ao resultado.' }
    ],
    infusions: [
        // Todas as 14 Infusões nomeadas do TCE + Replicar Itens Mágicos populares (22)
        { id: 'armor_of_magical_strength', name: 'Armadura de Força Mágica (Sint. • TCE)', desc: 'Armadura (6 cargas, rec. 1d6 ao amanhecer): soma mod. INT a teste/TR de FOR ou usa reação (1 carga) para não cair Caído.' },
        { id: 'enhanced_arcane_focus', name: 'Foco Arcano Aprimorado (Sint. • TCE)', desc: 'Foco mágico dá +1 (+2 no Nvl 10) em jogadas de ataque mágico e ignora meia cobertura.' },
        { id: 'enhanced_defense', name: 'Defesa Aprimorada (TCE)', desc: 'Armadura ou escudo ganha +1 CA (+2 no Nvl 10 de Artífice).' },
        { id: 'enhanced_weapon', name: 'Arma Aprimorada (TCE)', desc: 'Arma simples ou marcial ganha +1 ataque e dano (+2 no Nvl 10 de Artífice).' },
        { id: 'homunculus_servant', name: 'Servo Homúnculo (TCE)', desc: 'Cria um pequeno constructo voador (gema de 100 po) que age logo após seu turno.' },
        { id: 'mind_sharpener', name: 'Aguçador Mental (TCE)', desc: 'Armadura ou manto (4 cargas, rec. 1d4 ao amanhecer): reação ao falhar em Concentração para passar automaticamente.' },
        { id: 'repeating_shot', name: 'Tiro Repetitivo (Sint. • TCE)', desc: 'Arma à distância com munição ganha +1 ataque/dano, ignora Recarregar e cria munição mágica (não consome munição).' },
        { id: 'returning_weapon', name: 'Arma Retornável (TCE)', desc: 'Arma de arremesso ganha +1 ataque/dano e retorna à mão imediatamente após o ataque.' },
        { id: 'boots_of_the_winding_path', name: 'Botas do Caminho Sinuoso (Nvl 6+, Sint. • TCE)', desc: 'Ação bônus: teleporta até 15 ft. para um espaço desocupado que você ocupou anteriormente neste turno.' },
        { id: 'radiant_weapon', name: 'Arma Radiante (Nvl 6+, Sint. • TCE)', desc: 'Arma +1 que emite luz 30/60 ft. (4 cargas): reação ao ser atingido para forçar TR CON ou cegar o atacante até o fim do próximo turno dele.' },
        { id: 'repulsion_shield', name: 'Escudo de Repulsão (Nvl 6+, Sint. • TCE)', desc: 'Escudo +1 CA (4 cargas): reação ao sofrer ataque corpo a corpo para empurrar o atacante até 15 ft.' },
        { id: 'resistant_armor', name: 'Armadura Resistente (Nvl 6+, Sint. • TCE)', desc: 'Armadura concede resistência a 1 tipo de dano escolhido (ácido, frio, fogo, força, elétrico, necrótico, veneno, psíquico, radiante ou trovão).' },
        { id: 'spell_refueling_ring', name: 'Anel de Recarga Mágica (Nvl 6+, Sint. • TCE)', desc: 'Ação (1x/amanhecer): recupera 1 espaço de magia gasto de até 3º círculo.' },
        { id: 'helm_of_awareness', name: 'Elmo da Prontidão (Nvl 10+, Sint. • TCE)', desc: 'Concede vantagem em jogadas de Iniciativa e impede que você seja surpreendido enquanto não estiver incapacitado.' },
        { id: 'arcane_propulsion_armor', name: 'Armadura de Propulsão Arcana (Nvl 14+, Sint. • TCE)', desc: '+5 ft. deslocamento, manoplas mágicas (1d8 força, arremesso 20/60 ft. retornável), não pode ser removida contra vontade e substitui membros perdidos.' },
        { id: 'replicate_magic_item', name: 'Replicar Item Mágico (Tabela TCE)', desc: 'Escolhe 1 item mágico da tabela de Replicar Item Mágico do Artífice (Nvl 2, 6, 10 ou 14) para criar.' },
        { id: 'bag_of_holding', name: 'Replicar: Mochila de Carga (Nvl 2+ • TCE)', desc: 'Replica uma Mochila de Carga (peso fixo 15 lb., espaço extradimensional de até 500 lb.).' },
        { id: 'alchemy_jug', name: 'Replicar: Jarro de Alquimia (Nvl 2+ • TCE)', desc: 'Replica um Jarro de Alquimia capaz de produzir líquidos variados 1x/dia.' },
        { id: 'goggles_of_night', name: 'Replicar: Óculos da Noite (Nvl 2+ • TCE)', desc: 'Concede Visão no Escuro de 60 ft. (ou aumenta em +60 ft. se já possuir).' },
        { id: 'cloak_of_protection', name: 'Replicar: Manto de Proteção (Nvl 10+, Sint. • TCE)', desc: 'Concede +1 na CA e em todos os Testes de Resistência.' },
        { id: 'winged_boots', name: 'Replicar: Botas Aladas (Nvl 10+, Sint. • TCE)', desc: 'Concede deslocamento de voo igual ao seu deslocamento de caminhada por até 4 horas.' },
        { id: 'amulet_of_health', name: 'Replicar: Amuleto de Saúde (Nvl 14+, Sint. • TCE)', desc: 'Define seu valor de Constituição como 19 enquanto estiver usando o amuleto.' }
    ],
    elements: [
        { id: 'Ácido', name: 'Ácido', desc: 'Dano de Ácido' },
        { id: 'Frio', name: 'Frio', desc: 'Dano de Frio' },
        { id: 'Fogo', name: 'Fogo', desc: 'Dano de Fogo' },
        { id: 'Elétrico', name: 'Elétrico', desc: 'Dano Elétrico' },
        { id: 'Trovão', name: 'Trovão', desc: 'Dano de Trovão' }
    ]
};

// Pré-requisitos oficiais de Multiclasse (PHB pág. 163 + TCE Artífice)
export const MULTICLASS_PREREQS = {
    artificer: { all: [{ ab: 'int', min: 13 }] },
    barbarian: { all: [{ ab: 'str', min: 13 }] },
    bard:      { all: [{ ab: 'cha', min: 13 }] },
    cleric:    { all: [{ ab: 'wis', min: 13 }] },
    druid:     { all: [{ ab: 'wis', min: 13 }] },
    fighter:   { any: [{ ab: 'str', min: 13 }, { ab: 'dex', min: 13 }] },
    monk:      { all: [{ ab: 'dex', min: 13 }, { ab: 'wis', min: 13 }] },
    paladin:   { all: [{ ab: 'str', min: 13 }, { ab: 'cha', min: 13 }] },
    ranger:    { all: [{ ab: 'dex', min: 13 }, { ab: 'wis', min: 13 }] },
    rogue:     { all: [{ ab: 'dex', min: 13 }] },
    sorcerer:  { all: [{ ab: 'cha', min: 13 }] },
    warlock:   { all: [{ ab: 'cha', min: 13 }] },
    wizard:    { all: [{ ab: 'int', min: 13 }] }
};

export const MULTICLASS_PROFICIENCIES = {
    artificer: { armor: ['light', 'medium', 'shield'], weapons: [] },
    barbarian: { armor: ['shield'], weapons: ['simple', 'martial'] },
    bard:      { armor: ['light'], weapons: [] },
    cleric:    { armor: ['light', 'medium', 'shield'], weapons: [] },
    druid:     { armor: ['light', 'medium', 'shield'], weapons: [] },
    fighter:   { armor: ['light', 'medium', 'shield'], weapons: ['simple', 'martial'] },
    monk:      { armor: [], weapons: ['simple', 'espada curta'] },
    paladin:   { armor: ['light', 'medium', 'shield'], weapons: ['simple', 'martial'] },
    ranger:    { armor: ['light', 'medium', 'shield'], weapons: ['simple', 'martial'] },
    rogue:     { armor: ['light'], weapons: [] },
    sorcerer:  { armor: [], weapons: [] },
    warlock:   { armor: ['light'], weapons: ['simple'] },
    wizard:    { armor: [], weapons: [] }
};

export function calcMod(score) {
    return Math.floor(((score || 10) - 10) / 2);
}

export function calcProfBonus(level) {
    return Math.ceil((level || 1) / 4) + 1;
}

export function fmtMod(n) {
    return n >= 0 ? `+${n}` : `${n}`;
}

function normalizeKey(str = '') {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase();
}

const CLASS_HIT_DICE_RULES = [
    { die: 12, id: 'barbarian', keys: ['barbaro', 'barbarian'] },
    { die: 10, id: 'fighter',   keys: ['guerreiro', 'fighter'] },
    { die: 10, id: 'paladin',   keys: ['paladino', 'paladin'] },
    { die: 10, id: 'ranger',    keys: ['patrulheiro', 'ranger'] },
    { die: 6,  id: 'sorcerer',  keys: ['feiticeiro', 'sorcerer'] },
    { die: 6,  id: 'wizard',    keys: ['mago', 'wizard'] },
    { die: 8,  id: 'bard',      keys: ['bardo', 'bard'] },
    { die: 8,  id: 'warlock',   keys: ['bruxo', 'warlock'] },
    { die: 8,  id: 'cleric',    keys: ['clerigo', 'cleric'] },
    { die: 8,  id: 'druid',     keys: ['druida', 'druid'] },
    { die: 8,  id: 'rogue',     keys: ['ladino', 'rogue'] },
    { die: 8,  id: 'monk',      keys: ['monge', 'monk'] },
    { die: 8,  id: 'artificer', keys: ['artifice', 'artificer'] }
];

export function resolveClassIdFromName(charClass = '') {
    const key = normalizeKey(charClass);
    for (const rule of CLASS_HIT_DICE_RULES) {
        if (rule.keys.some(k => key.includes(k))) return rule.id;
    }
    return key || 'fighter';
}

export function getHitDieSize(charClass = '') {
    const key = normalizeKey(charClass);
    for (const rule of CLASS_HIT_DICE_RULES) {
        if (rule.keys.some(k => key.includes(k))) return rule.die;
    }
    return 8;
}

// ==========================================
// REGRAS OPCIONAIS DA FICHA (LIGAR / DESLIGAR)
// ==========================================

export function ensureRulesState(c) {
    if (!c) return { trackWeight: false, variantEncumbrance: false, trackAmmo: false };
    if (!c.rules || typeof c.rules !== 'object') {
        c.rules = { trackWeight: false, variantEncumbrance: false, trackAmmo: false };
    }
    c.rules.trackWeight = Boolean(c.rules.trackWeight);
    c.rules.variantEncumbrance = Boolean(c.rules.variantEncumbrance);
    c.rules.trackAmmo = Boolean(c.rules.trackAmmo);
    return c.rules;
}

export function isSmallCharacter(c) {
    const sz = normalizeKey(c?.size || '');
    if (sz === 'pequeno' || sz === 'small') return true;
    const race = normalizeKey(c?.race || '');
    return race.includes('halfling') || race.includes('gnomo') || race.includes('gnome');
}

// ==========================================
// PESO, CONTÊINERES E CAPACIDADE DE CARGA (5E)
// ==========================================

const DEFAULT_WEIGHT_PATTERNS = [
    // Armaduras (PHB)
    { match: ['armadura de placas', 'plate armor'], weight: 65 },
    { match: ['armadura de talas', 'splint'], weight: 60 },
    { match: ['cota de malha', 'chain mail'], weight: 55 },
    { match: ['meia-armadura', 'meia armadura', 'half plate'], weight: 40 },
    { match: ['cota de aneis', 'ring mail'], weight: 40 },
    { match: ['brunea', 'scale mail'], weight: 45 },
    { match: ['peitoral', 'breastplate'], weight: 20 },
    { match: ['camisao de malha', 'chain shirt'], weight: 20 },
    { match: ['gibao de peles', 'hide armor'], weight: 12 },
    { match: ['couro batido', 'studded leather'], weight: 13 },
    { match: ['couro', 'leather'], weight: 10 },
    { match: ['acolchoada', 'padded'], weight: 8 },
    // Armas (PHB)
    { match: ['pique', 'pike'], weight: 18 },
    { match: ['besta pesada', 'heavy crossbow'], weight: 18 },
    { match: ['malho', 'maul'], weight: 10 },
    { match: ['machado grande', 'greataxe'], weight: 7 },
    { match: ['espada grande', 'greatsword'], weight: 6 },
    { match: ['alabarda', 'halberd'], weight: 6 },
    { match: ['glaive'], weight: 6 },
    { match: ['lanca de montaria', 'lance'], weight: 6 },
    { match: ['besta leve', 'light crossbow'], weight: 5 },
    { match: ['bordao', 'quarterstaff'], weight: 4 },
    { match: ['tridente', 'trident'], weight: 4 },
    { match: ['mangual', 'flail'], weight: 2 },
    { match: ['maca estrela', 'morningstar'], weight: 4 },
    { match: ['maca', 'mace'], weight: 4 },
    { match: ['machado de batalha', 'battleaxe'], weight: 4 },
    { match: ['espada longa', 'longsword'], weight: 3 },
    { match: ['besta de mao', 'hand crossbow'], weight: 3 },
    { match: ['cimitarra', 'scimitar'], weight: 3 },
    { match: ['lanca', 'spear'], weight: 3 },
    { match: ['espada curta', 'shortsword'], weight: 2 },
    { match: ['rapieira', 'rapier'], weight: 2 },
    { match: ['arco longo', 'longbow'], weight: 2 },
    { match: ['arco curto', 'shortbow'], weight: 2 },
    { match: ['machadinha', 'handaxe'], weight: 2 },
    { match: ['martelo de guerra', 'warhammer'], weight: 2 },
    { match: ['picareta de guerra', 'war pick'], weight: 2 },
    { match: ['martelo leve', 'light hammer'], weight: 2 },
    { match: ['azagaia', 'javelin'], weight: 2 },
    { match: ['clava grande', 'greatclub'], weight: 10 },
    { match: ['clava', 'club'], weight: 2 },
    { match: ['foice curta', 'sickle'], weight: 2 },
    { match: ['rede', 'net'], weight: 3 },
    { match: ['chicote', 'whip'], weight: 3 },
    { match: ['adaga', 'dagger'], weight: 1 },
    { match: ['zarabatana', 'blowgun'], weight: 1 },
    { match: ['dardo', 'dart'], weight: 0.25 },
    { match: ['funda', 'sling'], weight: 0 },
    // Munição (peso unitário)
    { match: ['virote', 'bolt'], weight: 0.075 },
    { match: ['flecha', 'arrow'], weight: 0.05 },
    { match: ['bala de funda', 'sling bullet'], weight: 0.075 },
    { match: ['agulha de zarabatana', 'blowgun needle'], weight: 0.02 },
    // Contêineres e equipamentos comuns
    { match: ['mochila de carga', 'bag of holding'], weight: 15 },
    { match: ['mochila pratica', 'handy haversack'], weight: 5 },
    { match: ['bau', 'chest'], weight: 25 },
    { match: ['mochila', 'backpack', 'pacote de ', 'pacote do '], weight: 5 },
    { match: ['aljava', 'quiver'], weight: 1 },
    { match: ['saco de dormir', 'bedroll'], weight: 7 },
    { match: ['saco', 'sack'], weight: 0.5 },
    { match: ['bolsa', 'pouch'], weight: 1 },
    { match: ['corda de canhamo', 'hempen rope'], weight: 10 },
    { match: ['corda de seda', 'silk rope'], weight: 5 },
    { match: ['corda', 'rope'], weight: 10 },
    { match: ['racao', 'racoes', 'ration'], weight: 2 },
    { match: ['cantil', 'waterskin'], weight: 5 },
    { match: ['tocha', 'torch'], weight: 1 },
    { match: ['pe de cabra', 'crowbar'], weight: 5 },
    { match: ['martelo', 'hammer'], weight: 3 },
    { match: ['piton', 'pitons', 'grampo'], weight: 0.25 },
    { match: ['kit de curandeiro', 'healer'], weight: 3 },
    { match: ['kit de refeicao', 'mess kit'], weight: 1 },
    { match: ['caixa de fogo', 'tinderbox'], weight: 1 },
    { match: ['pocao', 'potion', 'oleo', 'oil', 'frasco'], weight: 0.5 },
    { match: ['pergaminho', 'scroll', 'anel', 'ring'], weight: 0 },
    { match: ['grimorio', 'spellbook', 'livro'], weight: 3 },
    { match: ['tenda', 'tent'], weight: 20 },
    { match: ['lanterna', 'lantern'], weight: 2 }
];

export function isExtradimensionalItem(item) {
    if (!item) return false;
    if (item.isExtradimensional === true) return true;
    if (item.isExtradimensional === false) return false;
    const key = normalizeKey(`${item.id || ''} ${item.name || ''}`);
    return key.includes('mochila de carga')
        || key.includes('bag of holding')
        || key.includes('mochila pratica')
        || key.includes('handy haversack')
        || key.includes('aljava de ehlonna')
        || key.includes('quiver of ehlonna')
        || key.includes('buraco portatil')
        || key.includes('portable hole');
}

export function getDefaultContainerCapacity(item) {
    if (!item) return 0;
    const key = normalizeKey(`${item.id || ''} ${item.name || ''}`);
    if (key.includes('mochila de carga') || key.includes('bag of holding')) return 500;
    if (key.includes('mochila pratica') || key.includes('handy haversack')) return 120;
    if (key.includes('bau') || key.includes('chest')) return 300;
    if (key.includes('barril') || key.includes('barrel')) return 300;
    if (key.includes('cesta') || key.includes('basket')) return 40;
    if (key.includes('bolsa') || key.includes('pouch')) return 6;
    if (key.includes('aljava') || key.includes('quiver')) return 5;
    // Mochila comum e todos os Pacotes (Explorador, Assaltante, etc.) têm limite normal de mochila (30 lb.)
    return 30;
}

export function getDefaultItemWeight(item) {
    if (!item) return 0;
    const key = normalizeKey(`${item.name || ''} ${item.id || ''}`);
    for (const entry of DEFAULT_WEIGHT_PATTERNS) {
        if (entry.match.some(m => key.includes(m))) return entry.weight;
    }
    if (item.type === 'shield') return 6;
    if (item.type === 'armor') {
        if (item.armorType === 'heavy') return 55;
        if (item.armorType === 'medium') return 20;
        return 10;
    }
    if (item.type === 'weapon') return 3;
    if (item.type === 'consumable') return 0.5;
    return 1;
}

export function getItemUnitWeight(item) {
    if (!item) return 0;
    const raw = item.weight;
    if (raw !== undefined && raw !== null && raw !== '' && !Number.isNaN(Number(raw))) {
        return Math.max(0, Number(raw));
    }
    return getDefaultItemWeight(item);
}

export function getContainerWeightInfo(item) {
    const qty = Math.max(1, parseInt(item?.qty, 10) || 1);
    const selfWeight = getItemUnitWeight(item) * qty;
    const contents = Array.isArray(item?.contents) ? item.contents : [];
    const contentsWeight = contents.reduce((sum, sub) => {
        const subQty = Math.max(1, parseInt(sub?.qty, 10) || 1);
        return sum + getItemUnitWeight(sub) * subQty;
    }, 0);
    const extradimensional = isExtradimensionalItem(item);
    const capacity = (item?.containerCapacity !== undefined && item?.containerCapacity !== null && item?.containerCapacity !== '')
        ? Math.max(0, Number(item.containerCapacity) || 0)
        : getDefaultContainerCapacity(item);
    const carriedContribution = extradimensional ? selfWeight : (selfWeight + contentsWeight);
    const isOverCapacity = capacity > 0 && contentsWeight > capacity;

    return {
        selfWeight: Math.round(selfWeight * 100) / 100,
        contentsWeight: Math.round(contentsWeight * 100) / 100,
        carriedContribution: Math.round(carriedContribution * 100) / 100,
        capacity,
        isExtradimensional: extradimensional,
        isOverCapacity
    };
}

export function calculateCarryingCapacity(c) {
    const rules = ensureRulesState(c);
    const str = Math.max(1, parseInt(c?.scores?.str, 10) || 10);
    const sizeKey = normalizeKey(c?.size || '');
    const hasPowerfulBuild = hasResourceMatch(c, { names: ['porte poderoso', 'powerful build', 'constituição poderosa'] });
    const sizeMult = (sizeKey === 'miudo' || sizeKey === 'tiny')
        ? 0.5
        : (hasPowerfulBuild || sizeKey === 'grande' || sizeKey === 'large' ? 2 : 1);

    const max = Math.round(str * 15 * sizeMult);
    const encumberedAt = Math.round(str * 5 * sizeMult);
    const heavilyEncumberedAt = Math.round(str * 10 * sizeMult);

    let itemsWeight = 0;
    const overCapacityContainers = [];

    (c?.inventory || []).forEach(item => {
        if (!item) return;
        if (item.isContainer) {
            const info = getContainerWeightInfo(item);
            itemsWeight += info.carriedContribution;
            if (info.isOverCapacity) overCapacityContainers.push(item.name);
        } else {
            const qty = Math.max(1, parseInt(item.qty, 10) || 1);
            itemsWeight += getItemUnitWeight(item) * qty;
        }
    });

    const cur = ensureCurrencyState(c);
    const totalCoins = (cur.pl || 0) + (cur.po || 0) + (cur.pp || 0) + (cur.pc || 0);
    const coinsWeight = Math.round((totalCoins / 50) * 100) / 100;
    const totalWeight = Math.round((itemsWeight + coinsWeight) * 100) / 100;

    let status = 'normal';
    let label = 'Normal';
    let speedPenalty = 0;
    let hasHeavyDisadv = false;

    if (rules.trackWeight) {
        if (totalWeight > max) {
            status = 'over';
            label = 'Excedido (Desloc. 5 ft.)';
            hasHeavyDisadv = rules.variantEncumbrance;
        } else if (rules.variantEncumbrance && totalWeight > heavilyEncumberedAt) {
            status = 'heavy';
            label = 'Muito Sobrecarregado (−20 ft. • Desv.)';
            speedPenalty = 20;
            hasHeavyDisadv = true;
        } else if (rules.variantEncumbrance && totalWeight > encumberedAt) {
            status = 'encumbered';
            label = 'Sobrecarregado (−10 ft.)';
            speedPenalty = 10;
        }
    }

    const percent = max > 0 ? Math.min(100, Math.round((totalWeight / max) * 100)) : 0;

    return {
        enabled: rules.trackWeight,
        variant: rules.variantEncumbrance,
        totalWeight,
        itemsWeight: Math.round(itemsWeight * 100) / 100,
        coinsWeight,
        max,
        encumberedAt,
        heavilyEncumberedAt,
        percent,
        status,
        label,
        speedPenalty,
        hasHeavyDisadv,
        overCapacityContainers
    };
}

// ==========================================
// CONTROLE DE MUNIÇÃO (REGRA OPCIONAL)
// ==========================================

const AMMO_CATALOG = {
    arrows:  { label: 'Flechas', defaultId: 'phb_arrows', match: ['flecha', 'arrow'] },
    bolts:   { label: 'Virotes', defaultId: 'phb_crossbow_bolts', match: ['virote', 'bolt'] },
    bullets: { label: 'Balas de Funda', defaultId: 'phb_sling_bullets', match: ['bala de funda', 'sling bullet', 'pedra de funda'] },
    needles: { label: 'Agulhas', defaultId: 'phb_blowgun_needles', match: ['agulha', 'needle'] }
};

export function getWeaponAmmoType(weapon) {
    if (!weapon || weapon.type !== 'weapon') return null;
    if (weapon.noAmmo) return null;
    const props = Array.isArray(weapon.properties) ? weapon.properties : [];
    const nameKey = normalizeKey(weapon.name || '');
    if (props.includes('thrown') && !props.includes('ranged')) return null;

    if (nameKey.includes('arco') || nameKey.includes('bow')) {
        if (nameKey.includes('besta') || nameKey.includes('crossbow')) return 'bolts';
        return 'arrows';
    }
    if (nameKey.includes('besta') || nameKey.includes('crossbow')) return 'bolts';
    if (nameKey.includes('funda') || nameKey.includes('sling')) return 'bullets';
    if (nameKey.includes('zarabatana') || nameKey.includes('blowgun')) return 'needles';
    return null;
}

export function hasRepeatingShotInfusion(c) {
    return Boolean(c?.choices?.infusions?.includes('repeating_shot'))
        || hasResourceMatch(c, { names: ['tiro repetitivo', 'repeating shot'] });
}

export function getWeaponAmmoInfo(c, weapon) {
    const ammoType = getWeaponAmmoType(weapon);
    if (!ammoType) return { needsAmmo: false, ammoType: null, ammoLabel: '', totalQty: 0, repeating: false, entries: [] };

    const repeating = hasRepeatingShotInfusion(c);
    const cfg = AMMO_CATALOG[ammoType];
    const entries = getAllInventoryEntries(c).filter(({ item }) => {
        if (!item || item.type === 'weapon' || item.type === 'armor' || item.type === 'shield') return false;
        const k = normalizeKey(`${item.name || ''} ${item.id || ''}`);
        return cfg.match.some(m => k.includes(m));
    });

    const totalQty = entries.reduce((sum, e) => sum + Math.max(0, parseInt(e.item.qty, 10) || 0), 0);
    return {
        needsAmmo: true,
        ammoType,
        ammoLabel: cfg.label,
        totalQty,
        repeating,
        entries
    };
}

export function consumeWeaponAmmo(c, weapon, amount = 1) {
    const info = getWeaponAmmoInfo(c, weapon);
    if (!info.needsAmmo || info.repeating) return { ok: true, skipped: true, remaining: info.totalQty };
    if (info.totalQty < amount) return { ok: false, empty: true, ammoLabel: info.ammoLabel, remaining: info.totalQty };

    let toSpend = amount;
    for (const entry of info.entries) {
        if (toSpend <= 0) break;
        const avail = Math.max(0, parseInt(entry.item.qty, 10) || 0);
        if (avail <= 0) continue;
        const take = Math.min(avail, toSpend);
        entry.item.qty = avail - take;
        toSpend -= take;
        if (entry.item.qty <= 0) {
            if (entry.container && Array.isArray(entry.container.contents)) {
                const subI = entry.container.contents.indexOf(entry.item);
                if (subI >= 0) entry.container.contents.splice(subI, 1);
            } else {
                const mainI = c.inventory.indexOf(entry.item);
                if (mainI >= 0) c.inventory.splice(mainI, 1);
            }
        }
    }

    if (!c.ammoSpentInCombat || typeof c.ammoSpentInCombat !== 'object') c.ammoSpentInCombat = {};
    c.ammoSpentInCombat[info.ammoType] = (parseInt(c.ammoSpentInCombat[info.ammoType], 10) || 0) + amount;

    return { ok: true, ammoType: info.ammoType, ammoLabel: info.ammoLabel, remaining: Math.max(0, info.totalQty - amount) };
}

export function getTotalSpentAmmo(c) {
    if (!c?.ammoSpentInCombat || typeof c.ammoSpentInCombat !== 'object') return 0;
    return Object.values(c.ammoSpentInCombat).reduce((s, n) => s + (parseInt(n, 10) || 0), 0);
}

export function recoverSpentAmmo(c, officialItems = []) {
    if (!c?.ammoSpentInCombat || typeof c.ammoSpentInCombat !== 'object') return [];
    const recovered = [];
    const itemMap = new Map((officialItems || []).map(i => [i.id, i]));

    Object.entries(c.ammoSpentInCombat).forEach(([ammoType, spentVal]) => {
        const spent = parseInt(spentVal, 10) || 0;
        const gain = Math.floor(spent / 2);
        const cfg = AMMO_CATALOG[ammoType];
        if (!cfg || gain <= 0) return;

        const existing = getAllInventoryEntries(c).find(({ item }) => {
            if (!item || item.type === 'weapon') return false;
            const k = normalizeKey(`${item.name || ''} ${item.id || ''}`);
            return cfg.match.some(m => k.includes(m));
        });

        if (existing) {
            existing.item.qty = (parseInt(existing.item.qty, 10) || 0) + gain;
        } else {
            const base = itemMap.get(cfg.defaultId);
            const newItem = base
                ? { ...structuredClone(base), instanceId: 'ammo_' + Date.now() + '_' + ammoType, qty: gain, equipped: false, attuned: false }
                : { id: cfg.defaultId, instanceId: 'ammo_' + Date.now() + '_' + ammoType, name: cfg.label, type: 'gear', source: 'PHB', qty: gain, summary: 'Munição recuperada', weight: 0.05 };
            c.inventory.push(newItem);
        }
        recovered.push({ ammoType, label: cfg.label, gain, spent });
    });

    c.ammoSpentInCombat = {};
    return recovered;
}

// ==========================================
// MULTICLASSE: ESTADO E CONSULTAS
// ==========================================

export function ensureClassesState(c) {
    if (!c) return [];
    if (!Array.isArray(c.classes) || c.classes.length === 0) {
        const clsName = c.charClass || 'Guerreiro';
        const lvl = Math.max(1, Math.min(20, parseInt(c.level, 10) || 1));
        c.classes = [{
            classId: resolveClassIdFromName(clsName),
            name: clsName,
            level: lvl,
            subclassId: c.subclassId || '',
            subclass: c.subclass || '',
            hitDie: getHitDieSize(clsName)
        }];
    } else {
        c.classes.forEach(entry => {
            entry.name = entry.name || 'Guerreiro';
            entry.classId = entry.classId || resolveClassIdFromName(entry.name);
            entry.level = Math.max(1, Math.min(20, parseInt(entry.level, 10) || 1));
            entry.hitDie = parseInt(entry.hitDie, 10) || getHitDieSize(entry.name);
            entry.subclassId = entry.subclassId || '';
            entry.subclass = entry.subclass || '';
        });
    }

    const total = Math.max(1, Math.min(20, c.classes.reduce((acc, e) => acc + e.level, 0)));
    c.level = total;
    c.charClass = c.classes[0].name;
    c.subclass = c.classes[0].subclass || '';
    c.subclassId = c.classes[0].subclassId || '';
    return c.classes;
}

export function getTotalLevel(c) {
    if (!c) return 1;
    if (Array.isArray(c.classes) && c.classes.length > 0) {
        return Math.max(1, Math.min(20, c.classes.reduce((acc, e) => acc + (parseInt(e.level, 10) || 1), 0)));
    }
    return Math.max(1, Math.min(20, parseInt(c.level, 10) || 1));
}

function hasWordToken(text, kw) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`).test(text);
}

export function getClassLevel(c, keys = []) {
    if (!c) return 0;
    const list = Array.isArray(c.classes) && c.classes.length > 0
        ? c.classes
        : [{ classId: resolveClassIdFromName(c.charClass), name: c.charClass || '', level: parseInt(c.level, 10) || 1 }];
    const normKeys = keys.map(normalizeKey);
    return list.reduce((sum, e) => {
        const hay = `${normalizeKey(e.name)} ${normalizeKey(e.classId)}`;
        return normKeys.some(k => hasWordToken(hay, k)) ? sum + (parseInt(e.level, 10) || 0) : sum;
    }, 0);
}

export function formatClassesSummary(c) {
    const list = ensureClassesState(c);
    if (list.length === 1) {
        const e = list[0];
        return e.subclass ? `${e.name} (${e.subclass}) ${e.level}` : `${e.name} ${e.level}`;
    }
    return list.map(e => `${e.name}${e.subclass ? ` (${e.subclass})` : ''} ${e.level}`).join(' / ');
}

export function checkMulticlassEligibility(c, targetClassId) {
    const list = ensureClassesState(c);
    if (list.some(e => e.classId === targetClassId)) {
        return { ok: true, missing: [] };
    }
    const scores = c?.scores || {};
    const checkRule = (clsId, labelPrefix) => {
        const rule = MULTICLASS_PREREQS[clsId];
        if (!rule) return [];
        const issues = [];
        if (rule.all) {
            rule.all.forEach(req => {
                if ((parseInt(scores[req.ab], 10) || 10) < req.min) {
                    issues.push(`${labelPrefix}${STAT_SHORT_PT[req.ab]} ${req.min}+`);
                }
            });
        }
        if (rule.any) {
            const passed = rule.any.some(req => (parseInt(scores[req.ab], 10) || 10) >= req.min);
            if (!passed) {
                issues.push(`${labelPrefix}${rule.any.map(r => `${STAT_SHORT_PT[r.ab]} ${r.min}+`).join(' ou ')}`);
            }
        }
        return issues;
    };

    const missing = [];
    list.forEach(e => {
        missing.push(...checkRule(e.classId, `${e.name}: `));
    });
    missing.push(...checkRule(targetClassId, 'Nova classe: '));

    return { ok: missing.length === 0, missing };
}

function hasResourceMatch(c, { featId = null, prop = null, names = [] } = {}) {
    return (c?.resources || []).some(r => {
        if (!r) return false;
        if (featId && (r.featId === featId || r.id === featId)) return true;
        if (prop && (r[prop] === true || r.bonuses?.[prop] === true)) return true;
        if (names.length > 0) {
            const n = normalizeKey(r.name || '');
            if (names.some(k => n.includes(normalizeKey(k)))) return true;
        }
        return false;
    });
}

function isClassMatch(c, keys = []) {
    return getClassLevel(c, keys) > 0;
}

function isSubclassMatch(c, keys = []) {
    const normKeys = keys.map(normalizeKey);
    const list = Array.isArray(c?.classes) && c.classes.length > 0
        ? c.classes
        : [{ subclass: c?.subclass || '', subclassId: c?.subclassId || '' }];
    return list.some(e => {
        const sub = `${normalizeKey(e.subclass)} ${normalizeKey(e.subclassId)}`;
        return normKeys.some(k => sub.includes(k));
    });
}

export function getOwnedFightingStyles(char) {
    return Array.from(new Set(
        (char?.resources || []).map(r => r?.fightingStyleId).filter(Boolean)
    ));
}

export function hasFightingStyle(char, styleId) {
    return getOwnedFightingStyles(char).includes(styleId);
}

export function getFightingStyleGrant(charClass = '', level = 1, subclass = '') {
    const cls = normalizeKey(charClass);
    const sub = normalizeKey(subclass);
    const lvl = parseInt(level, 10) || 1;

    let listKey = null;
    let label = 'Estilo de Luta';

    if ((cls.includes('guerreiro') || cls.includes('fighter')) && lvl === 1) {
        listKey = 'fighter';
        label = 'Estilo de Luta (Guerreiro)';
    } else if ((cls.includes('guerreiro') || cls.includes('fighter')) && (sub.includes('campeao') || sub.includes('champion')) && lvl === 10) {
        listKey = 'fighter';
        label = 'Estilo de Luta Adicional (Campeão)';
    } else if ((cls.includes('paladino') || cls.includes('paladin')) && lvl === 2) {
        listKey = 'paladin';
        label = 'Estilo de Luta (Paladino)';
    } else if ((cls.includes('patrulheiro') || cls.includes('ranger')) && lvl === 2) {
        listKey = 'ranger';
        label = 'Estilo de Luta (Patrulheiro)';
    } else if ((cls.includes('bardo') || cls.includes('bard')) && (sub.includes('espadas') || sub.includes('swords')) && lvl === 3) {
        listKey = 'bard_swords';
        label = 'Estilo de Luta (Colégio das Espadas)';
    }

    if (!listKey) return null;
    const options = FIGHTING_STYLES.filter(fs => fs.classes.includes(listKey));
    return { listKey, label, options };
}

function isGenericFightingStyleFeature(feat) {
    const n = normalizeKey(feat?.name || '');
    return n === 'estilo de luta'
        || n === 'estilo de luta (paladino)'
        || n === 'estilo de luta (patrulheiro)'
        || n === 'estilo de luta adicional';
}

export function applyFightingStyleToCharacter(c, styleId, sourceLabel = '') {
    if (!c || !styleId) return null;
    const style = FIGHTING_STYLES.find(f => f.id === styleId);
    if (!style) return null;
    if (hasFightingStyle(c, style.id)) return style;
    if (!Array.isArray(c.resources)) c.resources = [];

    c.resources.push({
        id: 'res_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        fightingStyleId: style.id,
        name: `Estilo de Luta: ${style.name}`,
        category: 'class',
        source: sourceLabel || style.source || 'PHB',
        actionType: style.actionType || 'passive',
        max: style.max || 0,
        current: style.max || 0,
        recovery: style.recovery || 'long',
        roll: style.roll || '',
        detail: style.name,
        desc: style.desc
    });

    if (style.id === 'blind_fighting') {
        if (!c.texts) c.texts = {};
        const curSenses = String(c.texts['senses-extra'] || '').trim();
        if (!curSenses.toLowerCase().includes('cegas') && !curSenses.toLowerCase().includes('blindsight')) {
            c.texts['senses-extra'] = curSenses
                ? `${curSenses}\nPercepção às Cegas 10 ft.`
                : 'Percepção às Cegas 10 ft.';
        }
    }
    return style;
}

export function ensureConditionsState(c) {
    if (!c) return { conditions: [], exhaustion: 0 };
    if (!Array.isArray(c.conditions)) c.conditions = [];
    const validIds = new Set(CONDITIONS_5E.map(item => item.id));
    c.conditions = Array.from(new Set(c.conditions.filter(id => validIds.has(id))));
    c.exhaustion = Math.max(0, Math.min(6, parseInt(c.exhaustion, 10) || 0));
    return { conditions: c.conditions, exhaustion: c.exhaustion };
}

export function getEffectiveMaxHp(c) {
    const rawMax = Math.max(1, parseInt(c?.hpMax, 10) || 1);
    const exh = Math.max(0, parseInt(c?.exhaustion, 10) || 0);
    return exh >= 4 ? Math.max(1, Math.floor(rawMax / 2)) : rawMax;
}

export function ensureActiveEffects(c) {
    if (!c) return [];
    if (!Array.isArray(c.activeEffects)) c.activeEffects = [];
    c.activeEffects = c.activeEffects.filter(e => e && e.id);
    return c.activeEffects;
}

export function hasActiveEffect(c, id) {
    return ensureActiveEffects(c).some(e => e.id === id);
}

export function setActiveEffect(c, effect) {
    if (!c || !effect?.id) return;
    const list = ensureActiveEffects(c);
    const idx = list.findIndex(e => e.id === effect.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...effect };
    else list.push({ ...effect });
}

export function removeActiveEffect(c, id) {
    if (!c) return;
    c.activeEffects = ensureActiveEffects(c).filter(e => e.id !== id);
}

export function getRageDamageBonus(level = 1) {
    const lvl = Math.max(1, parseInt(level, 10) || 1);
    if (lvl >= 16) return 4;
    if (lvl >= 9) return 3;
    return 2;
}

export function getAttunementLimit(c) {
    const artLvl = getClassLevel(c, ['artifice', 'artificer']);
    if (artLvl >= 18) return 6;
    if (artLvl >= 14) return 5;
    if (artLvl >= 10) return 4;
    return 3;
}

const ATTUNEMENT_CLASS_TOKENS = [
    { id: 'artificer', keys: ['artifice', 'artificer'] },
    { id: 'barbarian', keys: ['barbaro', 'barbarian'] },
    { id: 'bard',      keys: ['bardo', 'bard'] },
    { id: 'warlock',   keys: ['bruxo', 'warlock'] },
    { id: 'cleric',    keys: ['clerigo', 'cleric'] },
    { id: 'druid',     keys: ['druida', 'druid'] },
    { id: 'sorcerer',  keys: ['feiticeiro', 'sorcerer'] },
    { id: 'fighter',   keys: ['guerreiro', 'fighter'] },
    { id: 'rogue',     keys: ['ladino', 'rogue'] },
    { id: 'wizard',    keys: ['mago', 'wizard'] },
    { id: 'monk',      keys: ['monge', 'monk'] },
    { id: 'paladin',   keys: ['paladino', 'paladin'] },
    { id: 'ranger',    keys: ['patrulheiro', 'ranger'] }
];

const ATTUNEMENT_RACE_TOKENS = [
    { id: 'half_elf',   keys: ['meio-elfo', 'meio elfo', 'half-elf', 'half elf'] },
    { id: 'half_orc',   keys: ['meio-orc', 'meio orc', 'half-orc', 'half orc'] },
    { id: 'drow',       keys: ['drow', 'elfo negro'] },
    { id: 'elf',        keys: ['elfo', 'elf'] },
    { id: 'dwarf',      keys: ['anao', 'dwarf'] },
    { id: 'halfling',   keys: ['halfling'] },
    { id: 'dragonborn', keys: ['draconato', 'dragonborn'] },
    { id: 'gnome',      keys: ['gnomo', 'gnome'] },
    { id: 'human',      keys: ['humano', 'human'] },
    { id: 'tiefling',   keys: ['tiefling'] }
];

export function extractAttunementRequirement(item) {
    if (!item || typeof item !== 'object') return '';
    if (typeof item.attunementReq === 'string' && item.attunementReq.trim()) {
        return item.attunementReq.trim();
    }
    if (typeof item.attunement === 'string') {
        const cleanAtt = item.attunement.trim();
        if (cleanAtt && !['true', 'false', 'sim', 's'].includes(cleanAtt.toLowerCase())) {
            return cleanAtt;
        }
    }
    const sources = [item.summary, item.desc].filter(Boolean).join(' • ');
    if (!sources) return '';

    const patterns = [
        /(?:sintonia|sint\.?)\s*(?:exigida\s+)?(?:por|de|apenas\s+por|:)\s*([^•;\n\)]+)/i,
        /(?:sintonia|sint\.?)\s*\(([^)]+)\)/i,
        /\((?:sintonia|sint\.?)\s*(?:por|de|:)\s*([^)]+)\)/i
    ];
    for (const rx of patterns) {
        const m = sources.match(rx);
        if (m && m[1]) {
            const cleaned = m[1].trim().replace(/[.,;]+$/, '').trim();
            if (cleaned && !['s', 'sint', 'sintonia', 'sim'].includes(cleaned.toLowerCase())) {
                return cleaned;
            }
        }
    }
    return '';
}

function characterMatchesRaceToken(c, raceTokenId) {
    const r = normalizeKey(c?.race || '');
    if (!r) return false;
    if (raceTokenId === 'half_elf') return r.includes('meio-elfo') || r.includes('meio elfo') || r.includes('half-elf') || r.includes('half elf');
    if (raceTokenId === 'half_orc') return r.includes('meio-orc') || r.includes('meio orc') || r.includes('half-orc') || r.includes('half orc');
    if (raceTokenId === 'drow') return r.includes('drow') || r.includes('elfo negro');
    if (raceTokenId === 'elf') {
        if (r.includes('meio-elfo') || r.includes('meio elfo') || r.includes('half-elf') || r.includes('half elf')) return false;
        return r.includes('elfo') || hasWordToken(r, 'elf') || r.includes('drow');
    }
    const def = ATTUNEMENT_RACE_TOKENS.find(t => t.id === raceTokenId);
    return Boolean(def && def.keys.some(k => r.includes(k)));
}

export function checkAttunementEligibility(c, item) {
    const reqText = extractAttunementRequirement(item);
    if (!reqText) {
        return { eligible: true, hasReq: false, reqText: '', isNarrativeOnly: false, bypassedByArtificer: false, reason: '' };
    }

    // Artífice Nível 14 (Sábio dos Itens Mágicos): ignora requisitos de classe, raça, magia e nível
    if (getClassLevel(c, ['artifice', 'artificer']) >= 14) {
        return {
            eligible: true,
            hasReq: true,
            reqText,
            isNarrativeOnly: false,
            bypassedByArtificer: true,
            reason: 'Artífice Nvl 14 (Sábio dos Itens Mágicos) ignora requisitos.'
        };
    }

    const normReq = normalizeKey(reqText);

    const requiredClasses = [];
    ATTUNEMENT_CLASS_TOKENS.forEach(cls => {
        if (cls.keys.some(k => hasWordToken(normReq, k))) {
            requiredClasses.push(cls.id);
        }
    });

    const requiresSpellcaster = /(conjurador|spellcaster|capaz de conjurar|lancar.*magia|conjuracao)/i.test(normReq);

    // Detecta raças (evitando que "meio-elfo" dispare também "elfo" por acidente)
    let raceScanText = normReq;
    const requiredRaces = [];
    ATTUNEMENT_RACE_TOKENS.forEach(rt => {
        const matchedKey = rt.keys.find(k => raceScanText.includes(k));
        if (matchedKey) {
            requiredRaces.push(rt.id);
            raceScanText = raceScanText.replaceAll(matchedKey, ' ');
        }
    });

    const hasMechanicalReq = requiredClasses.length > 0 || requiresSpellcaster || requiredRaces.length > 0;
    if (!hasMechanicalReq) {
        return {
            eligible: true,
            hasReq: true,
            reqText,
            isNarrativeOnly: true,
            bypassedByArtificer: false,
            reason: `Requisito narrativo: ${reqText}`
        };
    }

    const isSpellcaster = (() => {
        const prof = getSpellcastingProfile(c?.charClass, getTotalLevel(c), c?.subclass || c?.subclassId, c);
        if (prof.casterType !== 'none' || prof.isPactMagic) return true;
        return Array.isArray(c?.spellcasting?.spells) && c.spellcasting.spells.length > 0;
    })();

    const classMatch = requiredClasses.some(clsId => getClassLevel(c, [clsId]) > 0);
    const casterMatch = requiresSpellcaster && isSpellcaster;
    const raceMatch = requiredRaces.some(rId => characterMatchesRaceToken(c, rId));

    const needsBothRaceAndClass = requiredClasses.length > 0 && requiredRaces.length > 0 && /\be\b/.test(normReq) && !/\bou\b/.test(normReq);
    const eligible = needsBothRaceAndClass
        ? (classMatch && raceMatch)
        : (classMatch || casterMatch || raceMatch);

    return {
        eligible,
        hasReq: true,
        reqText,
        isNarrativeOnly: false,
        bypassedByArtificer: false,
        reason: eligible ? '' : `Requer: ${reqText}`
    };
}

export function getCritThreshold(c, { isSpell = false, spellId = '' } = {}) {
    if (spellId === 'sp_blade_of_disaster') return 18;
    let threshold = 20;
    if (!isSpell) {
        const fighterLvl = getClassLevel(c, ['guerreiro', 'fighter']);
        if (fighterLvl >= 15 && isSubclassMatch(c, ['campeao', 'champion'])) {
            threshold = Math.min(threshold, 18);
        } else if (fighterLvl >= 3 && isSubclassMatch(c, ['campeao', 'champion'])) {
            threshold = Math.min(threshold, 19);
        }
    }
    if (hasActiveEffect(c, 'hexblades_curse')) {
        threshold = Math.min(threshold, 19);
    }
    return threshold;
}

export function getExtraCritDiceCount(c, { isMelee = false } = {}) {
    if (!isMelee) return 0;
    let extra = 0;
    const barbLvl = getClassLevel(c, ['barbaro', 'barbarian']);
    if (barbLvl >= 17) extra += 3;
    else if (barbLvl >= 13) extra += 2;
    else if (barbLvl >= 9) extra += 1;

    const raceKey = normalizeKey(c?.race || '');
    if (raceKey.includes('meio-orc') || raceKey.includes('half-orc') || raceKey.includes('half orc')) {
        extra += 1;
    }
    return extra;
}

export function buildCritDamageFormula(formula, extraDiceCount = 0) {
    const str = String(formula || '');
    let firstSides = null;
    const doubled = str.replace(/(\d*)d(\d+)/gi, (_, count, sides) => {
        if (!firstSides) firstSides = sides;
        const n = count ? parseInt(count, 10) : 1;
        return `${n * 2}d${sides}`;
    });
    if (extraDiceCount > 0 && firstSides) {
        return `${doubled}+${extraDiceCount}d${firstSides}`;
    }
    return doubled;
}

export function getConcentrationSaveInfo(c, rawDamage = 0) {
    const dc = Math.max(10, Math.floor((parseInt(rawDamage, 10) || 0) / 2));
    const prof = calcProfBonus(getTotalLevel(c));
    let mod = calculateSaveTotal(c, 'con', prof);
    const reasons = [];

    if (hasActiveEffect(c, 'bladesong')) {
        const intBonus = Math.max(1, calcMod(c?.scores?.int));
        mod += intBonus;
        reasons.push(`Canção da Lâmina (+${intBonus})`);
    }

    const hasWarCaster = hasResourceMatch(c, { featId: 'feat_war_caster', names: ['conjurador de guerra', 'war caster'] });
    const hasEldritchMind = hasResourceMatch(c, { names: ['mente mistica', 'eldritch mind'] });
    const saveCond = getSaveConditionState(c, 'con');

    let mode = saveCond.state === 'dis' ? 'dis' : 'normal';
    if (hasWarCaster || hasEldritchMind) {
        const advTag = hasWarCaster ? 'Conjurador de Guerra' : 'Mente Mística';
        reasons.push(`Vantagem (${advTag})`);
        mode = mode === 'dis' ? 'normal' : 'adv';
    }

    return { dc, mod, mode, reasons };
}

export function getAttackConditionAdvDis(char, { isMeleeStr = false, isHeavy = false } = {}) {
    const { conditions, exhaustion } = ensureConditionsState(char);
    const advReasons = [];
    const disReasons = [];

    if (conditions.includes('invisible')) advReasons.push('Invisível');
    if (isMeleeStr && hasActiveEffect(char, 'reckless')) advReasons.push('Ataque Descuidado');
    if (conditions.includes('blinded')) disReasons.push('Cego');
    if (conditions.includes('frightened')) disReasons.push('Amedrontado');
    if (conditions.includes('poisoned')) disReasons.push('Envenenado');
    if (conditions.includes('prone')) disReasons.push('Caído');
    if (conditions.includes('restrained')) disReasons.push('Impedido');
    if (exhaustion >= 3) disReasons.push(`Exaustão ${exhaustion}`);
    if (isHeavy && isSmallCharacter(char)) disReasons.push('Arma Pesada (Tamanho Pequeno)');

    const carry = calculateCarryingCapacity(char);
    if (carry.enabled && carry.hasHeavyDisadv) {
        disReasons.push('Muito Sobrecarregado');
    }

    if (advReasons.length && disReasons.length) {
        return { state: 'normal', tooltip: `Anulado: Vantagem (${advReasons.join(', ')}) vs Desvantagem (${disReasons.join(', ')})` };
    }
    if (advReasons.length) return { state: 'adv', tooltip: `Vantagem em ataques: ${advReasons.join(', ')}` };
    if (disReasons.length) return { state: 'dis', tooltip: `Desvantagem em ataques: ${disReasons.join(', ')}` };
    return { state: 'normal', tooltip: '' };
}

export function getSaveConditionState(char, abId) {
    const { conditions, exhaustion } = ensureConditionsState(char);
    const autoFailConds = ['paralyzed', 'petrified', 'stunned', 'unconscious'];

    if ((abId === 'str' || abId === 'dex') && autoFailConds.some(id => conditions.includes(id))) {
        const names = CONDITIONS_5E.filter(c => autoFailConds.includes(c.id) && conditions.includes(c.id)).map(c => c.name);
        return { state: 'autofail', tooltip: `Falha automática em TR de ${STAT_SHORT_PT[abId]} (${names.join(', ')})` };
    }

    const advReasons = [];
    const disReasons = [];
    const armor = (char?.inventory || []).find(i => i.type === 'armor' && i.equipped);
    const rageActive = hasActiveEffect(char, 'rage') && (!armor || armor.armorType !== 'heavy');

    if (abId === 'str' && rageActive) advReasons.push('Fúria');
    if (abId === 'dex' && conditions.includes('restrained')) disReasons.push('Impedido');
    if (exhaustion >= 3) disReasons.push(`Exaustão ${exhaustion}`);

    if (abId === 'str' || abId === 'dex' || abId === 'con') {
        const carry = calculateCarryingCapacity(char);
        if (carry.enabled && carry.hasHeavyDisadv) {
            disReasons.push('Muito Sobrecarregado');
        }
    }

    if (advReasons.length && disReasons.length) {
        return { state: 'normal', tooltip: `Anulado: Vantagem (${advReasons.join(', ')}) vs Desvantagem (${disReasons.join(', ')})` };
    }
    if (advReasons.length) return { state: 'adv', tooltip: `Vantagem em TR (${advReasons.join(', ')})` };
    if (disReasons.length) return { state: 'dis', tooltip: `Desvantagem em TR (${disReasons.join(', ')})` };
    return { state: 'normal', tooltip: '' };
}

export function hasArmorProficiency(char, item) {
    if (!item) return true;
    if (item.autoProficient) return true;
    if (
        String(item.id || '').startsWith('tce_barrier_tattoo') ||
        String(item.name || '').toLowerCase().includes('tatuagem de barreira') ||
        String(item.name || '').toLowerCase().includes('barrier tattoo')
    ) return true;
    if (item.proficient === false || item.proficiency === false) return false;

    const profArmorList = Array.isArray(char?.proficiencies?.armor)
        ? char.proficiencies.armor.map(v => String(v).toLowerCase())
        : [];
    const itemName = (item.name || '').toLowerCase().trim();

    if (profArmorList.includes('all') || profArmorList.includes('todas')) return true;
    if (item.type === 'shield') {
        if (profArmorList.includes('shield')) return true;
    } else {
        const aType = (item.armorType || '').toLowerCase();
        if (aType && profArmorList.includes(aType)) return true;
    }
    if (itemName && profArmorList.includes(itemName)) return true;

    const armorText = (char?.texts?.['prof-armor'] || '').toLowerCase().trim();
    if (!armorText) return false;
    if (armorText.includes('todas')) return true;
    if (item.type === 'shield') return armorText.includes('escudo') || armorText.includes('shield');

    const aType = (item.armorType || '').toLowerCase();
    if (aType === 'light' && armorText.includes('leve')) return true;
    if (aType === 'medium' && (armorText.includes('média') || armorText.includes('media'))) return true;
    if (aType === 'heavy' && armorText.includes('pesada')) return true;
    return Boolean(itemName && armorText.includes(itemName));
}

export function hasWeaponProficiency(char, item) {
    if (!item) return false;
    if (item.proficient === false || item.proficiency === false) return false;

    const profWeaponList = Array.isArray(char?.proficiencies?.weapons)
        ? char.proficiencies.weapons.map(v => String(v).toLowerCase())
        : [];
    const itemName = (item.name || '').toLowerCase().trim();
    const category = (item.weaponCategory || '').toLowerCase();

    if (profWeaponList.includes('all') || profWeaponList.includes('todas')) return true;
    if (category && profWeaponList.includes(category)) return true;
    if (itemName && profWeaponList.includes(itemName)) return true;

    const weaponText = (char?.texts?.['prof-weapons'] || '').toLowerCase().trim();
    if (!weaponText) return false;
    if (weaponText.includes('todas')) return true;
    if (category === 'simple' && (weaponText.includes('simples') || weaponText.includes('simple'))) return true;
    if (category === 'martial' && (weaponText.includes('marciais') || weaponText.includes('martial'))) return true;
    return Boolean(itemName && weaponText.includes(itemName));
}

export function calculateAC(char) {
    const inv = char.inventory || [];
    const dexMod = calcMod(char.scores?.dex);
    const armor = inv.find(i => i.type === 'armor' && i.equipped);
    const shield = inv.find(i => i.type === 'shield' && i.equipped);
    const hasMedArmorMaster = hasResourceMatch(char, {
        featId: 'feat_medium_armor_master',
        prop: 'mediumArmorMaster',
        names: ['mestre em armadura media', 'medium armor master']
    });

    let ac = 10 + dexMod;
    let breakdown = `Sem armadura (10) + DES (${fmtMod(dexMod)})`;

    if (armor) {
        const base = parseInt(armor.baseAC, 10) || 10;
        const magic = parseInt(armor.magicBonus, 10) || 0;

        if (armor.armorType === 'light') {
            ac = base + dexMod + magic;
            breakdown = `${armor.name} (${base}) + DES (${fmtMod(dexMod)})`;
        } else if (armor.armorType === 'medium') {
            const dexCap = hasMedArmorMaster ? 3 : (armor.maxDex ?? 2);
            const cappedDex = Math.min(dexMod, dexCap);
            ac = base + cappedDex + magic;
            breakdown = `${armor.name} (${base}) + DES máx ${dexCap} (${fmtMod(cappedDex)})`;
        } else {
            ac = base + magic;
            breakdown = `${armor.name} (${base})`;
        }

        if (magic !== 0) breakdown += ` + Mágico (${fmtMod(magic)})`;

        if (armor.armorType === 'heavy' && getClassLevel(char, ['clerigo', 'cleric']) >= 6 && isSubclassMatch(char, ['forja', 'forge'])) {
            ac += 1;
            breakdown += ' + Alma da Forja (+1)';
        }

        if (hasFightingStyle(char, 'defense')) {
            ac += 1;
            breakdown += ' + Estilo Defesa (+1)';
        }
    } else {
        const isBarbarian = isClassMatch(char, ['barbaro', 'barbarian']);
        const isMonk = isClassMatch(char, ['monge', 'monk']);
        const isDraconicSorc = isClassMatch(char, ['feiticeiro', 'sorcerer']) && isSubclassMatch(char, ['draconica', 'draconic']);
        const hasDragonHide = hasResourceMatch(char, { featId: 'feat_dragon_hide', names: ['pele de dragao', 'dragon hide'] });
        const hasMageArmor = hasActiveEffect(char, 'mage_armor');

        if (isDraconicSorc || hasDragonHide || hasMageArmor) {
            const dracAc = 13 + dexMod;
            if (dracAc > ac) {
                ac = dracAc;
                const label = hasMageArmor ? 'Armadura Arcana' : (isDraconicSorc ? 'Resiliência Dracônica' : 'Pele de Dragão');
                breakdown = `${label} (13) + DES (${fmtMod(dexMod)})`;
            }
        }

        if (isBarbarian) {
            const conMod = calcMod(char.scores?.con);
            const barbAc = 10 + dexMod + conMod;
            if (barbAc >= ac) {
                ac = barbAc;
                breakdown = `Defesa sem Armadura (10) + DES (${fmtMod(dexMod)}) + CON (${fmtMod(conMod)})`;
            }
        }

        if (isMonk && !shield) {
            const wisMod = calcMod(char.scores?.wis);
            const monkAc = 10 + dexMod + wisMod;
            if (monkAc >= ac && (!isBarbarian || monkAc > ac)) {
                ac = monkAc;
                breakdown = `Defesa sem Armadura (10) + DES (${fmtMod(dexMod)}) + SAB (${fmtMod(wisMod)})`;
            }
        }
    }

    if (shield) {
        const shieldTotal = (parseInt(shield.acBonus, 10) || 2) + (parseInt(shield.magicBonus, 10) || 0);
        ac += shieldTotal;
        breakdown += ` + ${shield.name} (${fmtMod(shieldTotal)})`;
    }

    const equippedMelee = inv.filter(i => i.type === 'weapon' && i.equipped && !(i.properties || []).includes('ranged') && !(i.properties || []).includes('two-handed'));
    const hasDualWielder = hasResourceMatch(char, { featId: 'feat_dual_wielder', names: ['combatente com duas armas', 'dual wielder'] });
    if (hasDualWielder && !shield && equippedMelee.length >= 2) {
        ac += 1;
        breakdown += ' + Combatente Duas Armas (+1)';
    }

    if (hasActiveEffect(char, 'bladesong') && !shield && (!armor || armor.armorType === 'light')) {
        const intBonus = Math.max(1, calcMod(char.scores?.int));
        ac += intBonus;
        breakdown += ` + Canção da Lâmina (+${intBonus})`;
    }

    const extraBonus = parseInt(char.acBonus, 10) || 0;
    if (extraBonus !== 0) {
        ac += extraBonus;
        breakdown += ` + Bônus extra (${fmtMod(extraBonus)})`;
    }

    const conc = char.spellcasting?.concentration;
    if (conc && conc.spellName && conc.acBonusSelf && parseInt(conc.acBonus, 10)) {
        const concAc = parseInt(conc.acBonus, 10);
        ac += concAc;
        breakdown += ` + ${conc.spellName} (${fmtMod(concAc)})`;
    }

    if (hasActiveEffect(char, 'shield_spell')) {
        ac += 5;
        breakdown += ' + Escudo Arcano (+5)';
    }

    if (conc && conc.spellId === 'sp_barkskin' && conc.acBonusSelf && ac < 16) {
        ac = 16;
        breakdown += ' → Pele de Árvore (mín. 16)';
    }

    const unproficientGear = [];
    if (armor && !hasArmorProficiency(char, armor)) unproficientGear.push(armor.name);
    if (shield && !hasArmorProficiency(char, shield)) unproficientGear.push(shield.name);

    if (unproficientGear.length > 0) {
        breakdown += ` • SEM PROFICIÊNCIA (${unproficientGear.join(', ')}): Desv. FOR/DES e não conjura magias`;
    }

    return { total: ac, breakdown, unproficientGear };
}

export function calculateSpeed(char) {
    const base = parseInt(char?.speed, 10) || 30;
    const inv = char?.inventory || [];
    const armor = inv.find(i => i.type === 'armor' && i.equipped);
    const shield = inv.find(i => i.type === 'shield' && i.equipped);

    let bonus = 0;
    const parts = [`Base (${base} ft.)`];

    (char?.resources || []).forEach(r => {
        const spBonus = parseInt(r?.bonuses?.speed, 10) || 0;
        if (spBonus > 0) {
            bonus += spBonus;
            parts.push(`${r.name} (+${spBonus} ft.)`);
        } else if (!r?.bonuses) {
            const n = normalizeKey(r?.name || '');
            if (n === 'movel' || n === 'mobile') { bonus += 10; parts.push(`${r.name} (+10 ft.)`); }
            else if (n === 'agilidade compacta' || n === 'squat nimbleness') { bonus += 5; parts.push(`${r.name} (+5 ft.)`); }
        }
    });

    const barbLvl = getClassLevel(char, ['barbaro', 'barbarian']);
    if (barbLvl >= 5 && (!armor || armor.armorType !== 'heavy')) {
        bonus += 10;
        parts.push('Movimento Rápido (+10 ft.)');
    }

    const monkLvl = getClassLevel(char, ['monge', 'monk']);
    if (monkLvl >= 2 && !armor && !shield) {
        const monkBonus = monkLvl >= 18 ? 30 : monkLvl >= 14 ? 25 : monkLvl >= 10 ? 20 : monkLvl >= 6 ? 15 : 10;
        bonus += monkBonus;
        parts.push(`Movimento sem Armadura (+${monkBonus} ft.)`);
    }

    if (getClassLevel(char, ['paladino', 'paladin']) >= 7 && isSubclassMatch(char, ['gloria', 'glory'])) {
        bonus += 10;
        parts.push('Aura da Vivacidade (+10 ft.)');
    }

    if (getClassLevel(char, ['ladino', 'rogue']) >= 9 && isSubclassMatch(char, ['batedor', 'scout'])) {
        bonus += 10;
        parts.push('Mobilidade Superior (+10 ft.)');
    }

    if (hasActiveEffect(char, 'bladesong')) {
        bonus += 10;
        parts.push('Canção da Lâmina (+10 ft.)');
    }

    // Penalidade de Peso / Sobrecarga (somente se regra opcional de peso estiver ligada)
    const carry = calculateCarryingCapacity(char);

    // Penalidade de Força em Armadura Pesada (-10 ft., exceto Anão, Artífice Armeiro Nvl 3+ ou Sobrecarga Variante ativa — PHB pág. 176)
    const isDwarf = normalizeKey(char?.race || '').includes('anao') || normalizeKey(char?.race || '').includes('dwarf');
    const isArmorer = getClassLevel(char, ['artifice', 'artificer']) >= 3 && isSubclassMatch(char, ['armeiro', 'armorer']);
    const ignoreArmorStrReq = Boolean(carry.enabled && carry.variant);
    let strPenalty = 0;
    if (armor && armor.armorType === 'heavy' && armor.strReq && !isDwarf && !isArmorer && !ignoreArmorStrReq) {
        const curStr = parseInt(char?.scores?.str, 10) || 10;
        if (curStr < armor.strReq) {
            strPenalty = 10;
            bonus -= 10;
            parts.push(`FOR < ${armor.strReq} em ${armor.name} (-10 ft.)`);
        }
    }
    let weightModTxt = '';
    if (carry.enabled && carry.speedPenalty > 0) {
        bonus -= carry.speedPenalty;
        weightModTxt = `CARGA (−${carry.speedPenalty})`;
        parts.push(`Sobrecarga (−${carry.speedPenalty} ft.)`);
    }

    const { conditions, exhaustion } = ensureConditionsState(char);
    let total = Math.max(0, base + bonus);
    let conditionMod = strPenalty > 0 ? `FOR < ${armor.strReq} (-10)` : weightModTxt;

    const zeroSpeedConds = ['grappled', 'restrained', 'paralyzed', 'petrified', 'stunned', 'unconscious'];
    const activeZero = CONDITIONS_5E.filter(item => zeroSpeedConds.includes(item.id) && conditions.includes(item.id)).map(item => item.name);

    if (activeZero.length > 0 || exhaustion >= 5) {
        total = 0;
        const reasons = [...activeZero];
        if (exhaustion >= 5) reasons.push(`Exaustão ${exhaustion}`);
        conditionMod = `0 ft. (${reasons.join(', ')})`;
        parts.push(`Condição: ${conditionMod}`);
    } else if (carry.enabled && carry.status === 'over') {
        total = Math.min(total, 5);
        conditionMod = 'CARGA MÁX (5 ft.)';
        parts.push('Acima da carga máxima (máx. 5 ft.)');
    } else if (exhaustion >= 2) {
        total = Math.floor(total / 2);
        conditionMod = `½ (Exaustão ${exhaustion})`;
        parts.push(`Exaustão ${exhaustion} (½ desloc.)`);
    }

    return { total, base, bonus, conditionMod, breakdown: parts.join(' + ') };
}

export function calculateInitiative(char) {
    const prof = calcProfBonus(getTotalLevel(char));
    const dexMod = calcMod(char?.scores?.dex);
    let total = dexMod;
    const parts = [`DES (${fmtMod(dexMod)})`];

    if (getClassLevel(char, ['bardo', 'bard']) >= 2) {
        const halfProf = Math.floor(prof / 2);
        total += halfProf;
        parts.push(`Versatilidade (${fmtMod(halfProf)})`);
    }

    (char?.resources || []).forEach(r => {
        const initB = parseInt(r?.bonuses?.initiative, 10) || 0;
        if (initB !== 0) {
            total += initB;
            parts.push(`${r.name} (${fmtMod(initB)})`);
        } else if (!r?.bonuses) {
            const n = normalizeKey(r?.name || '');
            if (n === 'alerta' || n === 'alert') { total += 5; parts.push(`${r.name} (+5)`); }
        }
    });

    if (getClassLevel(char, ['patrulheiro', 'ranger']) >= 3 && isSubclassMatch(char, ['perseguidor obscuro', 'gloom_stalker', 'gloom stalker'])) {
        const wisMod = calcMod(char?.scores?.wis);
        total += wisMod;
        parts.push(`Emboscador Terrível (${fmtMod(wisMod)})`);
    }
    if (getClassLevel(char, ['ladino', 'rogue']) >= 3 && isSubclassMatch(char, ['espadachim', 'swashbuckler'])) {
        const chaMod = calcMod(char?.scores?.cha);
        total += chaMod;
        parts.push(`Audácia Elegante (${fmtMod(chaMod)})`);
    }
    if (getClassLevel(char, ['mago', 'wizard']) >= 2 && isSubclassMatch(char, ['magia de guerra', 'war_magic', 'war magic'])) {
        const intMod = calcMod(char?.scores?.int);
        total += intMod;
        parts.push(`Sagacidade Tática (${fmtMod(intMod)})`);
    }
    if (getClassLevel(char, ['paladino', 'paladin']) >= 7 && isSubclassMatch(char, ['observadores', 'watchers'])) {
        total += prof;
        parts.push(`Aura da Sentinela (${fmtMod(prof)})`);
    }

    return { total, breakdown: parts.join(' + ') };
}

export function calculateSaveTotal(char, abId, prof) {
    const isProf = !!char?.saveProfs?.[abId];
    let total = calcMod(char?.scores?.[abId]) + (isProf ? prof : 0);

    if (getClassLevel(char, ['paladino', 'paladin']) >= 6) {
        total += Math.max(1, calcMod(char?.scores?.cha));
    }
    return total;
}

export function calculateSkillTotal(char, skillId, skillStat, prof) {
    const profLevel = char?.skillProfs?.[skillId] || 0;
    let total = calcMod(char?.scores?.[skillStat]) + (prof * profLevel);

    if (profLevel === 0 && getClassLevel(char, ['bardo', 'bard']) >= 2) {
        total += Math.floor(prof / 2);
    }
    return total;
}

export function calculatePassives(char, prof) {
    let perBonus = 0, invBonus = 0, insBonus = 0;

    (char?.resources || []).forEach(r => {
        if (r?.bonuses?.passivePer) perBonus += parseInt(r.bonuses.passivePer, 10) || 0;
        if (r?.bonuses?.passiveInv) invBonus += parseInt(r.bonuses.passiveInv, 10) || 0;
        if (r?.bonuses?.passiveIns) insBonus += parseInt(r.bonuses.passiveIns, 10) || 0;
        if (!r?.bonuses) {
            const n = normalizeKey(r?.name || '');
            if (n === 'observador' || n === 'observant') { perBonus += 5; invBonus += 5; }
        }
    });

    return {
        per: 10 + calculateSkillTotal(char, 'perception', 'wis', prof) + perBonus,
        inv: 10 + calculateSkillTotal(char, 'investigation', 'int', prof) + invBonus,
        ins: 10 + calculateSkillTotal(char, 'insight', 'wis', prof) + insBonus
    };
}

export function getAutoAttacks(char) {
    const inv = char.inventory || [];
    const totalLvl = getTotalLevel(char);
    const prof = calcProfBonus(totalLvl);
    const strMod = calcMod(char.scores?.str);
    const dexMod = calcMod(char.scores?.dex);
    const paladinLvl = getClassLevel(char, ['paladino', 'paladin']);
    const monkLvl = getClassLevel(char, ['monge', 'monk']);
    const hasImprovedSmite = paladinLvl >= 11;

    const equippedArmor = inv.find(i => i.type === 'armor' && i.equipped);
    const isRaging = hasActiveEffect(char, 'rage') && (!equippedArmor || equippedArmor.armorType !== 'heavy');
    const rageBonus = isRaging ? getRageDamageBonus(totalLvl) : 0;

    const hasArchery = hasFightingStyle(char, 'archery');
    const hasDueling = hasFightingStyle(char, 'dueling');
    const hasTwoWeaponStyle = hasFightingStyle(char, 'two_weapon');
    const hasThrownStyle = hasFightingStyle(char, 'thrown_weapon');
    const hasDualWielder = hasResourceMatch(char, { featId: 'feat_dual_wielder', names: ['combatente com duas armas', 'dual wielder'] });
    const hasTavernBrawler = hasResourceMatch(char, { featId: 'feat_tavern_brawler', names: ['brigao de taverna', 'tavern brawler'] });
    const hasUnarmedStyle = hasFightingStyle(char, 'unarmed_fighting');
    const hasShield = inv.some(i => i.type === 'shield' && i.equipped);
    const isHexbladeCurse = hasActiveEffect(char, 'hexblades_curse');
    const critThreshold = getCritThreshold(char, { isSpell: false });
    const extraCritDice = getExtraCritDiceCount(char, { isMelee: true });
    const hexCurseDmg = isHexbladeCurse ? prof : 0;

    const equippedWeapons = inv.filter(item => item.type === 'weapon' && item.equipped);
    const meleeOneHandWeapons = equippedWeapons.filter(w => {
        const p = w.properties || [];
        return !p.includes('ranged') && !p.includes('two-handed');
    });
    const singleMeleeOneHand = meleeOneHandWeapons.length === 1;

    const results = [];

    equippedWeapons.forEach(item => {
        const props = item.properties || [];
        let attrMod = strMod;
        let attrLabel = 'FOR';

        if (props.includes('finesse')) {
            if (dexMod >= strMod) {
                attrMod = dexMod;
                attrLabel = 'DES';
            }
        } else if (props.includes('ranged')) {
            attrMod = dexMod;
            attrLabel = 'DES';
        }

        const isRanged = props.includes('ranged');
        const isMelee = !isRanged;
        const isVersatile = item.versatileDamage || props.includes('versatile');
        const isTwoHanded = props.includes('two-handed');
        const isHeavy = props.includes('heavy');
        const usingTwoHands = isTwoHanded || (isVersatile && item.useTwoHands);

        const magic = parseInt(item.magicBonus, 10) || 0;
        const isProf = hasWeaponProficiency(char, item);
        const archeryBonus = (hasArchery && isRanged) ? 2 : 0;
        const hitTotal = attrMod + (isProf ? prof : 0) + magic + archeryBonus;

        const duelingBonus = (hasDueling && isMelee && !usingTwoHands && singleMeleeOneHand) ? 2 : 0;
        const thrownBonus = (hasThrownStyle && props.includes('thrown')) ? 2 : 0;
        const isMeleeStr = isMelee && attrLabel === 'FOR';
        const rageDmg = (isMeleeStr && isRaging) ? rageBonus : 0;

        const dmgBonus = attrMod + magic + rageDmg + duelingBonus + thrownBonus + hexCurseDmg;

        const baseDmg = (isVersatile && item.useTwoHands)
            ? (item.versatileDamage || '1d10')
            : (item.damage ?? '1d4');

        const isNoDamage = String(baseDmg).trim() === '0' || String(baseDmg).trim() === '';
        let damageFormula = isNoDamage
            ? '—'
            : (dmgBonus === 0 ? String(baseDmg) : `${baseDmg}${fmtMod(dmgBonus)}`);

        const extraParts = [];
        if (!isNoDamage && item.extraDamage) {
            const extraClean = String(item.extraDamage).trim();
            damageFormula += extraClean.startsWith('+') || extraClean.startsWith('-')
                ? extraClean
                : `+${extraClean}`;
            extraParts.push(`${extraClean}${item.extraDamageType ? ` ${item.extraDamageType}` : ''}`);
        }
        if (!isNoDamage && isMelee && hasImprovedSmite) {
            damageFormula += '+1d8';
            extraParts.push('1d8 Radiante');
        }

        const styleParts = [];
        if (archeryBonus) styleParts.push('Arquearia +2 Atq');
        if (duelingBonus) styleParts.push('Duelismo +2 Dano');
        if (thrownBonus) styleParts.push('Arremesso +2');
        if (hexCurseDmg) styleParts.push(`Maldição +${hexCurseDmg}`);

        const extraMeta = extraParts.length > 0 ? ` + ${extraParts.join(' + ')}` : '';
        const modeMeta = isVersatile ? (item.useTwoHands ? ' • 2 Mãos' : ' • 1 Mão') : '';
        const rageMeta = rageDmg ? ` • Fúria +${rageDmg}` : '';
        const styleMeta = styleParts.length > 0 ? ` • ${styleParts.join(' • ')}` : '';

        results.push({
            name: magic > 0 ? `${item.name} +${magic}` : item.name,
            range: item.range || '5 ft.',
            hit: fmtMod(hitTotal),
            damage: damageFormula,
            hasDamageRoll: !isNoDamage,
            isMeleeStr,
            isMelee,
            isHeavy,
            weaponRef: item,
            critThreshold,
            extraCritDice: isMelee ? extraCritDice : 0,
            extraDamage: item.extraDamage || '',
            extraDamageType: item.extraDamageType || '',
            meta: `${attrLabel}${isProf ? ' • Prof' : ''}${modeMeta}${rageMeta}${styleMeta}${item.damageType ? ' • ' + item.damageType : ''}${extraMeta}`,
            source: item.source || 'PHB'
        });
    });

    const eligibleOffhand = equippedWeapons.filter(w => {
        const p = w.properties || [];
        if (p.includes('ranged') || p.includes('two-handed')) return false;
        return p.includes('light') || hasDualWielder;
    });

    if (eligibleOffhand.length >= 2) {
        const offWeapon = eligibleOffhand[1];
        const props = offWeapon.properties || [];
        let abMod = strMod;
        let abLabel = 'FOR';
        if (props.includes('finesse') && dexMod >= strMod) {
            abMod = dexMod;
            abLabel = 'DES';
        }
        const magic = parseInt(offWeapon.magicBonus, 10) || 0;
        const isProf = hasWeaponProficiency(char, offWeapon);
        const hitTotal = abMod + (isProf ? prof : 0) + magic;

        const isOffMeleeStr = abLabel === 'FOR';
        const rageDmg = (isOffMeleeStr && isRaging) ? rageBonus : 0;
        const abDmgContribution = hasTwoWeaponStyle ? abMod : Math.min(0, abMod);
        const offDmgBonus = abDmgContribution + magic + rageDmg + hexCurseDmg;
        const baseDice = offWeapon.damage || '1d4';
        const offFormula = offDmgBonus === 0 ? baseDice : `${baseDice}${fmtMod(offDmgBonus)}`;

        results.push({
            name: `${offWeapon.name} (Mão Sec. / BA)`,
            range: offWeapon.range || '5 ft.',
            hit: fmtMod(hitTotal),
            damage: offFormula,
            hasDamageRoll: true,
            isMeleeStr: isOffMeleeStr,
            isMelee: true,
            isHeavy: props.includes('heavy'),
            isOffhand: true,
            weaponRef: offWeapon,
            critThreshold,
            extraCritDice,
            meta: `${abLabel}${isProf ? ' • Prof' : ''} • Ação Bônus${hasTwoWeaponStyle ? ' • Estilo 2 Armas' : ' • Sem mod. + dano'}${rageDmg ? ` • Fúria +${rageDmg}` : ''}${hexCurseDmg ? ` • Maldição +${hexCurseDmg}` : ''}${offWeapon.damageType ? ` • ${offWeapon.damageType}` : ''}`,
            source: '2 ARMAS'
        });
    }

    const hasHeavyOrMartialEquipped = equippedWeapons.some(w => (w.properties || []).includes('heavy') || w.weaponCategory === 'martial');
    if (!hasHeavyOrMartialEquipped || hasUnarmedStyle || hasTavernBrawler || monkLvl > 0) {
        const monkUseDex = monkLvl > 0 && dexMod >= strMod;
        const unarmAb = monkUseDex ? 'DES' : 'FOR';
        const unarmMod = monkUseDex ? dexMod : strMod;
        const hitTotal = unarmMod + prof;

        let baseDice = '';
        let flatAdd = unarmMod;
        let unarmNotes = [];

        if (hasUnarmedStyle) {
            baseDice = (!equippedWeapons.length && !hasShield) ? '1d8' : '1d6';
            unarmNotes.push('Estilo Desarmado');
        } else if (monkLvl > 0) {
            baseDice = monkLvl >= 17 ? '1d10' : monkLvl >= 11 ? '1d8' : monkLvl >= 5 ? '1d6' : '1d4';
            unarmNotes.push('Artes Marciais');
        } else if (hasTavernBrawler) {
            baseDice = '1d4';
            unarmNotes.push('Brigão de Taverna');
        } else {
            flatAdd = 1 + unarmMod;
            unarmNotes.push('Padrão 5e');
        }

        const rageDmg = (unarmAb === 'FOR' && isRaging) ? rageBonus : 0;
        const totalFlat = flatAdd + rageDmg + hexCurseDmg;
        const unarmFormula = baseDice
            ? (totalFlat === 0 ? baseDice : `${baseDice}${fmtMod(totalFlat)}`)
            : String(Math.max(0, totalFlat));

        results.push({
            name: 'Golpe Desarmado',
            range: '5 ft.',
            hit: fmtMod(hitTotal),
            damage: unarmFormula,
            hasDamageRoll: true,
            isMeleeStr: unarmAb === 'FOR',
            isMelee: true,
            isHeavy: false,
            critThreshold,
            extraCritDice,
            meta: `${unarmAb} • Prof • ${unarmNotes.join(' • ')}${rageDmg ? ` • Fúria +${rageDmg}` : ''} • Concussão`,
            source: '5E'
        });
    }

    return results;
}

export function ensureCurrencyState(c) {
    if (!c) return { pl: 0, po: 0, pp: 0, pc: 0 };
    if (!c.currency || typeof c.currency !== 'object') {
        c.currency = { pl: 0, po: 0, pp: 0, pc: 0 };
    }
    ['pl', 'po', 'pp', 'pc'].forEach(k => {
        c.currency[k] = Math.max(0, Math.floor(parseInt(c.currency[k], 10) || 0));
    });
    return c.currency;
}

export function getCurrencyTotalInGold(currency = {}) {
    const pl = Math.max(0, parseInt(currency.pl, 10) || 0);
    const po = Math.max(0, parseInt(currency.po, 10) || 0);
    const pp = Math.max(0, parseInt(currency.pp, 10) || 0);
    const pc = Math.max(0, parseInt(currency.pc, 10) || 0);
    return pl * 10 + po + pp / 10 + pc / 100;
}

export function adjustCurrency(c, delta = {}, mode = 'add') {
    const cur = ensureCurrencyState(c);
    const d = {
        pl: Math.max(0, Math.floor(parseInt(delta.pl, 10) || 0)),
        po: Math.max(0, Math.floor(parseInt(delta.po, 10) || 0)),
        pp: Math.max(0, Math.floor(parseInt(delta.pp, 10) || 0)),
        pc: Math.max(0, Math.floor(parseInt(delta.pc, 10) || 0))
    };

    const totalDeltaCp = d.pl * 1000 + d.po * 100 + d.pp * 10 + d.pc;
    if (totalDeltaCp === 0) return { ok: false, empty: true };

    if (mode === 'add') {
        cur.pl += d.pl;
        cur.po += d.po;
        cur.pp += d.pp;
        cur.pc += d.pc;
        return { ok: true, currency: cur };
    }

    const totalCurCp = cur.pl * 1000 + cur.po * 100 + cur.pp * 10 + cur.pc;
    if (totalDeltaCp > totalCurCp) {
        return { ok: false, insufficient: true, neededCp: totalDeltaCp, availableCp: totalCurCp };
    }

    cur.pl -= d.pl;
    cur.po -= d.po;
    cur.pp -= d.pp;
    cur.pc -= d.pc;

    if (cur.pc < 0) { const borrow = Math.ceil(-cur.pc / 10); cur.pp -= borrow; cur.pc += borrow * 10; }
    if (cur.pp < 0) { const borrow = Math.ceil(-cur.pp / 10); cur.po -= borrow; cur.pp += borrow * 10; }
    if (cur.po < 0) { const borrow = Math.ceil(-cur.po / 10); cur.pl -= borrow; cur.po += borrow * 10; }

    if (cur.pl < 0) { cur.po += cur.pl * 10; cur.pl = 0; }
    if (cur.po < 0) { cur.pp += cur.po * 10; cur.po = 0; }
    if (cur.pp < 0) { cur.pc += cur.pp * 10; cur.pp = 0; }

    return { ok: true, currency: cur };
}

export function parseBackgroundGold(background) {
    if (!background) return 0;
    if (typeof background.startingGold === 'number') {
        return Math.max(0, Math.floor(background.startingGold));
    }
    const match = String(background.equipmentNotes || '').match(/(\d+)\s*po\b/i);
    return match ? parseInt(match[1], 10) : 0;
}

export function createBlankCharacter(name = 'Novo Personagem') {
    return {
        id: 'char_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        name,
        race: 'Humano',
        size: 'Médio',
        charClass: 'Guerreiro',
        subclass: '',
        subclassId: '',
        classes: [{ classId: 'fighter', name: 'Guerreiro', level: 1, subclassId: '', subclass: '', hitDie: 10 }],
        level: 1,
        speed: 30,
        acBonus: 0,
        inspiration: false,
        hpCurrent: 10,
        hpMax: 10,
        hpTemp: 0,
        scores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
        saveProfs: { str: false, dex: false, con: false, int: false, wis: false, cha: false },
        skillProfs: {},
        inventory: [],
        currency: { pl: 0, po: 0, pp: 0, pc: 0 },
        rules: { trackWeight: false, variantEncumbrance: false, trackAmmo: false },
        ammoSpentInCombat: {},
        spellRecoveryUsed: { arcane: false, natural: false },
        attacks: [],
        resources: [],
        choices: { invocations: [], metamagic: [], maneuvers: [], infusions: [], elementalAdept: [] },
        conditions: [],
        exhaustion: 0,
        activeEffects: [],
        proficiencies: { armor: [], weapons: [] },
        texts: {
            'senses-extra': '',
            'prof-armor': '',
            'prof-weapons': '',
            'prof-lang': 'Comum',
            'char-defenses': '',
            'char-conditions': '',
            'notes-spells': '',
            'notes-inventory': '',
            'notes-features': '',
            'notes-general': ''
        }
    };
}

export function getSkillAdvDis(char, skillId, skillStat) {
    const advReasons = [];
    const disReasons = [];

    const acInfo = calculateAC(char);
    const equipped = (char.inventory || []).filter(i => i.equipped);
    const hasMedArmorMaster = hasResourceMatch(char, {
        featId: 'feat_medium_armor_master',
        prop: 'mediumArmorMaster',
        names: ['mestre em armadura media', 'medium armor master']
    });

    if (acInfo.unproficientGear?.length && (skillStat === 'str' || skillStat === 'dex')) {
        disReasons.push(`Sem proficiência (${acInfo.unproficientGear.join(', ')})`);
    }

    if (skillId === 'stealth' || skillId === 'furtividade') {
        const noisyArmor = equipped.find(i =>
            i.type === 'armor' &&
            (i.stealthDisadvantage || i.stealthDisadv) &&
            !(hasMedArmorMaster && i.armorType === 'medium')
        );
        if (noisyArmor) disReasons.push(`Armadura (${noisyArmor.name})`);
    }

    equipped.forEach(item => {
        if (item.advSkills?.includes(skillId)) advReasons.push(item.name);
        if (item.disSkills?.includes(skillId)) disReasons.push(item.name);
    });

    const eqArmor = equipped.find(i => i.type === 'armor');
    if (skillStat === 'str' && hasActiveEffect(char, 'rage') && (!eqArmor || eqArmor.armorType !== 'heavy')) {
        advReasons.push('Fúria');
    }

    if (skillStat === 'str' || skillStat === 'dex' || skillStat === 'con') {
        const carry = calculateCarryingCapacity(char);
        if (carry.enabled && carry.hasHeavyDisadv) {
            disReasons.push('Muito Sobrecarregado');
        }
    }

    const { conditions, exhaustion } = ensureConditionsState(char);
    if (conditions.includes('poisoned')) disReasons.push('Envenenado');
    if (conditions.includes('frightened')) disReasons.push('Amedrontado');
    if (exhaustion >= 1) disReasons.push(`Exaustão ${exhaustion}`);

    if (advReasons.length && disReasons.length) {
        return { state: 'normal', tooltip: `Anulado: Vantagem (${advReasons.join(', ')}) vs Desvantagem (${disReasons.join(', ')})` };
    }
    if (advReasons.length) return { state: 'adv', tooltip: `Vantagem: ${advReasons.join(', ')}` };
    if (disReasons.length) return { state: 'dis', tooltip: `Desvantagem: ${disReasons.join(', ')}` };
    return { state: 'normal', tooltip: '' };
}

const NAME_TO_SCALE_RULE = {
    'cura pelas maos': 'paladin_lay_on_hands',
    'sentido divino': 'paladin_divine_sense',
    'toque purificador': 'cha_mod',
    'defesa gloriosa': 'cha_mod',
    'furia': 'barbarian_rage',
    'escudo espiritual': 'ancestral_shield',
    'chi (ki)': 'monk_ki',
    'chi': 'monk_ki',
    'artes marciais': 'monk_martial_arts',
    'inspiracao de bardo': 'bard_inspiration',
    'cancao de descanso': 'bard_song_of_rest',
    'ataque furtivo': 'rogue_sneak_attack',
    'retomar o folego': 'fighter_second_wind',
    'surto de acao': 'fighter_action_surge',
    'indomavel': 'fighter_indomitable',
    'superioridade em combate (manobras)': 'battlemaster_dice',
    'poder psionico (campo / golpe / movimento)': 'psionic_energy',
    'poder psionico & laminas psiquicas': 'psionic_energy',
    'fonte de magia (pontos de feiticaria)': 'sorcerer_points',
    'lampejo de genio': 'int_mod',
    'reagentes restauradores': 'int_mod',
    'choque arcano': 'int_mod',
    'sacerdote da guerra': 'wis_mod',
    'labareda protetora': 'wis_mod',
    'ira da tempestade': 'wis_mod',
    'pressagio cosmico': 'prof_bonus',
    'luz curativa': 'celestial_healing',
    'balsamo da corte de verao': 'druid_dreams_balm',
    'arma de sopro': 'dragonborn_breath'
};

export function syncScaledResources(c) {
    if (!c || !Array.isArray(c.resources)) return;
    const totalLevel = getTotalLevel(c);
    const prof = calcProfBonus(totalLevel);

    const barbLvl = getClassLevel(c, ['barbaro', 'barbarian']) || (isClassMatch(c, ['barbaro', 'barbarian']) ? totalLevel : 0);
    const bardLvl = getClassLevel(c, ['bardo', 'bard']) || (isClassMatch(c, ['bardo', 'bard']) ? totalLevel : 0);
    const sorcLvl = getClassLevel(c, ['feiticeiro', 'sorcerer']) || (isClassMatch(c, ['feiticeiro', 'sorcerer']) ? totalLevel : 0);
    const fighterLvl = getClassLevel(c, ['guerreiro', 'fighter']) || (isClassMatch(c, ['guerreiro', 'fighter']) ? totalLevel : 0);
    const rogueLvl = getClassLevel(c, ['ladino', 'rogue']) || (isClassMatch(c, ['ladino', 'rogue']) ? totalLevel : 0);
    const monkLvl = getClassLevel(c, ['monge', 'monk']) || (isClassMatch(c, ['monge', 'monk']) ? totalLevel : 0);
    const paladinLvl = getClassLevel(c, ['paladino', 'paladin']) || (isClassMatch(c, ['paladino', 'paladin']) ? totalLevel : 0);
    const druidLvl = getClassLevel(c, ['druida', 'druid']) || (isClassMatch(c, ['druida', 'druid']) ? totalLevel : 0);

    c.resources.forEach(res => {
        if (!res) return;
        const lowerName = normalizeKey(res.name || '');
        if (!res.specialAction && (lowerName.includes('destruicao divina') || lowerName.includes('divine smite')) && !lowerName.includes('aprimorada')) {
            res.specialAction = 'divine_smite';
        }

        const rule = res.scaleRule || NAME_TO_SCALE_RULE[lowerName] || (lowerName.startsWith('arma de sopro') ? 'dragonborn_breath' : '');
        if (!rule) return;
        res.scaleRule = rule;

        const oldMax = Math.max(0, parseInt(res.max, 10) || 0);
        let newMax = oldMax;

        if (rule === 'str_mod') newMax = Math.max(1, calcMod(c.scores?.str));
        else if (rule === 'con_mod') newMax = Math.max(1, calcMod(c.scores?.con));
        else if (rule === 'int_mod') newMax = Math.max(1, calcMod(c.scores?.int));
        else if (rule === 'wis_mod') newMax = Math.max(1, calcMod(c.scores?.wis));
        else if (rule === 'cha_mod') newMax = Math.max(1, calcMod(c.scores?.cha));
        else if (rule === 'prof_bonus') newMax = prof;
        else if (rule === 'dragonborn_breath') {
            res.roll = totalLevel >= 16 ? '5d6' : totalLevel >= 11 ? '4d6' : totalLevel >= 6 ? '3d6' : '2d6';
        } else if (rule === 'barbarian_rage') {
            newMax = barbLvl >= 20 ? 0 : barbLvl >= 17 ? 6 : barbLvl >= 12 ? 5 : barbLvl >= 6 ? 4 : barbLvl >= 3 ? 3 : 2;
        } else if (rule === 'ancestral_shield') {
            res.roll = barbLvl >= 14 ? '4d6' : barbLvl >= 10 ? '3d6' : '2d6';
        } else if (rule === 'bard_inspiration') {
            newMax = Math.max(1, calcMod(c.scores?.cha));
            res.roll = bardLvl >= 15 ? '1d12' : bardLvl >= 10 ? '1d10' : bardLvl >= 5 ? '1d8' : '1d6';
            if (bardLvl >= 5) res.recovery = 'short';
        } else if (rule === 'bard_song_of_rest') {
            res.roll = bardLvl >= 17 ? '1d12' : bardLvl >= 13 ? '1d10' : bardLvl >= 9 ? '1d8' : '1d6';
        } else if (rule === 'sorcerer_points') {
            newMax = sorcLvl;
        } else if (rule === 'cleric_channel') {
            const clerLvl = getClassLevel(c, ['clerigo', 'cleric']) || totalLevel;
            newMax = clerLvl >= 18 ? 3 : clerLvl >= 6 ? 2 : 1;
        } else if (rule === 'fighter_second_wind') {
            newMax = 1;
            res.roll = `1d10+${Math.max(1, fighterLvl)}`;
        } else if (rule === 'fighter_action_surge') {
            newMax = fighterLvl >= 17 ? 2 : 1;
        } else if (rule === 'fighter_indomitable') {
            newMax = fighterLvl >= 17 ? 3 : fighterLvl >= 13 ? 2 : 1;
        } else if (rule === 'battlemaster_dice') {
            const effLvl = fighterLvl || totalLevel;
            newMax = effLvl >= 15 ? 6 : effLvl >= 7 ? 5 : 4;
            res.roll = effLvl >= 18 ? '1d12' : effLvl >= 10 ? '1d10' : '1d8';
        } else if (rule === 'psionic_energy') {
            newMax = prof * 2;
            res.roll = totalLevel >= 17 ? '1d12' : totalLevel >= 11 ? '1d10' : totalLevel >= 5 ? '1d8' : '1d6';
        } else if (rule === 'rogue_sneak_attack') {
            const effLvl = rogueLvl || totalLevel;
            res.roll = `${Math.ceil(effLvl / 2)}d6`;
        } else if (rule === 'monk_martial_arts') {
            const effLvl = monkLvl || totalLevel;
            res.roll = effLvl >= 17 ? '1d10' : effLvl >= 11 ? '1d8' : effLvl >= 5 ? '1d6' : '1d4';
        } else if (rule === 'monk_ki') {
            newMax = monkLvl || totalLevel;
        } else if (rule === 'paladin_divine_sense') {
            newMax = Math.max(1, 1 + calcMod(c.scores?.cha));
        } else if (rule === 'paladin_lay_on_hands') {
            newMax = 5 * (paladinLvl || totalLevel);
        } else if (rule === 'celestial_healing') {
            const wlLvl = getClassLevel(c, ['bruxo', 'warlock']) || totalLevel;
            newMax = 1 + wlLvl;
        } else if (rule === 'druid_dreams_balm') {
            newMax = druidLvl || totalLevel;
        }

        if (newMax !== oldMax) {
            const parsedCur = parseInt(res.current, 10);
            const cur = Number.isNaN(parsedCur) ? oldMax : parsedCur;
            const delta = newMax - oldMax;
            res.max = newMax;
            res.current = newMax === 0 ? 0 : Math.max(0, Math.min(newMax, cur + Math.max(0, delta)));
        }
    });
}

// ==========================================
// DADOS DE VIDA MISTOS (MULTICLASSE)
// ==========================================

export function getHitDicePools(c) {
    const list = ensureClassesState(c);
    if (!Array.isArray(c.hitDicePools)) c.hitDicePools = [];

    const grouped = new Map();
    list.forEach(entry => {
        const die = parseInt(entry.hitDie, 10) || getHitDieSize(entry.name);
        const max = Math.max(1, parseInt(entry.level, 10) || 1);
        const existing = grouped.get(die);
        if (existing) existing.max += max;
        else grouped.set(die, { die, max, current: max });
    });

    const pools = [];
    grouped.forEach((cfg, die) => {
        const saved = c.hitDicePools.find(p => parseInt(p.die, 10) === die);
        let cur = saved ? parseInt(saved.current, 10) : cfg.max;
        if (Number.isNaN(cur)) cur = cfg.max;
        if (!saved && typeof c.hitDiceCurrent === 'number' && list.length === 1) {
            cur = c.hitDiceCurrent;
        }
        cur = Math.max(0, Math.min(cfg.max, cur));
        pools.push({ die, max: cfg.max, current: cur });
    });

    c.hitDicePools = pools;
    c.hitDiceMax = pools.reduce((s, p) => s + p.max, 0);
    c.hitDiceCurrent = pools.reduce((s, p) => s + p.current, 0);
    return pools;
}

export function ensureCombatState(c) {
    const pools = getHitDicePools(c);
    const dieSize = pools[0]?.die || getHitDieSize(c.charClass);

    if (!c.deathSaves) {
        c.deathSaves = { successes: 0, failures: 0, dead: false, instantDeath: false };
    }

    syncScaledResources(c);
    return { dieSize, pools };
}

// TABELAS OFICIAIS DE ESPAÇOS DE MAGIA (PHB pág. 164–165)
const FULL_CASTER_SLOTS = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [2, 0, 0, 0, 0, 0, 0, 0, 0],
    [3, 0, 0, 0, 0, 0, 0, 0, 0],
    [4, 2, 0, 0, 0, 0, 0, 0, 0],
    [4, 3, 0, 0, 0, 0, 0, 0, 0],
    [4, 3, 2, 0, 0, 0, 0, 0, 0],
    [4, 3, 3, 0, 0, 0, 0, 0, 0],
    [4, 3, 3, 1, 0, 0, 0, 0, 0],
    [4, 3, 3, 2, 0, 0, 0, 0, 0],
    [4, 3, 3, 3, 1, 0, 0, 0, 0],
    [4, 3, 3, 3, 2, 0, 0, 0, 0],
    [4, 3, 3, 3, 2, 1, 0, 0, 0],
    [4, 3, 3, 3, 2, 1, 0, 0, 0],
    [4, 3, 3, 3, 2, 1, 1, 0, 0],
    [4, 3, 3, 3, 2, 1, 1, 0, 0],
    [4, 3, 3, 3, 2, 1, 1, 1, 0],
    [4, 3, 3, 3, 2, 1, 1, 1, 0],
    [4, 3, 3, 3, 2, 1, 1, 1, 1],
    [4, 3, 3, 3, 3, 1, 1, 1, 1],
    [4, 3, 3, 3, 3, 2, 1, 1, 1],
    [4, 3, 3, 3, 3, 2, 2, 1, 1]
];

function arrayToSlotsObj(arr) {
    const obj = {};
    for (let lvl = 1; lvl <= 9; lvl++) {
        obj[lvl] = arr[lvl - 1] || 0;
    }
    return obj;
}

export function getClassSpellListId(charClass = '', subclass = '') {
    const combined = `${normalizeKey(charClass)} ${normalizeKey(subclass)}`;
    if (combined.includes('artifice') || combined.includes('artificer')) return 'artifice';
    if (combined.includes('bardo') || combined.includes('bard')) return 'bardo';
    if (combined.includes('bruxo') || combined.includes('warlock')) return 'bruxo';
    if (combined.includes('clerigo') || combined.includes('cleric')) return 'clerigo';
    if (combined.includes('druida') || combined.includes('druid')) return 'druida';
    if (combined.includes('feiticeiro') || combined.includes('sorcerer')) return 'feiticeiro';
    if (combined.includes('paladino') || combined.includes('paladin')) return 'paladino';
    if (combined.includes('patrulheiro') || combined.includes('ranger')) return 'patrulheiro';
    if (
        combined.includes('mago') || combined.includes('wizard') ||
        combined.includes('cavaleiro arcano') || combined.includes('eldritch knight') || combined.includes('eldritch_knight') ||
        combined.includes('trapaceiro arcano') || combined.includes('arcane trickster') || combined.includes('arcane_trickster')
    ) {
        return 'mago';
    }
    return null;
}

export function getCantripsLimit(char, levelOverride = null, subclassOverride = null) {
    const calcSingle = (clsName, lvl, subText) => {
        const cls = normalizeKey(clsName || '');
        const sub = normalizeKey(subText || '');
        const l = Math.max(0, Math.min(20, parseInt(lvl, 10) || 0));
        if (l <= 0) return 0;

        if (cls.includes('artifice') || cls.includes('artificer')) return l >= 14 ? 4 : l >= 10 ? 3 : 2;
        if (cls.includes('bardo') || cls.includes('bard')) return l >= 10 ? 4 : l >= 4 ? 3 : 2;
        if (cls.includes('bruxo') || cls.includes('warlock')) return l >= 10 ? 4 : l >= 4 ? 3 : 2;
        if (cls.includes('clerigo') || cls.includes('cleric')) {
            const base = l >= 10 ? 5 : l >= 4 ? 4 : 3;
            return base + ((sub.includes('natureza') || sub.includes('nature')) ? 1 : 0);
        }
        if (cls.includes('druida') || cls.includes('druid')) {
            const base = l >= 10 ? 4 : l >= 4 ? 3 : 2;
            return base + ((l >= 2 && (sub.includes('terra') || sub.includes('land'))) ? 1 : 0);
        }
        if (cls.includes('feiticeiro') || cls.includes('sorcerer')) return l >= 10 ? 6 : l >= 4 ? 5 : 4;
        if (cls.includes('mago') || cls.includes('wizard')) return l >= 10 ? 5 : l >= 4 ? 4 : 3;

        if (sub.includes('cavaleiro arcano') || sub.includes('eldritch knight') || sub.includes('eldritch_knight') ||
            sub.includes('trapaceiro arcano') || sub.includes('arcane trickster') || sub.includes('arcane_trickster')) {
            if (l < 3) return 0;
            return l >= 10 ? 3 : 2;
        }

        return 0;
    };

    if (levelOverride === null && Array.isArray(char?.classes) && char.classes.length > 1) {
        return char.classes.reduce((sum, e) => {
            return sum + calcSingle(e.name, e.level, `${e.subclass || ''} ${e.subclassId || ''}`);
        }, 0);
    }

    const sub = subclassOverride !== null
        ? subclassOverride
        : `${char?.subclass || ''} ${char?.subclassId || ''}`;
    return calcSingle(char?.charClass, levelOverride ?? char?.level ?? 1, sub);
}

const KNOWN_SPELLS_TABLES = {
    bard:      [0, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22, 22],
    sorcerer:  [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15],
    warlock:   [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15],
    ranger:    [0, 0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11]
};

export function getKnownSpellsLimit(char) {
    const list = Array.isArray(char?.classes) ? char.classes : [];
    const checkSingle = (clsName, lvl, subName = '', subId = '') => {
        const key = normalizeKey(clsName);
        const sub = normalizeKey(`${subName} ${subId}`);
        if (key.includes('bardo') || key.includes('bard')) return KNOWN_SPELLS_TABLES.bard[lvl] ?? null;
        if (key.includes('feiticeiro') || key.includes('sorcerer')) return KNOWN_SPELLS_TABLES.sorcerer[lvl] ?? null;
        if (key.includes('bruxo') || key.includes('warlock')) return KNOWN_SPELLS_TABLES.warlock[lvl] ?? null;
        if (key.includes('patrulheiro') || key.includes('ranger')) return KNOWN_SPELLS_TABLES.ranger[lvl] ?? null;
        if (sub.includes('cavaleiro arcano') || sub.includes('eldritch knight') || sub.includes('eldritch_knight')) {
            if (lvl < 3) return 0;
            const map = { 3: 3, 4: 4, 5: 4, 6: 4, 7: 5, 8: 6, 9: 6, 10: 7, 11: 8, 12: 8, 13: 9, 14: 10, 15: 10, 16: 11, 17: 11, 18: 11, 19: 12, 20: 13 };
            return map[lvl] ?? null;
        }
        if (sub.includes('trapaceiro arcano') || sub.includes('arcane trickster') || sub.includes('arcane_trickster')) {
            if (lvl < 3) return 0;
            const map = { 3: 3, 4: 4, 5: 4, 6: 4, 7: 5, 8: 6, 9: 6, 10: 7, 11: 8, 12: 8, 13: 9, 14: 10, 15: 10, 16: 11, 17: 11, 18: 11, 19: 12, 20: 13 };
            return map[lvl] ?? null;
        }
        return null;
    };

    if (list.length > 1) {
        let total = 0;
        let hasAnyKnown = false;
        list.forEach(e => {
            const lim = checkSingle(e.name, parseInt(e.level, 10) || 1, e.subclass || '', e.subclassId || '');
            if (lim !== null) {
                hasAnyKnown = true;
                total += lim;
            }
        });
        return hasAnyKnown ? total : null;
    }

    return checkSingle(
        char?.charClass,
        Math.max(1, Math.min(20, parseInt(char?.level, 10) || 1)),
        char?.subclass || '',
        char?.subclassId || ''
    );
}

export function getSpellcastingProfile(charClass = '', level = 1, subclass = '', fullChar = null) {
    const lvl = Math.max(1, Math.min(20, parseInt(level, 10) || 1));

    if (fullChar && Array.isArray(fullChar.classes) && fullChar.classes.length > 1) {
        let combinedFullSlotsLevel = 0;
        let warlockLvl = 0;
        let defaultAbility = 'cha';

        fullChar.classes.forEach(entry => {
            const k = normalizeKey(`${entry.name} ${entry.subclass || ''}`);
            const elvl = Math.max(1, Math.min(20, parseInt(entry.level, 10) || 1));
            if (k.includes('mago') || k.includes('wizard') || k.includes('clerigo') || k.includes('cleric') ||
                k.includes('druida') || k.includes('druid') || k.includes('bardo') || k.includes('bard') ||
                k.includes('feiticeiro') || k.includes('sorcerer')) {
                combinedFullSlotsLevel += elvl;
                if (k.includes('mago') || k.includes('wizard')) defaultAbility = 'int';
                else if (k.includes('clerigo') || k.includes('cleric') || k.includes('druida') || k.includes('druid')) defaultAbility = 'wis';
            } else if (k.includes('artifice') || k.includes('artificer')) {
                combinedFullSlotsLevel += Math.ceil(elvl / 2);
                defaultAbility = 'int';
            } else if (k.includes('paladino') || k.includes('paladin') || k.includes('patrulheiro') || k.includes('ranger')) {
                if (elvl >= 2) combinedFullSlotsLevel += Math.floor(elvl / 2);
            } else if (k.includes('cavaleiro arcano') || k.includes('eldritch knight') || k.includes('trapaceiro arcano') || k.includes('arcane trickster')) {
                if (elvl >= 3) combinedFullSlotsLevel += Math.floor(elvl / 3);
            } else if (k.includes('bruxo') || k.includes('warlock')) {
                warlockLvl += elvl;
            }
        });

        combinedFullSlotsLevel = Math.min(20, combinedFullSlotsLevel);
        const slots = arrayToSlotsObj(FULL_CASTER_SLOTS[combinedFullSlotsLevel] || FULL_CASTER_SLOTS[0]);
        let pactSlots = null;
        if (warlockLvl > 0) {
            const count = warlockLvl === 1 ? 1 : warlockLvl <= 10 ? 2 : warlockLvl <= 16 ? 3 : 4;
            const slotLvl = Math.min(5, Math.ceil(warlockLvl / 2));
            pactSlots = { level: slotLvl, count };
        }

        return {
            casterType: combinedFullSlotsLevel > 0 ? 'multiclass' : (warlockLvl > 0 ? 'pact' : 'none'),
            ability: defaultAbility,
            isPactMagic: warlockLvl > 0,
            pactSlots,
            slots
        };
    }

    const cls = `${String(charClass || '').trim().toLowerCase()} ${String(subclass || '').trim().toLowerCase()}`;
    const matchAny = (list) => list.some(k => cls.includes(k));

    if (matchAny(['bruxo', 'warlock'])) {
        const count = lvl === 1 ? 1 : lvl <= 10 ? 2 : lvl <= 16 ? 3 : 4;
        const slotLvl = Math.min(5, Math.ceil(lvl / 2));
        const arr = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        arr[slotLvl - 1] = count;
        return { casterType: 'pact', ability: 'cha', isPactMagic: true, pactSlots: { level: slotLvl, count }, slots: arrayToSlotsObj(arr) };
    }
    if (matchAny(['mago', 'wizard'])) return { casterType: 'full', ability: 'int', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[lvl]) };
    if (matchAny(['clérigo', 'clerigo', 'cleric', 'druida', 'druid'])) return { casterType: 'full', ability: 'wis', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[lvl]) };
    if (matchAny(['bardo', 'bard', 'feiticeiro', 'sorcerer'])) return { casterType: 'full', ability: 'cha', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[lvl]) };
    if (matchAny(['artífice', 'artifice', 'artificer'])) {
        const eff = Math.ceil(lvl / 2);
        return { casterType: 'half', ability: 'int', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[eff]) };
    }
    if (matchAny(['paladino', 'paladin'])) {
        const eff = lvl < 2 ? 0 : Math.ceil(lvl / 2);
        return { casterType: 'half', ability: 'cha', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[eff]) };
    }
    if (matchAny(['patrulheiro', 'ranger'])) {
        const eff = lvl < 2 ? 0 : Math.ceil(lvl / 2);
        return { casterType: 'half', ability: 'wis', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[eff]) };
    }
    if (matchAny(['cavaleiro arcano', 'eldritch knight', 'eldritch_knight', 'trapaceiro arcano', 'arcane trickster', 'arcane_trickster'])) {
        const eff = lvl < 3 ? 0 : Math.ceil(lvl / 3);
        return { casterType: 'third', ability: 'int', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[eff]) };
    }
    return { casterType: 'none', ability: 'int', isPactMagic: false, pactSlots: null, slots: arrayToSlotsObj(FULL_CASTER_SLOTS[0]) };
}

export function getPreparedSpellsLimit(char) {
    const list = Array.isArray(char?.classes) ? char.classes : [];
    const calcForClass = (clsName, lvl) => {
        const key = normalizeKey(clsName);
        const l = Math.max(1, Math.min(20, parseInt(lvl, 10) || 1));
        const profile = getSpellcastingProfile(clsName, l);
        const ability = (list.length === 1 && char?.spellcasting?.ability) || profile.ability || 'int';
        const mod = calcMod(char?.scores?.[ability] ?? 10);

        if (key.includes('clerigo') || key.includes('cleric') || key.includes('druida') || key.includes('druid') || key.includes('mago') || key.includes('wizard')) {
            return Math.max(1, l + mod);
        }
        if (key.includes('paladino') || key.includes('paladin')) {
            return l < 2 ? 0 : Math.max(1, Math.floor(l / 2) + mod);
        }
        if (key.includes('artifice') || key.includes('artificer')) {
            return Math.max(1, Math.floor(l / 2) + mod);
        }
        return null;
    };

    if (list.length > 1) {
        let total = 0;
        let hasPrepClass = false;
        list.forEach(e => {
            const lim = calcForClass(e.name, e.level);
            if (lim !== null) {
                hasPrepClass = true;
                total += lim;
            }
        });
        return hasPrepClass ? total : null;
    }

    return calcForClass(char?.charClass, char?.level);
}

function appendDefenseText(c, newDefense) {
    const clean = String(newDefense || '').trim();
    if (!clean) return;
    if (!c.texts) c.texts = {};
    const current = String(c.texts['char-defenses'] || '').trim();
    if (!current) {
        c.texts['char-defenses'] = clean;
        return;
    }
    const existingParts = current.split(';').map(p => p.trim().toLowerCase());
    if (!existingParts.includes(clean.toLowerCase())) {
        c.texts['char-defenses'] = `${current}; ${clean}`;
    }
}

export function findClassAndSubclass(c, officialClasses = [], explicitSubclassId = null) {
    const clsKey = normalizeKey(c?.charClass || '');
    const matchedClass = officialClasses.find(cls =>
        normalizeKey(cls.name) === clsKey ||
        normalizeKey(cls.id) === clsKey ||
        (clsKey && clsKey.startsWith(normalizeKey(cls.name)))
    ) || null;

    if (!matchedClass || !Array.isArray(matchedClass.subclasses)) {
        return { matchedClass, matchedSubclass: null };
    }

    const targetSub = normalizeKey(explicitSubclassId || c?.subclassId || c?.subclass || '');
    const matchedSubclass = targetSub
        ? (matchedClass.subclasses.find(sub =>
            normalizeKey(sub.id) === targetSub ||
            normalizeKey(sub.name) === targetSub ||
            clsKey.includes(normalizeKey(sub.name))
        ) || null)
        : null;

    return { matchedClass, matchedSubclass };
}

function pushFeatureResourceIfMissing(c, feat, sourceLabel, category = 'class') {
    if (!Array.isArray(c.resources)) c.resources = [];
    if (feat.defenses) appendDefenseText(c, feat.defenses);
    if (Array.isArray(feat.grantSaveProf) && c.saveProfs) {
        feat.grantSaveProf.forEach(ab => {
            if (ab in c.saveProfs) c.saveProfs[ab] = true;
        });
    }
    const exists = c.resources.some(r =>
        normalizeKey(r.name || '') === normalizeKey(feat.name || '')
    );
    if (exists) return false;

    c.resources.push({
        id: 'res_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: feat.name,
        category: feat.category || category,
        source: sourceLabel || '',
        actionType: feat.actionType || 'passive',
        max: feat.max || 0,
        current: feat.max || 0,
        recovery: feat.recovery || 'long',
        roll: feat.roll || '',
        scaleRule: feat.scaleRule || '',
        specialAction: feat.specialAction || '',
        detail: feat.detail || '',
        desc: feat.desc || ''
    });
    return true;
}

function ensureSpellcastingBox(c, subclassName = '') {
    const currentLevel = getTotalLevel(c);
    const profile = getSpellcastingProfile(c.charClass, currentLevel, subclassName || c.subclass || '', c);
    if (!c.spellcasting) {
        const slotsObj = {};
        for (let lvl = 1; lvl <= 9; lvl++) {
            slotsObj[lvl] = { max: profile.slots[lvl] || 0, used: 0 };
        }
        c.spellcasting = {
            ability: profile.ability || 'int',
            manualAbility: false,
            manualSlots: false,
            concentration: null,
            slots: slotsObj,
            spells: []
        };
    }
    if (!Array.isArray(c.spellcasting.spells)) c.spellcasting.spells = [];
    return c.spellcasting;
}

function addSubclassSpellsForLevels(c, subclass, levels, officialSpells = []) {
    const spellIds = [];
    levels.forEach(lvl => {
        (subclass?.spellsByLevel?.[lvl] || []).forEach(id => spellIds.push(id));
    });
    if (spellIds.length === 0) return;

    ensureSpellcastingBox(c, subclass.name);
    const spellMap = new Map((officialSpells || []).map(s => [s.id, s]));
    spellIds.forEach(spId => {
        const baseSpell = spellMap.get(spId);
        if (!baseSpell) return;
        const alreadyExists = c.spellcasting.spells.some(
            s => s.id === spId || s.name.toLowerCase() === baseSpell.name.toLowerCase()
        );
        if (!alreadyExists) {
            c.spellcasting.spells.push({
                ...baseSpell,
                source: `${baseSpell.source || 'PHB'} • ${subclass.name}`,
                status: 'always'
            });
        }
    });
}

export function applySubclassToCharacter(c, subclassId, officialClasses = [], officialSpells = []) {
    const { matchedClass, matchedSubclass } = findClassAndSubclass(c, officialClasses, subclassId);
    if (!matchedClass || !matchedSubclass) return null;

    const list = ensureClassesState(c);
    const clsEntry = list.find(e => e.classId === matchedClass.id || normalizeKey(e.name) === normalizeKey(matchedClass.name));
    const effLvl = clsEntry ? clsEntry.level : getTotalLevel(c);

    const prevSubId = clsEntry?.subclassId || c.subclassId || '';
    if (prevSubId && prevSubId !== matchedSubclass.id) {
        const prevSub = matchedClass.subclasses?.find(s => s.id === prevSubId);
        if (prevSub) {
            const prevSubKey = normalizeKey(prevSub.name);
            c.resources = (c.resources || []).filter(r => !normalizeKey(r.source || '').includes(prevSubKey));
            if (c.spellcasting?.spells) {
                c.spellcasting.spells = c.spellcasting.spells.filter(sp => !(sp.status === 'always' && normalizeKey(sp.source || '').includes(prevSubKey)));
            }
            if (prevSub.hpPerLevelBonus) {
                const diffHp = prevSub.hpPerLevelBonus * effLvl;
                c.hpMax = Math.max(1, (parseInt(c.hpMax, 10) || 1) - diffHp);
                c.hpCurrent = Math.min(c.hpCurrent || 0, c.hpMax);
            }
        }
    }

    if (clsEntry) {
        clsEntry.subclass = matchedSubclass.name;
        clsEntry.subclassId = matchedSubclass.id;
    }
    c.subclass = matchedSubclass.name;
    c.subclassId = matchedSubclass.id;

    if (!c.proficiencies) c.proficiencies = { armor: [], weapons: [] };
    (matchedSubclass.proficiencies?.armor || []).forEach(a => {
        if (!c.proficiencies.armor.includes(a)) c.proficiencies.armor.push(a);
    });
    (matchedSubclass.proficiencies?.weapons || []).forEach(w => {
        if (!c.proficiencies.weapons.includes(w)) c.proficiencies.weapons.push(w);
    });
    if (matchedSubclass.defenses) appendDefenseText(c, matchedSubclass.defenses);

    if (matchedSubclass.hpPerLevelBonus && prevSubId !== matchedSubclass.id) {
        const addHp = matchedSubclass.hpPerLevelBonus * effLvl;
        c.hpMax = (parseInt(c.hpMax, 10) || 0) + addHp;
        c.hpCurrent = (parseInt(c.hpCurrent, 10) || 0) + addHp;
    }

    const levelsToApply = [];
    for (let lvl = 1; lvl <= effLvl; lvl++) {
        levelsToApply.push(lvl);
        const feats = matchedSubclass.featuresByLevel?.[lvl] || [];
        feats.forEach(feat =>
            pushFeatureResourceIfMissing(
                c,
                feat,
                `${matchedSubclass.source || matchedClass.source || 'PHB'} • ${matchedSubclass.name}`,
                'class'
            )
        );
    }

    addSubclassSpellsForLevels(c, matchedSubclass, levelsToApply, officialSpells);

    if (matchedSubclass.id === 'arcane_trickster' && effLvl >= 3) {
        const mageHand = (officialSpells || []).find(s => s.id === 'sp_mage_hand');
        if (mageHand) {
            ensureSpellcastingBox(c, matchedSubclass.name);
            if (!c.spellcasting.spells.some(s => s.id === 'sp_mage_hand')) {
                c.spellcasting.spells.push({ ...mageHand, source: `PHB • ${matchedSubclass.name}`, status: 'always' });
            }
        }
    }

    ensureCombatState(c);
    return matchedSubclass;
}

const REPEATABLE_FEATS = new Set(['feat_elemental_adept', 'feat_eldritch_adept']);

export function applyFeatToCharacter(c, feat, chosenAbility = null, { skipHpRetro = false } = {}) {
    if (!c || !feat || !feat.name) return { hpBonusApplied: 0, abilityApplied: null, duplicate: false };
    if (!Array.isArray(c.resources)) c.resources = [];

    const isRepeatable = Boolean(feat.repeatable) || REPEATABLE_FEATS.has(feat.id);
    if (!isRepeatable) {
        const featNameLower = String(feat.name).trim().toLowerCase();
        const alreadyHas = c.resources.some(r =>
            r && r.category === 'feat' && (
                (feat.id && r.featId === feat.id) ||
                String(r.name || '').trim().toLowerCase() === featNameLower
            )
        );
        if (alreadyHas) return { hpBonusApplied: 0, abilityApplied: null, duplicate: true };
    }

    if (!c.proficiencies) c.proficiencies = { armor: [], weapons: [] };
    const level = getTotalLevel(c);
    const oldConMod = calcMod(c.scores?.con);
    const alreadyHadTough = hasResourceMatch(c, { featId: 'feat_tough', names: ['robusto', 'tough'] });

    let abilityApplied = null;
    const detailParts = [];

    if (feat.abilityIncrease && Array.isArray(feat.abilityIncrease.options) && feat.abilityIncrease.options.length > 0) {
        const opts = feat.abilityIncrease.options;
        const targetAb = (chosenAbility && opts.includes(chosenAbility)) ? chosenAbility : opts[0];
        const amt = parseInt(feat.abilityIncrease.amount, 10) || 1;
        if (targetAb && c.scores && targetAb in c.scores) {
            c.scores[targetAb] = Math.min(20, (parseInt(c.scores[targetAb], 10) || 10) + amt);
            abilityApplied = targetAb;
            detailParts.push(`+${amt} ${STAT_SHORT_PT[targetAb] || targetAb.toUpperCase()}`);
            if (feat.abilityIncrease.grantSaveProf && c.saveProfs && targetAb in c.saveProfs) {
                c.saveProfs[targetAb] = true;
                detailParts.push(`Prof. TR ${STAT_SHORT_PT[targetAb]}`);
            }
        }
    }

    (feat.proficiencies?.armor || []).forEach(a => {
        if (!c.proficiencies.armor.includes(a)) c.proficiencies.armor.push(a);
    });
    (feat.proficiencies?.weapons || []).forEach(w => {
        if (!c.proficiencies.weapons.includes(w)) c.proficiencies.weapons.push(w);
    });
    if (feat.defenses) appendDefenseText(c, feat.defenses);

    c.resources.push({
        id: 'res_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        featId: feat.id || '',
        name: feat.name,
        category: 'feat',
        source: feat.source || 'Talento',
        actionType: feat.actionType || 'passive',
        max: feat.max || 0,
        current: feat.max || 0,
        recovery: feat.recovery || 'long',
        roll: feat.roll || '',
        scaleRule: feat.scaleRule || '',
        bonuses: feat.bonuses ? { ...feat.bonuses } : undefined,
        chosenAbility: abilityApplied || '',
        detail: detailParts.join(' • ') || feat.detail || '',
        desc: feat.desc || ''
    });

    let hpBonusApplied = 0;
    if (!skipHpRetro) {
        const newConMod = calcMod(c.scores?.con);
        if (newConMod > oldConMod) hpBonusApplied += (newConMod - oldConMod) * level;
        const isTough = feat.id === 'feat_tough' || feat.bonuses?.hpPerLevel === 2 || String(feat.name).toLowerCase() === 'robusto';
        if (isTough && !alreadyHadTough) hpBonusApplied += 2 * level;
        if (hpBonusApplied > 0) {
            c.hpMax = (parseInt(c.hpMax, 10) || 0) + hpBonusApplied;
            c.hpCurrent = (parseInt(c.hpCurrent, 10) || 0) + hpBonusApplied;
        }
    }

    ensureCombatState(c);
    return { hpBonusApplied, abilityApplied };
}

export function buildCharacterFromWizard(choices, officialItems = [], officialSpells = []) {
    const {
        name = 'Novo Personagem',
        race = null,
        subrace = null,
        size = '',
        abilityBonuses = {},
        cls = null,
        subclass = null,
        background = null,
        baseScores = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
        selectedSkills = [],
        selectedEquipmentIds = [],
        selectedRacialSpells = [],
        selectedClassCantrips = [],
        selectedFightingStyle = '',
        selectedFeat = null
    } = choices;

    const char = createBlankCharacter(name.trim() || 'Novo Personagem');
    char.level = 1;
    char.xp = 0;
    if (!char.texts) char.texts = {};

    if (race) {
        char.race = subrace ? `${race.name} (${subrace.name})` : race.name;
        char.size = size || subrace?.size || race.size || 'Médio';
        char.speed = subrace?.speed ?? race.speed ?? 30;
        const darkvision = subrace?.darkvision ?? race.darkvision ?? 0;
        if (darkvision > 0) char.texts['senses-extra'] = `Visão no Escuro ${darkvision} ft.`;
        [race.defenses, subrace?.defenses].filter(Boolean).forEach(d => appendDefenseText(char, d));
    }

    if (cls) {
        char.charClass = cls.name;
        char.subclass = subclass ? subclass.name : '';
        char.subclassId = subclass ? subclass.id : '';
        char.classes = [{
            classId: cls.id || resolveClassIdFromName(cls.name),
            name: cls.name,
            level: 1,
            subclassId: subclass ? subclass.id : '',
            subclass: subclass ? subclass.name : '',
            hitDie: cls.hitDie || 8
        }];
        char.hitDiceType = `d${cls.hitDie || 8}`;
        char.hitDiceMax = 1;
        char.hitDiceCurrent = 1;
    }

    const finalScores = {};
    ABILITIES.forEach(ab => {
        const key = typeof ab === 'string' ? ab : ab.id;
        const base = parseInt(baseScores[key], 10) || 10;
        const bonus = parseInt(abilityBonuses[key], 10) || 0;
        finalScores[key] = Math.min(20, Math.max(1, base + bonus));
    });
    char.scores = finalScores;

    if (cls?.savingThrows) {
        cls.savingThrows.forEach(st => {
            if (char.saveProfs && st in char.saveProfs) char.saveProfs[st] = true;
        });
    }

    if (!char.skillProfs) char.skillProfs = {};
    const allSkills = new Set([
        ...(race?.proficiencies?.skills || []),
        ...(subrace?.proficiencies?.skills || []),
        ...(background?.skills || []),
        ...selectedSkills
    ]);
    allSkills.forEach(sk => { char.skillProfs[sk] = 1; });

    const armorProfs = new Set([
        ...(race?.proficiencies?.armor || []),
        ...(subrace?.proficiencies?.armor || []),
        ...(cls?.proficiencies?.armor || []),
        ...(subclass?.proficiencies?.armor || [])
    ]);
    const weaponProfs = new Set([
        ...(race?.proficiencies?.weapons || []),
        ...(subrace?.proficiencies?.weapons || []),
        ...(cls?.proficiencies?.weapons || []),
        ...(subclass?.proficiencies?.weapons || [])
    ]);
    char.proficiencies = { armor: Array.from(armorProfs), weapons: Array.from(weaponProfs) };

    char.resources = [];
    const hasChosenFeat = Boolean(selectedFeat && selectedFeat.name);
    (race?.traits || []).filter(t => !(hasChosenFeat && t.category === 'feat')).forEach(t => pushFeatureResourceIfMissing(char, t, race.source, 'species'));
    (subrace?.traits || []).filter(t => !(hasChosenFeat && t.category === 'feat')).forEach(t => pushFeatureResourceIfMissing(char, t, race?.source, 'species'));
    if (hasChosenFeat) applyFeatToCharacter(char, selectedFeat, selectedFeat.chosenAbility || null, { skipHpRetro: true });
    (cls?.featuresByLevel?.[1] || []).filter(f => !(selectedFightingStyle && isGenericFightingStyleFeature(f))).forEach(f => pushFeatureResourceIfMissing(char, f, cls.source, 'class'));
    if (selectedFightingStyle) applyFightingStyleToCharacter(char, selectedFightingStyle, cls?.source || 'PHB');
    if (subclass) {
        if (subclass.defenses) appendDefenseText(char, subclass.defenses);
        (subclass.featuresByLevel?.[1] || []).forEach(f =>
            pushFeatureResourceIfMissing(char, f, `${subclass.source || cls?.source || 'PHB'} • ${subclass.name}`, 'class')
        );
    }
    if (background?.feature) pushFeatureResourceIfMissing(char, background.feature, `Antecedente: ${background.name}`, 'class');

    const conMod = calcMod(char.scores.con);
    const hitDie = cls?.hitDie || 8;
    const hasTough = hasResourceMatch(char, { featId: 'feat_tough', names: ['robusto', 'tough'] });
    const hpBonus = (race?.hpPerLevelBonus || 0) + (subrace?.hpPerLevelBonus || 0) + (subclass?.hpPerLevelBonus || 0) + (hasTough ? 2 : 0);
    const maxHp = Math.max(1, hitDie + conMod + hpBonus);
    char.hpMax = maxHp;
    char.hpCurrent = maxHp;
    char.currency = { pl: 0, po: parseBackgroundGold(background), pp: 0, pc: 0 };

    const itemMap = new Map(officialItems.map(it => [it.id, it]));
    let hasEquippedArmor = false;
    let hasEquippedShield = false;
    selectedEquipmentIds.forEach((itemId, idx) => {
        const baseItem = itemMap.get(itemId);
        if (!baseItem) return;
        const instance = {
            ...structuredClone(baseItem),
            instanceId: 'inv_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 6),
            qty: Math.max(1, parseInt(baseItem.defaultQty, 10) || 1),
            equipped: false,
            attuned: false,
            proficient: true
        };
        if (instance.chargesMax > 0) instance.chargesCurrent = instance.chargesMax;
        if (instance.type === 'armor' && !hasEquippedArmor) { instance.equipped = true; hasEquippedArmor = true; }
        else if (instance.type === 'shield' && !hasEquippedShield) { instance.equipped = true; hasEquippedShield = true; }
        else if (instance.type === 'weapon') instance.equipped = true;
        char.inventory.push(instance);
    });
    ensureInventoryState(char, officialItems);

    const langs = [...(race?.languages || []), ...(background?.languages || [])];
    const tools = [cls?.proficiencies?.tools, background?.tools].filter(Boolean);
    const profLangParts = [];
    if (langs.length) profLangParts.push(`Idiomas: ${langs.join(', ')}`);
    if (tools.length) profLangParts.push(`Ferramentas: ${tools.join(' | ')}`);
    if (profLangParts.length) char.texts['prof-lang'] = profLangParts.join('\n');

    const notesParts = [];
    if (subclass) notesParts.push(`${cls?.subclassLabel || 'Subclasse'}: ${subclass.name}`);
    if (background) notesParts.push(`Antecedente: ${background.name}`);
    if (size || race?.size) notesParts.push(`Tamanho: ${size || race.size}`);
    if (cls?.startingNotes) notesParts.push(`Equipamento de Classe: ${cls.startingNotes}`);
    if (background?.equipmentNotes) notesParts.push(`Equipamento de Antecedente: ${background.equipmentNotes}`);
    if (notesParts.length) char.texts['notes-general'] = notesParts.join('\n');

    const classCantripIds = [...(cls?.fixedCantrips || []), ...(subclass?.fixedCantrips || []), ...(Array.isArray(selectedClassCantrips) ? selectedClassCantrips : [])];
    const racialSpellIds = [...(race?.racialSpellcasting?.fixedCantrips || []), ...(subrace?.racialSpellcasting?.fixedCantrips || []), ...(race?.racialSpellcasting?.fixedSpells || []), ...(subrace?.racialSpellcasting?.fixedSpells || []), ...selectedRacialSpells];
    const subclassSpellIds = subclass?.spellsByLevel?.[1] || [];
    const spellProfile = getSpellcastingProfile(cls?.name, 1, subclass?.name || '', char);
    const racialAbility = subrace?.racialSpellcasting?.ability || race?.racialSpellcasting?.ability || null;

    if (classCantripIds.length > 0 || racialSpellIds.length > 0 || subclassSpellIds.length > 0 || spellProfile.casterType !== 'none') {
        const defaultAbility = spellProfile.casterType !== 'none' ? spellProfile.ability : (racialAbility || 'int');
        const slotsObj = {};
        for (let lvl = 1; lvl <= 9; lvl++) slotsObj[lvl] = { max: spellProfile.slots[lvl] || 0, used: 0 };
        char.spellcasting = { ability: defaultAbility, manualAbility: false, manualSlots: false, concentration: null, slots: slotsObj, spells: [] };

        const spellMap = new Map(officialSpells.map(s => [s.id, s]));
        const addedSpellIds = new Set();
        const raceOriginLabel = subrace ? subrace.name : (race?.name || 'Raça');
        const classOriginLabel = cls?.name || 'Classe';

        racialSpellIds.forEach(spId => {
            if (!spId || addedSpellIds.has(spId)) return;
            const baseSpell = spellMap.get(spId);
            if (!baseSpell) return;
            addedSpellIds.add(spId);
            char.spellcasting.spells.push({ ...baseSpell, source: `${baseSpell.source || 'PHB'} • ${raceOriginLabel}`, status: 'always' });
        });
        subclassSpellIds.forEach(spId => {
            if (!spId || addedSpellIds.has(spId)) return;
            const baseSpell = spellMap.get(spId);
            if (!baseSpell) return;
            addedSpellIds.add(spId);
            char.spellcasting.spells.push({ ...baseSpell, source: `${baseSpell.source || 'PHB'} • ${subclass.name}`, status: 'always' });
        });
        classCantripIds.forEach(spId => {
            if (!spId || addedSpellIds.has(spId)) return;
            const baseSpell = spellMap.get(spId);
            if (!baseSpell || (parseInt(baseSpell.level, 10) || 0) !== 0) return;
            addedSpellIds.add(spId);
            char.spellcasting.spells.push({ ...baseSpell, source: `${baseSpell.source || 'PHB'} • ${classOriginLabel}`, status: 'known' });
        });
    }

    ensureCombatState(char);
    return char;
}

export function getCantripMultiplier(level = 1) {
    const lvl = Math.max(1, parseInt(level, 10) || 1);
    if (lvl >= 17) return 4;
    if (lvl >= 11) return 3;
    if (lvl >= 5) return 2;
    return 1;
}

const NO_SCALE_CANTRIPS = new Set(['sp_guidance', 'sp_resistance', 'sp_shillelagh', 'sp_magic_stone']);

const UPCAST_RULES = {
    sp_armor_of_agathys: { type: 'flat', perSlot: 5 },
    sp_burning_hands: { type: 'dice', perSlot: 1 },
    sp_chromatic_orb: { type: 'dice', perSlot: 1 },
    sp_cure_wounds: { type: 'dice', perSlot: 1 },
    sp_dissonant_whispers: { type: 'dice', perSlot: 1 },
    sp_ensnaring_strike: { type: 'dice', perSlot: 1 },
    sp_guiding_bolt: { type: 'dice', perSlot: 1 },
    sp_healing_word: { type: 'dice', perSlot: 1 },
    sp_hellish_rebuke: { type: 'dice', perSlot: 1 },
    sp_magic_missile: { type: 'dice', perSlot: 1, alsoFlat: 1 },
    sp_sleep: { type: 'dice', perSlot: 2 },
    sp_thunderwave: { type: 'dice', perSlot: 1 },
    sp_absorb_elements: { type: 'dice', perSlot: 1 },
    sp_ice_knife: { type: 'dice', perSlot: 1, diceIdx: 1 },
    sp_tashas_caustic_brew: { type: 'dice', perSlot: 2 },
    sp_arms_of_hadar: { type: 'dice', perSlot: 1 },
    sp_color_spray: { type: 'dice', perSlot: 2 },
    sp_create_or_destroy_water: { type: 'flat', perSlot: 10 },
    sp_false_life: { type: 'flat', perSlot: 5 },
    sp_fog_cloud: { type: 'flat', perSlot: 20 },
    sp_hail_of_thorns: { type: 'dice', perSlot: 1, maxCount: 6 },
    sp_inflict_wounds: { type: 'dice', perSlot: 1 },
    sp_ray_of_sickness: { type: 'dice', perSlot: 1 },
    sp_searing_smite: { type: 'dice', perSlot: 1 },
    sp_witch_bolt: { type: 'dice', perSlot: 1 },
    sp_catapult: { type: 'dice', perSlot: 1 },
    sp_chaos_bolt: { type: 'dice', perSlot: 1, diceIdx: 1 },
    sp_earth_tremor: { type: 'dice', perSlot: 1 },
    sp_aid: { type: 'flat', perSlot: 5 },
    sp_flaming_sphere: { type: 'dice', perSlot: 1 },
    sp_heat_metal: { type: 'dice', perSlot: 1 },
    sp_moonbeam: { type: 'dice', perSlot: 1 },
    sp_scorching_ray: { type: 'count', perSlot: 1 },
    sp_shatter: { type: 'dice', perSlot: 1 },
    sp_spiritual_weapon: { type: 'dice', perSlot: 1, step: 2 },
    sp_dragons_breath: { type: 'dice', perSlot: 1 },
    sp_healing_spirit: { type: 'dice', perSlot: 1 },
    sp_shadow_blade: { type: 'shadow_blade' },
    sp_branding_smite: { type: 'dice', perSlot: 1 },
    sp_cloud_of_daggers: { type: 'dice', perSlot: 2 },
    sp_cordon_of_arrows: { type: 'count', perSlot: 2 },
    sp_flame_blade: { type: 'dice', perSlot: 1, step: 2 },
    sp_magic_weapon: { type: 'magic_weapon' },
    sp_melfs_acid_arrow: { type: 'multi_dice', indices: [0, 1], perSlot: 1 },
    sp_prayer_of_healing: { type: 'dice', perSlot: 1 },
    sp_aganazzars_scorcher: { type: 'dice', perSlot: 1 },
    sp_dust_devil: { type: 'dice', perSlot: 1 },
    sp_mind_spike: { type: 'dice', perSlot: 1 },
    sp_snillocs_snowball_swarm: { type: 'dice', perSlot: 1 },
    sp_call_lightning: { type: 'dice', perSlot: 1 },
    sp_fireball: { type: 'dice', perSlot: 1 },
    sp_lightning_bolt: { type: 'dice', perSlot: 1 },
    sp_mass_healing_word: { type: 'dice', perSlot: 1 },
    sp_spirit_guardians: { type: 'dice', perSlot: 1 },
    sp_life_transference: { type: 'dice', perSlot: 1 },
    sp_spirit_shroud: { type: 'dice', perSlot: 1, step: 2 },
    sp_elemental_weapon: { type: 'elemental_weapon' },
    sp_glyph_of_warding: { type: 'dice', perSlot: 1 },
    sp_lightning_arrow: { type: 'multi_dice', indices: [0, 1], perSlot: 1 },
    sp_erupting_earth: { type: 'dice', perSlot: 1 },
    sp_flame_arrows: { type: 'count', perSlot: 2 },
    sp_melfs_minute_meteors: { type: 'count', perSlot: 2 },
    sp_thunder_step: { type: 'dice', perSlot: 1 },
    sp_blight: { type: 'dice', perSlot: 1 },
    sp_ice_storm: { type: 'dice', perSlot: 1, diceIdx: 0 },
    sp_phantasmal_killer: { type: 'dice', perSlot: 1 },
    sp_wall_of_fire: { type: 'dice', perSlot: 1 },
    sp_storm_sphere: { type: 'multi_dice', indices: [0, 1], perSlot: 1 },
    sp_vitriolic_sphere: { type: 'dice', perSlot: 2, diceIdx: 0 },
    sp_bigbys_hand: { type: 'dice', perSlot: 2 },
    sp_cloudkill: { type: 'dice', perSlot: 1 },
    sp_cone_of_cold: { type: 'dice', perSlot: 1 },
    sp_flame_strike: { type: 'dice', perSlot: 1, diceIdx: 0 },
    sp_insect_plague: { type: 'dice', perSlot: 1 },
    sp_mass_cure_wounds: { type: 'dice', perSlot: 1 },
    sp_enervation: { type: 'dice', perSlot: 1 },
    sp_wall_of_light: { type: 'dice', perSlot: 1 },
    sp_chain_lightning: { type: 'count', perSlot: 1 },
    sp_circle_of_death: { type: 'dice', perSlot: 2 },
    sp_disintegrate: { type: 'dice', perSlot: 3 },
    sp_heal: { type: 'flat', perSlot: 10 },
    sp_otilukes_freezing_sphere: { type: 'dice', perSlot: 1 },
    sp_wall_of_ice: { type: 'multi_dice', indices: [0, 1], perSlot: 2 },
    sp_wall_of_thorns: { type: 'dice', perSlot: 1 },
    sp_delayed_blast_fireball: { type: 'dice', perSlot: 1 },
    sp_crown_of_stars: { type: 'count', perSlot: 2 }
};

function scaleNthDice(text, diceIdx, addCount, maxCount = null) {
    if (!addCount) return text;
    let currentIdx = 0;
    return String(text).replace(/\b(\d+)d(\d+)\b/gi, (match, countStr, sides) => {
        if (currentIdx++ !== diceIdx) return match;
        const base = parseInt(countStr, 10) || 1;
        let next = base + addCount;
        if (maxCount !== null) next = Math.min(maxCount, next);
        return `${next}d${sides}`;
    });
}

function addFlatValue(text, addVal) {
    if (!addVal) return text;
    const str = String(text);
    if (/\d+d\d+\s*\+\s*\d+/i.test(str)) {
        return str.replace(/(\d+d\d+\s*\+\s*)(\d+)/i, (_, prefix, num) => `${prefix}${parseInt(num, 10) + addVal}`);
    }
    return str.replace(/([+-]?)(\d+)/, (_, sign, num) => `${sign}${parseInt(num, 10) + addVal}`);
}

function scaleCountTag(text, addCount) {
    if (!addCount) return text;
    return String(text).replace(/(\(×)(\d+)(\))/, (_, pre, num, post) => `${pre}${parseInt(num, 10) + addCount}${post}`);
}

export function getScaledSpellEffect(spell, charLevel = 1, castLevel = null) {
    const rawEffect = String(spell?.effect || '');
    if (!rawEffect) return '';

    const baseLevel = parseInt(spell?.level, 10) || 0;
    const effCastLevel = castLevel !== null && castLevel !== undefined
        ? (parseInt(castLevel, 10) || 0)
        : baseLevel;

    if (baseLevel === 0) {
        const mult = getCantripMultiplier(charLevel);
        if (mult <= 1 || NO_SCALE_CANTRIPS.has(spell.id)) return rawEffect;
        if (spell.id === 'sp_eldritch_blast') return `${rawEffect} (×${mult})`;
        const isOffensive = spell.hitType === 'attack' || spell.hitType === 'save';
        if (!isOffensive || !/\b\d+d\d+\b/i.test(rawEffect)) return rawEffect;
        return rawEffect.replace(/\b(\d+)d(\d+)\b/i, (_, countStr, sides) => `${(parseInt(countStr, 10) || 1) * mult}d${sides}`);
    }

    const diff = effCastLevel - baseLevel;
    if (diff <= 0 || !spell?.upcast) return rawEffect;

    const rule = UPCAST_RULES[spell.id];
    if (!rule) {
        if (/\b\d+d\d+\b/i.test(rawEffect) && !/(buff|debuff)/i.test(rawEffect)) {
            return scaleNthDice(rawEffect, 0, diff);
        }
        return rawEffect;
    }

    if (rule.type === 'none') return rawEffect;
    if (rule.type === 'dice') {
        const steps = rule.step ? Math.floor(diff / rule.step) : diff;
        if (steps <= 0) return rawEffect;
        let out = scaleNthDice(rawEffect, rule.diceIdx ?? 0, steps * (rule.perSlot || 1), rule.maxCount ?? null);
        if (rule.alsoFlat) out = addFlatValue(out, steps * rule.alsoFlat);
        return out;
    }
    if (rule.type === 'multi_dice') {
        const steps = rule.step ? Math.floor(diff / rule.step) : diff;
        if (steps <= 0) return rawEffect;
        let out = rawEffect;
        (rule.indices || [0]).forEach(idx => { out = scaleNthDice(out, idx, steps * (rule.perSlot || 1)); });
        return out;
    }
    if (rule.type === 'flat') return addFlatValue(rawEffect, diff * (rule.perSlot || 1));
    if (rule.type === 'count') return scaleCountTag(rawEffect, diff * (rule.perSlot || 1));
    if (rule.type === 'shadow_blade') {
        const dice = effCastLevel >= 7 ? 5 : effCastLevel >= 5 ? 4 : effCastLevel >= 3 ? 3 : 2;
        return rawEffect.replace(/\b\d+d8\b/i, `${dice}d8`);
    }
    if (rule.type === 'magic_weapon') {
        const bonus = effCastLevel >= 6 ? 3 : effCastLevel >= 4 ? 2 : 1;
        return rawEffect.replace(/\+\d+/, `+${bonus}`);
    }
    if (rule.type === 'elemental_weapon') {
        const tier = effCastLevel >= 7 ? 3 : effCastLevel >= 5 ? 2 : 1;
        return `+${tier} Atq / +${tier}d4 Elem.`;
    }
    return rawEffect;
}

const HEALING_SPELLS = new Set([
    'sp_cure_wounds',
    'sp_healing_word',
    'sp_prayer_of_healing',
    'sp_mass_healing_word',
    'sp_mass_cure_wounds',
    'sp_aura_of_vitality'
]);

export function getSpellHealingAndDamageMod(c, sp, castLevel = 0) {
    const scAbility = c?.spellcasting?.ability || 'int';
    const spellMod = calcMod(c?.scores?.[scAbility] ?? 10);
    const baseLvl = parseInt(sp?.level, 10) || 0;
    const effCastLvl = Math.max(baseLvl, parseInt(castLevel, 10) || baseLvl);

    const isLifeCleric = getClassLevel(c, ['clerigo', 'cleric']) >= 1 && isSubclassMatch(c, ['vida', 'life']);
    const isEvoker10 = getClassLevel(c, ['mago', 'wizard']) >= 10 && isSubclassMatch(c, ['evocacao', 'evocation']);
    const isDraconic6 = getClassLevel(c, ['feiticeiro', 'sorcerer']) >= 6 && isSubclassMatch(c, ['draconica', 'draconic']);
    const hasAgonizing = hasResourceMatch(c, { names: ['rajada agonizante', 'agonizing blast'] });
    const hasPotentSpell = getClassLevel(c, ['clerigo', 'cleric']) >= 8 && isSubclassMatch(c, ['conjuracao poderosa', 'potent spellcasting', 'luz', 'light', 'arcana', 'knowledge', 'trapaça', 'trickery', 'grave', 'sepultura']);

    let healBonus = 0;
    const healReasons = [];

    if (HEALING_SPELLS.has(sp?.id)) {
        if (sp.id !== 'sp_aura_of_vitality') {
            healBonus += spellMod;
            healReasons.push(`${STAT_SHORT_PT[scAbility]} (${fmtMod(spellMod)})`);
        }
        if (isLifeCleric && baseLvl >= 1) {
            const lifeBonus = 2 + effCastLvl;
            healBonus += lifeBonus;
            healReasons.push(`Discípulo da Vida (+${lifeBonus})`);
        }
    }

    let dmgBonus = 0;
    const dmgReasons = [];

    if (sp?.id === 'sp_eldritch_blast' && hasAgonizing) {
        const chaMod = calcMod(c?.scores?.cha);
        dmgBonus += chaMod;
        dmgReasons.push(`Rajada Agonizante (${fmtMod(chaMod)})`);
    } else if (baseLvl === 0 && hasPotentSpell && sp?.hitType === 'save') {
        const wisMod = calcMod(c?.scores?.wis);
        dmgBonus += wisMod;
        dmgReasons.push(`Conjuração Poderosa (${fmtMod(wisMod)})`);
    } else if (isEvoker10 && sp?.school === 'Evocação' && baseLvl > 0) {
        const intMod = calcMod(c?.scores?.int);
        dmgBonus += intMod;
        dmgReasons.push(`Esculpidor de Magias (${fmtMod(intMod)})`);
    } else if (isDraconic6 && baseLvl > 0) {
        const chosenEl = normalizeKey(c?.choices?.elementalAdept?.[0] || '');
        const effStr = normalizeKey(sp?.effect || '');
        if (chosenEl && effStr.includes(chosenEl)) {
            const chaMod = calcMod(c?.scores?.cha);
            dmgBonus += chaMod;
            dmgReasons.push(`Afinidade Elemental (${fmtMod(chaMod)})`);
        }
    }

    return { healBonus, healReasons, dmgBonus, dmgReasons };
}

export function applyBonusToDiceFormula(formula, bonus = 0) {
    const clean = String(formula || '').replace(/\s+/g, '');
    if (!clean || !bonus) return clean;
    const tailMatch = clean.match(/([+-])(\d+)$/);
    if (tailMatch) {
        const curFlat = parseInt(tailMatch[1] + tailMatch[2], 10) || 0;
        const nextFlat = curFlat + bonus;
        const prefix = clean.slice(0, tailMatch.index);
        return nextFlat === 0 ? prefix : `${prefix}${fmtMod(nextFlat)}`;
    }
    return `${clean}${fmtMod(bonus)}`;
}

export const XP_TABLE = [
    0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000
];

export function ensureXpState(c) {
    const lvl = getTotalLevel(c);
    if (typeof c.xp !== 'number' || Number.isNaN(c.xp)) c.xp = XP_TABLE[lvl - 1] || 0;
    c.xp = Math.max(0, Math.floor(c.xp));
    return c.xp;
}

export function getXpProgress(c) {
    const level = getTotalLevel(c);
    const xp = ensureXpState(c);
    const isMaxLevel = level >= 20;
    const currentFloor = XP_TABLE[level - 1] || 0;
    const nextThreshold = isMaxLevel ? XP_TABLE[19] : XP_TABLE[level];
    const remaining = isMaxLevel ? 0 : Math.max(0, nextThreshold - xp);
    const canLevelUp = !isMaxLevel && xp >= nextThreshold;
    let percent = 100;
    if (!isMaxLevel) {
        const span = Math.max(1, nextThreshold - currentFloor);
        percent = Math.min(100, Math.max(0, Math.round((Math.max(0, xp - currentFloor) / span) * 100)));
    }
    return { level, nextLevel: isMaxLevel ? 20 : level + 1, xp, currentFloor, nextThreshold, remaining, percent, canLevelUp, isMaxLevel };
}

export function isAsiLevel(charClass = '', targetLevel = 1) {
    const lvl = parseInt(targetLevel, 10) || 1;
    const cls = normalizeKey(charClass);
    if ([4, 8, 12, 16, 19].includes(lvl)) return true;
    if ((cls.includes('guerreiro') || cls.includes('fighter')) && (lvl === 6 || lvl === 14)) return true;
    if ((/(^|[^a-z])ladino([^a-z]|$)/.test(cls) || /(^|[^a-z])rogue([^a-z]|$)/.test(cls)) && lvl === 10) return true;
    return false;
}

export function getFixedHpGain(hitDie = 8) {
    return Math.floor((parseInt(hitDie, 10) || 8) / 2) + 1;
}

export function getPerLevelHpBonus(c, officialClasses = [], explicitSubclassId = null) {
    let bonus = 0;
    const race = normalizeKey(c?.race || '');
    if (race.includes('colina') || race.includes('hill')) bonus += 1;
    const { matchedSubclass } = findClassAndSubclass(c, officialClasses, explicitSubclassId);
    if (matchedSubclass?.hpPerLevelBonus) bonus += matchedSubclass.hpPerLevelBonus;
    if (hasResourceMatch(c, { featId: 'feat_tough', names: ['robusto', 'tough'] })) bonus += 2;
    return bonus;
}

export function getLevelUpPreview(c, officialClasses = [], selectedSubclassId = null, targetClassId = null) {
    const list = ensureClassesState(c);
    const oldLevel = getTotalLevel(c);
    const nextLevel = Math.min(20, oldLevel + 1);

    const activeEntry = targetClassId
        ? (list.find(e => e.classId === targetClassId) || null)
        : list[0];

    const chosenClassObj = targetClassId
        ? (officialClasses.find(cl => cl.id === targetClassId) || null)
        : (officialClasses.find(cl => cl.id === activeEntry?.classId || normalizeKey(cl.name) === normalizeKey(activeEntry?.name)) || null);

    const targetClassName = chosenClassObj?.name || activeEntry?.name || c?.charClass || 'Guerreiro';
    const classNextLvl = (activeEntry?.level || 0) + 1;
    const isNewMulticlass = !activeEntry && Boolean(chosenClassObj);

    const hitDie = chosenClassObj?.hitDie || activeEntry?.hitDie || getHitDieSize(targetClassName);
    const fixedDieVal = getFixedHpGain(hitDie);
    const conMod = calcMod(c?.scores?.con);

    const oldProf = calcProfBonus(oldLevel);
    const newProf = calcProfBonus(nextLevel);
    const profIncreased = newProf > oldProf;

    const subLookupChar = {
        ...c,
        charClass: targetClassName,
        subclassId: activeEntry?.subclassId || '',
        subclass: activeEntry?.subclass || ''
    };
    const { matchedClass, matchedSubclass } = findClassAndSubclass(subLookupChar, officialClasses, selectedSubclassId);
    const hasSubAlready = Boolean(activeEntry?.subclassId || activeEntry?.subclass);
    const needsSubclass = Boolean(
        matchedClass &&
        Array.isArray(matchedClass.subclasses) &&
        matchedClass.subclasses.length > 0 &&
        classNextLvl >= (matchedClass.subclassLevel || 3) &&
        !hasSubAlready
    );

    const effectiveSubclass = matchedSubclass || (needsSubclass ? matchedClass.subclasses[0] : null);
    const subNameForSlots = effectiveSubclass?.name || activeEntry?.subclass || '';
    const subKeyForCantrips = `${effectiveSubclass?.name || activeEntry?.subclass || ''} ${effectiveSubclass?.id || activeEntry?.subclassId || ''}`;
    const extraPerLevel = getPerLevelHpBonus(c, officialClasses, effectiveSubclass?.id || null);

    const oldSlots = getSpellcastingProfile(c?.charClass, oldLevel, c?.subclass || '', c).slots;
    const simClassesNext = list.map(e => e.classId === (chosenClassObj?.id || activeEntry?.classId) ? { ...e, level: classNextLvl, subclass: subNameForSlots } : { ...e });
    if (isNewMulticlass) {
        simClassesNext.push({ classId: chosenClassObj.id, name: chosenClassObj.name, level: 1, subclass: subNameForSlots, hitDie });
    }
    const newSlots = getSpellcastingProfile(targetClassName, nextLevel, subNameForSlots, { ...c, classes: simClassesNext }).slots;

    const slotChanges = [];
    for (let lvl = 1; lvl <= 9; lvl++) {
        if ((newSlots[lvl] || 0) !== (oldSlots[lvl] || 0)) {
            slotChanges.push({ circle: lvl, from: oldSlots[lvl] || 0, to: newSlots[lvl] || 0 });
        }
    }

    const oldCantripLimit = getCantripsLimit({ charClass: targetClassName, subclass: activeEntry?.subclass || '', subclassId: activeEntry?.subclassId || '' }, Math.max(0, classNextLvl - 1), `${activeEntry?.subclass || ''} ${activeEntry?.subclassId || ''}`);
    const newCantripLimit = getCantripsLimit({ charClass: targetClassName, subclass: subNameForSlots, subclassId: effectiveSubclass?.id || '' }, classNextLvl, subKeyForCantrips);
    const newCantripsCount = Math.max(0, newCantripLimit - oldCantripLimit);
    const cantripSpellListId = getClassSpellListId(targetClassName, subKeyForCantrips);

    const newClassFeatures = matchedClass?.featuresByLevel?.[classNextLvl] || [];
    const newSubclassFeatures = [];
    const newSubclassSpells = [];
    if (effectiveSubclass) {
        const startLvl = needsSubclass ? 1 : classNextLvl;
        for (let lvl = startLvl; lvl <= classNextLvl; lvl++) {
            (effectiveSubclass.featuresByLevel?.[lvl] || []).forEach(f => newSubclassFeatures.push(f));
            (effectiveSubclass.spellsByLevel?.[lvl] || []).forEach(s => newSubclassSpells.push(s));
        }
    }

    const clsKey = normalizeKey(targetClassName);
    const subKey = normalizeKey(subKeyForCantrips);
    const extraAttackNote = (() => {
        if ((clsKey.includes('guerreiro') || clsKey.includes('fighter')) && [5, 11, 20].includes(classNextLvl)) {
            return `Ataque Extra (${classNextLvl === 20 ? 4 : classNextLvl === 11 ? 3 : 2} ataques por ação)`;
        }
        const martials = ['paladino', 'paladin', 'barbaro', 'barbarian', 'patrulheiro', 'ranger', 'monge', 'monk'];
        if (martials.some(m => clsKey.includes(m)) && classNextLvl === 5) return 'Ataque Extra (2 ataques por ação)';
        if ((subKey.includes('armeiro') || subKey.includes('armorer') || subKey.includes('ferreiro de batalha') || subKey.includes('battle_smith')) && classNextLvl === 5) return 'Ataque Extra (2 ataques por ação)';
        if ((subKey.includes('valor') || subKey.includes('espadas') || subKey.includes('swords') || subKey.includes('cantores da lamina') || subKey.includes('bladesinging')) && classNextLvl === 6) return 'Ataque Extra (2 ataques por ação)';
        return '';
    })();

    const fsGrant = getFightingStyleGrant(targetClassName, classNextLvl, subKeyForCantrips);
    const ownedStyles = getOwnedFightingStyles(c);
    const fightingStyleOptions = fsGrant ? fsGrant.options.filter(opt => !ownedStyles.includes(opt.id)) : [];
    const needsFightingStyle = Boolean(fsGrant && fightingStyleOptions.length > 0);

    const multiclassProfs = isNewMulticlass && chosenClassObj?.id
        ? (MULTICLASS_PROFICIENCIES[chosenClassObj.id] || { armor: [], weapons: [] })
        : { armor: [], weapons: [] };

    return {
        oldLevel, nextLevel, hitDie, fixedDieVal, conMod, extraPerLevel,
        oldProf, newProf, profIncreased, slotChanges,
        oldCantripLimit, newCantripLimit, newCantripsCount, cantripSpellListId,
        newClassFeatures, newSubclassFeatures, newSubclassSpells, extraAttackNote,
        grantsAsi: isAsiLevel(targetClassName, classNextLvl),
        needsSubclass,
        subclassLabel: matchedClass?.subclassLabel || 'Subclasse',
        availableSubclasses: needsSubclass ? (matchedClass?.subclasses || []) : [],
        activeSubclass: effectiveSubclass,
        needsFightingStyle,
        fightingStyleLabel: fsGrant?.label || 'Estilo de Luta',
        fightingStyleOptions,
        targetClassId: chosenClassObj?.id || activeEntry?.classId || 'fighter',
        targetClassName,
        classNextLvl,
        isNewMulticlass,
        multiclassProfs
    };
}

export function applyLevelUp(c, options = {}, officialClasses = [], officialSpells = []) {
    const list = ensureClassesState(c);
    const oldLevel = getTotalLevel(c);
    if (oldLevel >= 20) return null;
    const nextLevel = oldLevel + 1;
    const oldConMod = calcMod(c.scores?.con);

    const {
        hpMode = 'fixed',
        rolledDie = null,
        asiChoice = null,
        subclassId = null,
        selectedCantrips = [],
        fightingStyleId = '',
        targetClassId = null
    } = options;

    let entry = targetClassId ? list.find(e => e.classId === targetClassId) : list[0];
    const chosenClassObj = targetClassId
        ? (officialClasses.find(cl => cl.id === targetClassId) || null)
        : (officialClasses.find(cl => cl.id === entry?.classId || normalizeKey(cl.name) === normalizeKey(entry?.name)) || null);

    let isNewMulticlass = false;
    if (!entry && chosenClassObj) {
        isNewMulticlass = true;
        entry = {
            classId: chosenClassObj.id,
            name: chosenClassObj.name,
            level: 0,
            subclassId: '',
            subclass: '',
            hitDie: chosenClassObj.hitDie || 8
        };
        list.push(entry);
    }

    const classNextLvl = (entry?.level || 0) + 1;
    const hitDie = chosenClassObj?.hitDie || entry?.hitDie || getHitDieSize(entry?.name);
    const alreadyHadTough = hasResourceMatch(c, { featId: 'feat_tough', names: ['robusto', 'tough'] });

    if (isNewMulticlass && chosenClassObj?.id) {
        const mcProfs = MULTICLASS_PROFICIENCIES[chosenClassObj.id];
        if (mcProfs) {
            if (!c.proficiencies) c.proficiencies = { armor: [], weapons: [] };
            (mcProfs.armor || []).forEach(a => { if (!c.proficiencies.armor.includes(a)) c.proficiencies.armor.push(a); });
            (mcProfs.weapons || []).forEach(w => { if (!c.proficiencies.weapons.includes(w)) c.proficiencies.weapons.push(w); });
        }
    }

    const hadSubclassBefore = Boolean(entry?.subclassId || entry?.subclass);
    const { matchedClass, matchedSubclass } = findClassAndSubclass({ ...c, charClass: chosenClassObj?.name || entry?.name }, officialClasses, subclassId);

    let subRetroHp = 0;
    if (matchedSubclass && entry) {
        entry.subclass = matchedSubclass.name;
        entry.subclassId = matchedSubclass.id;
        if (!hadSubclassBefore) {
            if (!c.proficiencies) c.proficiencies = { armor: [], weapons: [] };
            (matchedSubclass.proficiencies?.armor || []).forEach(a => { if (!c.proficiencies.armor.includes(a)) c.proficiencies.armor.push(a); });
            (matchedSubclass.proficiencies?.weapons || []).forEach(w => { if (!c.proficiencies.weapons.includes(w)) c.proficiencies.weapons.push(w); });
            if (matchedSubclass.defenses) appendDefenseText(c, matchedSubclass.defenses);
            if (matchedSubclass.hpPerLevelBonus) subRetroHp = matchedSubclass.hpPerLevelBonus * oldLevel;
        }
    }

    let pickedToughNow = false;
    if (isAsiLevel(chosenClassObj?.name || entry?.name, classNextLvl) && asiChoice) {
        if (asiChoice.type === 'asi' && Array.isArray(asiChoice.abilities)) {
            asiChoice.abilities.slice(0, 2).forEach(ab => {
                if (ab && c.scores && ab in c.scores) {
                    c.scores[ab] = Math.min(20, (parseInt(c.scores[ab], 10) || 10) + 1);
                }
            });
        } else if (asiChoice.type === 'feat' && asiChoice.feat?.name) {
            const f = asiChoice.feat;
            applyFeatToCharacter(c, f, asiChoice.ability || null, { skipHpRetro: true });
            const fName = String(f.name).toLowerCase();
            if (!alreadyHadTough && (f.id === 'feat_tough' || f.bonuses?.hpPerLevel === 2 || fName === 'robusto' || fName === 'tough')) {
                pickedToughNow = true;
            }
        }
    }

    const classFeats = matchedClass?.featuresByLevel?.[classNextLvl] || [];
    if (classFeats.some(f => f.primalChampion) && c.scores) {
        c.scores.str = Math.min(24, (parseInt(c.scores.str, 10) || 10) + 4);
        c.scores.con = Math.min(24, (parseInt(c.scores.con, 10) || 10) + 4);
    }

    const newConMod = calcMod(c.scores?.con);
    const baseRoll = hpMode === 'roll' && rolledDie !== null
        ? Math.max(1, Math.min(hitDie, parseInt(rolledDie, 10) || 1))
        : getFixedHpGain(hitDie);

    const race = normalizeKey(c.race || '');
    const hillDwarfBonus = (race.includes('colina') || race.includes('hill')) ? 1 : 0;
    const subPerLevelBonus = matchedSubclass?.hpPerLevelBonus || 0;
    const toughPerLevel = alreadyHadTough ? 2 : 0;
    const toughRetro = pickedToughNow ? (2 * nextLevel) : 0;
    const conRetro = (newConMod - oldConMod) * oldLevel;

    const levelHpGain = Math.max(1, baseRoll + newConMod) + hillDwarfBonus + subPerLevelBonus + toughPerLevel;
    const totalHpGain = Math.max(1, levelHpGain + conRetro + toughRetro + subRetroHp);

    if (entry) entry.level = classNextLvl;
    c.level = nextLevel;
    c.charClass = list[0].name;
    c.subclass = list[0].subclass || '';
    c.subclassId = list[0].subclassId || '';

    c.hpMax = (parseInt(c.hpMax, 10) || 0) + totalHpGain;
    c.hpCurrent = (parseInt(c.hpCurrent, 10) || 0) + totalHpGain;

    ensureXpState(c);
    if (c.xp < XP_TABLE[nextLevel - 1]) c.xp = XP_TABLE[nextLevel - 1];

    classFeats
        .filter(feat => !(fightingStyleId && isGenericFightingStyleFeature(feat)))
        .forEach(feat => pushFeatureResourceIfMissing(c, feat, `${chosenClassObj?.name || entry?.name} • Nvl ${classNextLvl}`, 'class'));

    if (matchedSubclass) {
        const startLvl = !hadSubclassBefore ? 1 : classNextLvl;
        const levelsForSpells = [];
        for (let lvl = startLvl; lvl <= classNextLvl; lvl++) {
            levelsForSpells.push(lvl);
            const subFeats = (matchedSubclass.featuresByLevel?.[lvl] || [])
                .filter(feat => !(fightingStyleId && isGenericFightingStyleFeature(feat)));
            subFeats.forEach(feat =>
                pushFeatureResourceIfMissing(c, feat, `${matchedSubclass.source || matchedClass?.source || 'PHB'} • ${matchedSubclass.name}`, 'class')
            );
        }
        addSubclassSpellsForLevels(c, matchedSubclass, levelsForSpells, officialSpells);
    }

    if (fightingStyleId) {
        const isFromSub = matchedSubclass && (matchedSubclass.id === 'champion' || matchedSubclass.id === 'swords');
        const fsSource = isFromSub
            ? `${matchedSubclass.source || matchedClass?.source || 'PHB'} • ${matchedSubclass.name}`
            : `${chosenClassObj?.name || entry?.name} • Nvl ${classNextLvl}`;
        applyFightingStyleToCharacter(c, fightingStyleId, fsSource);
    }

    if (Array.isArray(selectedCantrips) && selectedCantrips.length > 0) {
        ensureSpellcastingBox(c, matchedSubclass?.name || entry?.subclass || '');
        const spellMap = new Map((officialSpells || []).map(s => [s.id, s]));
        selectedCantrips.forEach(spId => {
            if (!spId) return;
            const baseSpell = spellMap.get(spId);
            if (!baseSpell || (parseInt(baseSpell.level, 10) || 0) !== 0) return;
            const alreadyExists = c.spellcasting.spells.some(
                s => s.id === spId || s.name.toLowerCase() === baseSpell.name.toLowerCase()
            );
            if (!alreadyExists) {
                c.spellcasting.spells.push({
                    ...baseSpell,
                    source: `${baseSpell.source || 'PHB'} • ${chosenClassObj?.name || entry?.name || 'Classe'}`,
                    status: 'known'
                });
            }
        });
    }

    ensureCombatState(c);
    return {
        newLevel: nextLevel,
        totalHpGain,
        baseRoll,
        conRetro,
        toughRetro,
        subclassName: matchedSubclass?.name || '',
        className: chosenClassObj?.name || entry?.name || ''
    };
}

export const SPELL_SCHOOLS = [
    'Abjuração',
    'Adivinhação',
    'Conjuração',
    'Encantamento',
    'Evocação',
    'Ilusão',
    'Necromancia',
    'Transmutação'
];

export function getSpellSchoolRestriction(char) {
    if (!char) return null;
    const list = Array.isArray(char.classes) && char.classes.length > 0
        ? char.classes
        : [{
            name: char.charClass || '',
            classId: resolveClassIdFromName(char.charClass || ''),
            level: parseInt(char.level, 10) || 1,
            subclass: char.subclass || '',
            subclassId: char.subclassId || ''
        }];

    let matched = null;
    for (const entry of list) {
        const sub = normalizeKey(`${entry.subclass || ''} ${entry.subclassId || ''}`);
        const lvl = Math.max(1, parseInt(entry.level, 10) || 1);
        if (lvl < 3) continue;

        if (sub.includes('trapaceiro arcano') || sub.includes('arcane trickster') || sub.includes('arcane_trickster')) {
            matched = {
                subclassId: 'arcane_trickster',
                subclassName: 'Trapaceiro Arcano',
                allowedSchools: ['Encantamento', 'Ilusão'],
                classLevel: lvl
            };
            break;
        }
        if (sub.includes('cavaleiro arcano') || sub.includes('eldritch knight') || sub.includes('eldritch_knight')) {
            matched = {
                subclassId: 'eldritch_knight',
                subclassName: 'Cavaleiro Arcano',
                allowedSchools: ['Abjuração', 'Evocação'],
                classLevel: lvl
            };
            break;
        }
    }

    if (!matched) return null;

    const lvl = matched.classLevel;
    const freeSlotsMax = lvl >= 20 ? 4 : lvl >= 14 ? 3 : lvl >= 8 ? 2 : 1;
    const allowedNorm = new Set(matched.allowedSchools.map(normalizeKey));

    const spells = Array.isArray(char.spellcasting?.spells) ? char.spellcasting.spells : [];
    const freeSlotsUsed = spells.filter(sp => {
        const spLvl = parseInt(sp.level, 10) || 0;
        if (spLvl <= 0 || sp.status === 'always') return false;
        const sch = normalizeKey(sp.school || '');
        return sch && !allowedNorm.has(sch);
    }).length;

    const hasOtherCasterClass = list.some(e => {
        const sub = normalizeKey(`${e.subclass || ''} ${e.subclassId || ''}`);
        const isThis = sub.includes(matched.subclassId) || sub.includes(normalizeKey(matched.subclassName));
        if (isThis) return false;
        return Boolean(getClassSpellListId(e.name, `${e.subclass || ''} ${e.subclassId || ''}`));
    });

    return {
        ...matched,
        freeSlotsMax,
        freeSlotsUsed,
        freeSlotsRemaining: Math.max(0, freeSlotsMax - freeSlotsUsed),
        isOverFreeLimit: !hasOtherCasterClass && freeSlotsUsed > freeSlotsMax,
        hasOtherCasterClass
    };
}

// ==========================================
// RECUPERAÇÃO ARCANA (MAGO) E RECUPERAÇÃO NATURAL (DRUIDA DA TERRA)
// ==========================================

export function ensureSpellRecoveryState(c) {
    if (!c) return { arcane: false, natural: false };
    if (!c.spellRecoveryUsed || typeof c.spellRecoveryUsed !== 'object') {
        c.spellRecoveryUsed = { arcane: false, natural: false };
    }
    c.spellRecoveryUsed.arcane = Boolean(c.spellRecoveryUsed.arcane);
    c.spellRecoveryUsed.natural = Boolean(c.spellRecoveryUsed.natural);
    return c.spellRecoveryUsed;
}

export function getShortRestSpellRecoveryOptions(c) {
    if (!c) return [];
    const recState = ensureSpellRecoveryState(c);
    const options = [];

    const wizardLvl = getClassLevel(c, ['mago', 'wizard']);
    if (wizardLvl >= 1) {
        const res = (c.resources || []).find(r => {
            const n = normalizeKey(r?.name || '');
            return n.includes('recuperacao arcana') || n.includes('arcane recovery');
        });
        const resUsed = Boolean(res && (parseInt(res.max, 10) || 0) > 0 && (parseInt(res.current, 10) || 0) <= 0);
        options.push({
            key: 'arcane',
            name: 'Recuperação Arcana',
            className: 'Mago',
            classLevel: wizardLvl,
            budget: Math.ceil(wizardLvl / 2),
            maxCircle: 5,
            used: Boolean(recState.arcane || resUsed)
        });
    }

    const druidLvl = getClassLevel(c, ['druida', 'druid']);
    const list = Array.isArray(c.classes) && c.classes.length > 0
        ? c.classes
        : [{ name: c.charClass || '', classId: resolveClassIdFromName(c.charClass || ''), subclass: c.subclass || '', subclassId: c.subclassId || '' }];
    const isLandDruid = druidLvl >= 2 && list.some(e => {
        const clsHay = `${normalizeKey(e.name)} ${normalizeKey(e.classId)}`;
        if (!clsHay.includes('druida') && !clsHay.includes('druid')) return false;
        const subHay = `${normalizeKey(e.subclass)} ${normalizeKey(e.subclassId)}`;
        return subHay.includes('terra') || subHay.includes('land');
    });

    if (isLandDruid) {
        const res = (c.resources || []).find(r => {
            const n = normalizeKey(r?.name || '');
            return n.includes('recuperacao natural') || n.includes('natural recovery');
        });
        const resUsed = Boolean(res && (parseInt(res.max, 10) || 0) > 0 && (parseInt(res.current, 10) || 0) <= 0);
        options.push({
            key: 'natural',
            name: 'Recuperação Natural',
            className: 'Druida (Círculo da Terra)',
            classLevel: druidLvl,
            budget: Math.ceil(druidLvl / 2),
            maxCircle: 5,
            used: Boolean(recState.natural || resUsed)
        });
    }

    return options;
}

export function applyShortRestSpellRecovery(c, recoveryKey, picks = {}) {
    const options = getShortRestSpellRecoveryOptions(c);
    const opt = options.find(o => o.key === recoveryKey);
    if (!opt) return { ok: false, reason: 'Personagem não possui esta habilidade.' };
    if (opt.used) return { ok: false, reason: `${opt.name} já foi usada hoje (recarrega no Descanso Longo).` };

    const slots = c?.spellcasting?.slots;
    if (!slots) return { ok: false, reason: 'Sem espaços de magia cadastrados.' };

    let totalLevels = 0;
    const validated = [];
    for (let lvl = 1; lvl <= opt.maxCircle; lvl++) {
        const qty = Math.max(0, Math.floor(parseInt(picks[lvl], 10) || 0));
        if (qty <= 0) continue;
        const usedNow = Math.max(0, parseInt(slots[lvl]?.used, 10) || 0);
        if (qty > usedNow) {
            return { ok: false, reason: `Você só tem ${usedNow} espaço(s) gasto(s) de ${lvl}º círculo.` };
        }
        totalLevels += lvl * qty;
        validated.push({ level: lvl, count: qty });
    }

    if (validated.length === 0) {
        return { ok: false, reason: 'Selecione ao menos 1 espaço de magia gasto (1º–5º círculo).' };
    }
    if (totalLevels > opt.budget) {
        return { ok: false, reason: `Soma dos círculos (${totalLevels}) excede o limite de ${opt.budget} nível(is).` };
    }

    validated.forEach(({ level, count }) => {
        slots[level].used = Math.max(0, (parseInt(slots[level].used, 10) || 0) - count);
    });

    const recState = ensureSpellRecoveryState(c);
    recState[recoveryKey] = true;

    (c.resources || []).forEach(r => {
        const n = normalizeKey(r?.name || '');
        const matchArcane = recoveryKey === 'arcane' && (n.includes('recuperacao arcana') || n.includes('arcane recovery'));
        const matchNatural = recoveryKey === 'natural' && (n.includes('recuperacao natural') || n.includes('natural recovery'));
        if ((matchArcane || matchNatural) && (parseInt(r.max, 10) || 0) > 0) {
            r.current = 0;
        }
    });

    return { ok: true, name: opt.name, recovered: validated, totalLevels, budget: opt.budget };
}

export function resetShortRestSpellRecovery(c) {
    const recState = ensureSpellRecoveryState(c);
    recState.arcane = false;
    recState.natural = false;
    return recState;
}

// ==========================================
// INVENTÁRIO: QUANTIDADES, CONTÊINERES, PESO E CARGAS
// ==========================================

const AUTO_CONTAINER_KEYWORDS = [
    'mochila', 'backpack', 'pacote de ', 'pacote do ', 'bag of holding',
    'handy haversack', 'saco', 'sack', 'bau', 'chest', 'aljava', 'quiver', 'bolsa', 'pouch'
];

export function hydrateInventoryItem(item, itemMap = null) {
    if (!item || typeof item !== 'object') return item;
    if (!item.instanceId) {
        item.instanceId = 'inv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    }
    const baseDef = itemMap && item.id ? itemMap.get(item.id) : null;

    if (item.qty === undefined || item.qty === null || Number.isNaN(parseInt(item.qty, 10))) {
        item.qty = Math.max(1, parseInt(item.defaultQty ?? baseDef?.defaultQty, 10) || 1);
    } else {
        item.qty = Math.max(1, parseInt(item.qty, 10));
    }

    if (baseDef) {
        if (baseDef.isContainer && item.isContainer === undefined) item.isContainer = true;
        if (baseDef.consumable && item.consumable === undefined) item.consumable = true;
        if (baseDef.chargesMax && !item.chargesMax) {
            item.chargesMax = baseDef.chargesMax;
            item.chargesRecovery = baseDef.chargesRecovery || 'dawn';
            if (baseDef.chargesRoll) item.chargesRoll = baseDef.chargesRoll;
        }
        if (baseDef.advSkills && !item.advSkills) item.advSkills = [...baseDef.advSkills];
        if (baseDef.autoProficient && item.autoProficient === undefined) item.autoProficient = true;
        if (baseDef.weight !== undefined && item.weight === undefined) item.weight = baseDef.weight;
        if (baseDef.containerCapacity !== undefined && item.containerCapacity === undefined) item.containerCapacity = baseDef.containerCapacity;
        if (baseDef.isExtradimensional !== undefined && item.isExtradimensional === undefined) item.isExtradimensional = baseDef.isExtradimensional;
        if (baseDef.attunementReq && !item.attunementReq) item.attunementReq = baseDef.attunementReq;
    }

    if (item.isContainer === undefined && item.type === 'gear') {
        const nameKey = normalizeKey(`${item.name || ''} ${item.id || ''}`);
        if (!nameKey.includes('saco de dormir') && !nameKey.includes('bedroll') && AUTO_CONTAINER_KEYWORDS.some(k => nameKey.includes(k))) {
            item.isContainer = true;
        }
    }

    if (item.chargesMax > 0) {
        item.chargesMax = Math.max(1, parseInt(item.chargesMax, 10) || 1);
        const cur = parseInt(item.chargesCurrent, 10);
        item.chargesCurrent = Number.isNaN(cur) ? item.chargesMax : Math.max(0, Math.min(item.chargesMax, cur));
        if (!item.chargesRecovery) item.chargesRecovery = 'dawn';
    }

    const packList = item.packContents || baseDef?.packContents;
    if (item.isContainer) {
        if (item.isExtradimensional === undefined) {
            item.isExtradimensional = isExtradimensionalItem(item);
        }
        if (item.containerCapacity === undefined || item.containerCapacity === null) {
            item.containerCapacity = getDefaultContainerCapacity(item);
        }
        if (!Array.isArray(item.contents)) {
            item.contents = [];
            if (Array.isArray(packList) && itemMap) {
                packList.forEach((entry, i) => {
                    const subDef = itemMap.get(entry.id);
                    if (!subDef) return;
                    const subInst = hydrateInventoryItem({
                        ...structuredClone(subDef),
                        instanceId: `sub_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
                        qty: Math.max(1, parseInt(entry.qty, 10) || 1),
                        equipped: false,
                        attuned: false,
                        proficient: true
                    }, itemMap);
                    item.contents.push(subInst);
                });
            }
        } else {
            item.contents.forEach(sub => hydrateInventoryItem(sub, itemMap));
        }
    }
    return item;
}

export function ensureInventoryState(c, officialItems = []) {
    if (!c) return [];
    if (!Array.isArray(c.inventory)) c.inventory = [];
    const itemMap = officialItems.length ? new Map(officialItems.map(i => [i.id, i])) : null;
    c.inventory.forEach(item => hydrateInventoryItem(item, itemMap));
    return c.inventory;
}

export function getAllInventoryEntries(c) {
    const out = [];
    (c?.inventory || []).forEach((item, idx) => {
        out.push({ item, idx, container: null, containerId: null, subIdx: -1 });
        if (item?.isContainer && Array.isArray(item.contents)) {
            item.contents.forEach((sub, subIdx) => {
                out.push({ item: sub, idx, container: item, containerId: item.instanceId, subIdx });
            });
        }
    });
    return out;
}