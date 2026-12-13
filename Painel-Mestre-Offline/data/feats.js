// Compêndio de Talentos (PHB / XGE / TCE - Regras 2014)
export const OFFICIAL_FEATS = [
    // ==========================================
    // LIVRO DO JOGADOR (PHB) - 42 TALENTOS
    // ==========================================
    {
        id: 'feat_actor', name: 'Ator', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['cha'], amount: 1 },
        desc: 'Aumenta o Carisma em 1. Vantagem em testes de Enganação e Atuação para se passar por outra pessoa. Pode imitar a fala de outra criatura.'
    },
    {
        id: 'feat_alert', name: 'Alerta', source: 'PHB', actionType: 'passive',
        bonuses: { initiative: 5 },
        desc: 'Ganha +5 de bônus na iniciativa. Não pode ser surpreendido enquanto estiver consciente. Criaturas ocultas não ganham vantagem em ataques contra você.'
    },
    {
        id: 'feat_athlete', name: 'Atleta', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        desc: 'Aumenta Força ou Destreza em 1. Levantar do chão custa apenas 5 pés. Escalar não custa movimento extra. Salto em corrida exige apenas 5 pés de movimento.'
    },
    {
        id: 'feat_charger', name: 'Arremetedor', source: 'PHB', actionType: 'bonus',
        desc: 'Quando usa a ação de Disparada, pode usar ação bônus para fazer um ataque corpo a corpo ou empurrar. Se mover 10 pés em linha reta, ganha +5 de dano ou empurra 10 pés.'
    },
    {
        id: 'feat_crossbow_expert', name: 'Especialista em Besta', source: 'PHB', actionType: 'passive',
        desc: 'Ignora a propriedade "recarregar" das bestas. Não sofre desvantagem por estar a 5 pés de um inimigo. Pode atacar com besta de mão como ação bônus após atacar com arma de uma mão.'
    },
    {
        id: 'feat_defensive_duelist', name: 'Duelista Defensivo', source: 'PHB', actionType: 'reaction',
        desc: '(Pré-requisito: Destreza 13+) Quando empunha arma de acuidade e é acertado, pode usar reação para adicionar o bônus de proficiência à CA contra aquele ataque.'
    },
    {
        id: 'feat_dual_wielder', name: 'Combatente com Duas Armas', source: 'PHB', actionType: 'passive',
        desc: 'Ganha +1 de CA ao empunhar duas armas. Pode lutar com duas armas mesmo que não sejam leves. Pode sacar ou guardar duas armas de uma vez.'
    },
    {
        id: 'feat_dungeon_delver', name: 'Explorador de Masmorras', source: 'PHB', actionType: 'passive',
        defenses: 'Resistência a dano de armadilhas',
        desc: 'Vantagem em testes para notar portas secretas e evitar armadilhas. Resistência a dano de armadilhas. Viajar rápido não impõe penalidade de -5 na Percepção passiva.'
    },
    {
        id: 'feat_durable', name: 'Resistente', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['con'], amount: 1 },
        desc: 'Aumenta Constituição em 1. Ao rolar Dado de Vida para curar, o mínimo de cura é duas vezes o mod. de Constituição (mínimo 2).'
    },
    {
        id: 'feat_elemental_adept', name: 'Adepto Elemental', source: 'PHB', actionType: 'passive',
        desc: '(Pré-requisito: Conjurar magias) Escolha um tipo de dano. Magias ignoram resistência a esse dano e tratam qualquer 1 nos dados de dano como 2.'
    },
    {
        id: 'feat_grappler', name: 'Lutador', source: 'PHB', actionType: 'action',
        desc: '(Pré-requisito: Força 13+) Vantagem em ataques contra criaturas agarradas. Pode usar ação para tentar imobilizar uma criatura agarrada, deixando ambos impedidos.'
    },
    {
        id: 'feat_great_weapon_master', name: 'Mestre em Armas Grandes', source: 'PHB', actionType: 'bonus',
        desc: 'Ao acertar crítico ou reduzir criatura a 0 PV com arma corpo a corpo, pode fazer ataque com ação bônus. Pode sofrer -5 no ataque com arma pesada para ganhar +10 de dano.'
    },
    {
        id: 'feat_healer', name: 'Curandeiro', source: 'PHB', actionType: 'action',
        roll: '1d6+4',
        desc: 'Usar kit de curandeiro para estabilizar também cura 1 PV. Pode usar ação e um uso do kit para curar 1d6 + 4 + número de Dados de Vida da criatura (1x por descanso).'
    },
    {
        id: 'feat_heavily_armored', name: 'Pesadamente Blindado', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str'], amount: 1 },
        proficiencies: { armor: ['heavy'] },
        desc: '(Pré-requisito: Proficiência com armadura média) Aumenta Força em 1. Ganha proficiência com armaduras pesadas.'
    },
    {
        id: 'feat_heavy_armor_master', name: 'Mestre em Armadura Pesada', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str'], amount: 1 },
        desc: '(Pré-requisito: Proficiência com armadura pesada) Aumenta Força em 1. Usando armadura pesada, reduz em 3 o dano de concussão, corte e perfuração não mágicos.'
    },
    {
        id: 'feat_inspiring_leader', name: 'Líder Inspirador', source: 'PHB', actionType: 'action',
        desc: '(Pré-requisito: Carisma 13+) Pode passar 10 minutos inspirando até 6 criaturas, concedendo PV temporários iguais ao nível + mod. de Carisma (1x por descanso).'
    },
    {
        id: 'feat_keen_mind', name: 'Mente Aguçada', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['int'], amount: 1 },
        desc: 'Aumenta Inteligência em 1. Sempre sabe qual é o norte, quantas horas faltam para o amanhecer/anoitecer e lembra com precisão de coisas vistas/ouvidas no último mês.'
    },
    {
        id: 'feat_lightly_armored', name: 'Levemente Blindado', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        proficiencies: { armor: ['light'] },
        desc: 'Aumenta Força ou Destreza em 1. Ganha proficiência com armaduras leves.'
    },
    {
        id: 'feat_linguist', name: 'Linguista', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['int'], amount: 1 },
        desc: 'Aumenta Inteligência em 1. Aprende três idiomas. Pode criar cifras escritas que só você (ou quem você ensinar) consegue decifrar.'
    },
    {
        id: 'feat_lucky', name: 'Sortudo', source: 'PHB', actionType: 'other',
        max: 3, recovery: 'long',
        desc: 'Ganha 3 pontos de sorte. Pode gastar um para rolar d20 adicional em ataque, teste de habilidade ou resistência. Recupera no descanso longo.'
    },
    {
        id: 'feat_mage_slayer', name: 'Matador de Magos', source: 'PHB', actionType: 'reaction',
        desc: 'Quando criatura a 5 pés conjura magia, pode usar reação para atacar. Criaturas que você danificar têm desvantagem em concentração. Vantagem em TR contra magias a 5 pés.'
    },
    {
        id: 'feat_magic_initiate', name: 'Iniciado em Magia', source: 'PHB', actionType: 'passive',
        desc: 'Escolha uma classe conjuradora. Aprende dois truques e uma magia de 1º nível dessa classe, conjurável 1x por descanso longo sem gastar espaço.'
    },
    {
        id: 'feat_martial_adept', name: 'Adepto Marcial', source: 'PHB', actionType: 'passive',
        max: 1, recovery: 'short', roll: '1d6',
        desc: 'Aprende duas manobras de Mestre de Batalha e ganha um dado de superioridade (d6) para usá-las. Recupera o dado no descanso curto ou longo.'
    },
    {
        id: 'feat_medium_armor_master', name: 'Mestre em Armadura Média', source: 'PHB', actionType: 'passive',
        bonuses: { mediumArmorMaster: true },
        desc: '(Pré-requisito: Proficiência com armadura média) Armadura média não impõe desvantagem em Furtividade. Pode adicionar 3 (em vez de 2) de Destreza à CA.'
    },
    {
        id: 'feat_mobile', name: 'Móvel', source: 'PHB', actionType: 'passive',
        bonuses: { speed: 10 },
        desc: 'Deslocamento aumenta em 10 pés. Disparada ignora terreno difícil. Não provoca ataques de oportunidade da criatura que atacar corpo a corpo naquele turno.'
    },
    {
        id: 'feat_moderately_armored', name: 'Moderadamente Blindado', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        proficiencies: { armor: ['medium', 'shield'] },
        desc: '(Pré-requisito: Proficiência com armadura leve) Aumenta Força ou Destreza em 1. Ganha proficiência com armaduras médias e escudos.'
    },
    {
        id: 'feat_mounted_combatant', name: 'Combatente Montado', source: 'PHB', actionType: 'passive',
        desc: 'Vantagem em ataques contra criaturas a pé menores que sua montaria. Pode forçar ataque direcionado à montaria a te acertar. Montaria sofre metade do dano em TR de DES.'
    },
    {
        id: 'feat_observant', name: 'Observador', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['int', 'wis'], amount: 1 },
        bonuses: { passivePer: 5, passiveInv: 5 },
        desc: 'Aumenta Inteligência ou Sabedoria em 1. Pode ler lábios. Ganha +5 de bônus na Percepção e Investigação passivas.'
    },
    {
        id: 'feat_polearm_master', name: 'Mestre em Armas de Haste', source: 'PHB', actionType: 'bonus',
        desc: 'Ao atacar com glaive, alabarda, bordão ou lança, pode usar ação bônus para atacar com a outra extremidade (d4). Provoca ataque de oportunidade ao entrar no alcance.'
    },
    {
        id: 'feat_resilient', name: 'Resiliente', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex', 'con', 'int', 'wis', 'cha'], amount: 1, grantSaveProf: true },
        desc: 'Escolha um atributo. Ele aumenta em 1 e você ganha proficiência em testes de resistência desse atributo.'
    },
    {
        id: 'feat_ritual_caster', name: 'Conjurador de Ritual', source: 'PHB', actionType: 'passive',
        desc: '(Pré-requisito: Inteligência ou Sabedoria 13+) Adquire livro com duas magias de ritual de 1º nível de uma classe. Pode copiar outras magias de ritual.'
    },
    {
        id: 'feat_savage_attacker', name: 'Atacante Selvagem', source: 'PHB', actionType: 'other',
        desc: 'Uma vez por turno, ao rolar dano de ataque corpo a corpo, pode rolar os dados de dano novamente e usar o melhor resultado.'
    },
    {
        id: 'feat_sentinel', name: 'Sentinela', source: 'PHB', actionType: 'reaction',
        desc: 'Acertar ataque de oportunidade zera o deslocamento da criatura. Criaturas provocam ataque de oportunidade mesmo se desengajarem. Reação para atacar quem atacar aliado a 5 pés.'
    },
    {
        id: 'feat_sharpshooter', name: 'Atirador de Elite', source: 'PHB', actionType: 'passive',
        desc: 'Ataques à distância a longa distância não têm desvantagem. Ignora cobertura parcial e de três quartos. Pode sofrer -5 no ataque para ganhar +10 de dano.'
    },
    {
        id: 'feat_shield_master', name: 'Mestre em Escudo', source: 'PHB', actionType: 'bonus',
        desc: 'Usar ação de Ataque permite empurrar com escudo como ação bônus. Adiciona CA do escudo em TR de DES. Se passar, usa reação para não sofrer dano.'
    },
    {
        id: 'feat_skilled', name: 'Habilidoso', source: 'PHB', actionType: 'passive',
        desc: 'Ganha proficiência em três perícias ou ferramentas à sua escolha.'
    },
    {
        id: 'feat_skulker', name: 'Furtivo', source: 'PHB', actionType: 'passive',
        desc: '(Pré-requisito: Destreza 13+) Pode se esconder quando levemente obscurecido. Errar ataque à distância não revela posição. Luz baixa não impõe desvantagem em Percepção visual.'
    },
    {
        id: 'feat_spell_sniper', name: 'Franco-Atirador de Magias', source: 'PHB', actionType: 'passive',
        desc: '(Pré-requisito: Conjurar magias) Alcance de magias com ataque é dobrado. Ataques mágicos ignoram cobertura parcial e de três quartos. Aprende um truque de ataque.'
    },
    {
        id: 'feat_tavern_brawler', name: 'Brigão de Taverna', source: 'PHB', actionType: 'bonus',
        abilityIncrease: { options: ['str', 'con'], amount: 1 },
        desc: 'Aumenta Força ou Constituição em 1. Proficiência com armas improvisadas. Ataques desarmados usam d4. Acertar desarmado/improvisado permite agarrar como ação bônus.'
    },
    {
        id: 'feat_tough', name: 'Robusto', source: 'PHB', actionType: 'passive',
        bonuses: { hpPerLevel: 2 },
        desc: 'Seu máximo de PV aumenta em 2 vezes o seu nível atual e em +2 a cada nível subsequente.'
    },
    {
        id: 'feat_war_caster', name: 'Conjurador de Guerra', source: 'PHB', actionType: 'reaction',
        desc: '(Pré-requisito: Conjurar magias) Vantagem em TR de Constituição para concentração. Pode fazer componentes somáticos com mãos ocupadas. Reação para conjurar magia em vez de ataque de oportunidade.'
    },
    {
        id: 'feat_weapon_master', name: 'Mestre em Armas', source: 'PHB', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        desc: 'Aumenta Força ou Destreza em 1. Ganha proficiência com quatro armas simples ou marciais à sua escolha.'
    },

    // ==========================================
    // XANATHAR'S GUIDE (XGE) - 15 TALENTOS RACIAIS
    // ==========================================
    {
        id: 'feat_bountiful_luck', name: 'Sorte Abundante', source: 'XGE', actionType: 'reaction',
        desc: '(Pré-requisito: Halfling) Quando aliado a 30 pés rola um 1 no d20, pode usar reação para permitir que ele role novamente.'
    },
    {
        id: 'feat_dragon_fear', name: 'Medo Dracônico', source: 'XGE', actionType: 'action',
        abilityIncrease: { options: ['str', 'con', 'cha'], amount: 1 },
        desc: '(Pré-requisito: Draconato) Aumenta FOR, CON ou CAR em 1. Substitui Arma de Sopro por rugido: criaturas a 30 pés fazem TR de SAB ou ficam amedrontadas por 1 min.'
    },
    {
        id: 'feat_dragon_hide', name: 'Pele de Dragão', source: 'XGE', actionType: 'passive',
        abilityIncrease: { options: ['str', 'con', 'cha'], amount: 1 },
        bonuses: { unarmoredAcBase: 13 },
        desc: '(Pré-requisito: Draconato) Aumenta FOR, CON ou CAR em 1. CA sem armadura = 13 + DES. Garras naturais causam 1d4 + FOR de corte.'
    },
    {
        id: 'feat_drow_high_magic', name: 'Alta Magia Drow', source: 'XGE', actionType: 'passive',
        desc: '(Pré-requisito: Elfo Drow) Aprende Detectar Magia à vontade. Conjura Levitação e Dissipar Magia 1x cada por descanso longo sem gastar espaço.'
    },
    {
        id: 'feat_dwarven_fortitude', name: 'Fortitude Anã', source: 'XGE', actionType: 'bonus',
        abilityIncrease: { options: ['con'], amount: 1 },
        desc: '(Pré-requisito: Anão) Aumenta CON em 1. Ao usar a ação Esquivar, pode gastar um Dado de Vida para se curar (dado + mod. CON).'
    },
    {
        id: 'feat_elven_accuracy', name: 'Precisão Élfica', source: 'XGE', actionType: 'other',
        abilityIncrease: { options: ['dex', 'int', 'wis', 'cha'], amount: 1 },
        desc: '(Pré-requisito: Elfo ou Meio-Elfo) Aumenta DES, INT, SAB ou CAR em 1. Com vantagem em ataques usando esses atributos, pode rolar um dos dados novamente.'
    },
    {
        id: 'feat_fade_away', name: 'Desaparecer', source: 'XGE', actionType: 'reaction',
        abilityIncrease: { options: ['dex', 'int'], amount: 1 },
        max: 1, recovery: 'short',
        desc: '(Pré-requisito: Gnomo) Aumenta DES ou INT em 1. Imediatamente após sofrer dano, pode usar reação para ficar invisível até o fim do próximo turno (1x por descanso).'
    },
    {
        id: 'feat_fey_teleportation', name: 'Teleporte Feérico', source: 'XGE', actionType: 'bonus',
        abilityIncrease: { options: ['int', 'cha'], amount: 1 },
        max: 1, recovery: 'short',
        desc: '(Pré-requisito: Elfo Alto) Aumenta INT ou CAR em 1. Aprende Silvestre e Passo Enevoado (conjurável 1x por descanso sem gastar espaço).'
    },
    {
        id: 'feat_flames_of_phlegethos', name: 'Chamas de Flegetonte', source: 'XGE', actionType: 'passive',
        abilityIncrease: { options: ['int', 'cha'], amount: 1 },
        desc: '(Pré-requisito: Tiefling) Aumenta INT ou CAR em 1. Pode rolar novamente 1s em dados de fogo. Ao conjurar magia de fogo, pode se envolver em chamas (1d4 de dano a quem acertar).'
    },
    {
        id: 'feat_infernal_constitution', name: 'Constituição Infernal', source: 'XGE', actionType: 'passive',
        abilityIncrease: { options: ['con'], amount: 1 },
        defenses: 'Resistência a dano de Frio e Veneno; Vantagem em TR contra veneno',
        desc: '(Pré-requisito: Tiefling) Aumenta CON em 1. Ganha resistência a dano de frio e veneno. Vantagem em TR contra envenenamento.'
    },
    {
        id: 'feat_orcish_fury', name: 'Fúria Orc', source: 'XGE', actionType: 'other',
        abilityIncrease: { options: ['str', 'con'], amount: 1 },
        max: 1, recovery: 'short',
        desc: '(Pré-requisito: Meio-Orc) Aumenta FOR ou CON em 1. Ao acertar com arma, pode rolar dano extra (1x por descanso). Após Resistência Implacável, pode atacar como reação.'
    },
    {
        id: 'feat_prodigy', name: 'Prodígio', source: 'XGE', actionType: 'passive',
        desc: '(Pré-requisito: Meio-Elfo, Meio-Orc ou Humano) Ganha proficiência em 1 perícia, 1 ferramenta e 1 idioma. Escolhe 1 perícia proficiente para ganhar Especialização.'
    },
    {
        id: 'feat_second_chance', name: 'Segunda Chance', source: 'XGE', actionType: 'reaction',
        abilityIncrease: { options: ['dex', 'con', 'cha'], amount: 1 },
        max: 1, recovery: 'short',
        desc: '(Pré-requisito: Halfling) Aumenta DES, CON ou CAR em 1. Quando criatura te acerta, pode usar reação para forçá-la a rolar novamente (1x por combate/descanso).'
    },
    {
        id: 'feat_squat_nimbleness', name: 'Agilidade Compacta', source: 'XGE', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        bonuses: { speed: 5 },
        desc: '(Pré-requisito: Anão ou Pequeno) Aumenta FOR ou DES em 1. Deslocamento +5 pés. Proficiência em Acrobacia ou Atletismo. Vantagem para escapar de agarrões.'
    },
    {
        id: 'feat_wood_elf_magic', name: 'Magia de Elfo da Floresta', source: 'XGE', actionType: 'passive',
        desc: '(Pré-requisito: Elfo da Floresta) Aprende 1 truque de druida. Conjura Passo Largo e Passar sem Deixar Rastro 1x cada por descanso longo sem gastar espaço.'
    },

    // ==========================================
    // TASHA'S CAULDRON (TCE) - 15 TALENTOS
    // ==========================================
    {
        id: 'feat_artificer_initiate', name: 'Iniciado em Artífice', source: 'TCE', actionType: 'passive',
        desc: 'Aprende 1 truque e 1 magia de 1º nível do Artífice (INT). Conjura a magia 1x por descanso longo sem gastar espaço. Proficiência com 1 ferramenta de artesão (usada como foco).'
    },
    {
        id: 'feat_chef', name: 'Cozinheiro', source: 'TCE', actionType: 'action',
        abilityIncrease: { options: ['con', 'wis'], amount: 1 },
        desc: 'Aumenta CON ou SAB em 1. Proficiência com utensílios de cozinheiro. No descanso curto, cozinha para 4 + prof. criaturas (curam 1d8 extra ao gastar Dado de Vida). Cria guloseimas (PV temp.).'
    },
    {
        id: 'feat_crusher', name: 'Esmagador', source: 'TCE', actionType: 'other',
        abilityIncrease: { options: ['str', 'con'], amount: 1 },
        desc: 'Aumenta FOR ou CON em 1. Uma vez por turno, ao acertar dano de concussão, move o alvo 5 pés. Críticos de concussão dão vantagem em ataques contra o alvo até seu próximo turno.'
    },
    {
        id: 'feat_eldritch_adept', name: 'Adepto Místico', source: 'TCE', actionType: 'passive',
        desc: '(Pré-requisito: Conjurar magias) Aprende 1 Invocação Mística do Bruxo (sem pré-requisitos de nível/pacto que não cumpra). Pode ser escolhido várias vezes.'
    },
    {
        id: 'feat_fey_touched', name: 'Tocado pelo Fey', source: 'TCE', actionType: 'passive',
        abilityIncrease: { options: ['int', 'wis', 'cha'], amount: 1 },
        desc: 'Aumenta INT, SAB ou CAR em 1. Aprende Passo Enevoado e 1 magia de 1º nível de Adivinhação/Encantamento. Conjura cada 1x por descanso longo sem gastar espaço.'
    },
    {
        id: 'feat_fighting_initiate', name: 'Iniciado em Luta', source: 'TCE', actionType: 'passive',
        desc: '(Pré-requisito: Proficiência com arma marcial) Aprende 1 Estilo de Luta da classe Guerreiro.'
    },
    {
        id: 'feat_gunner', name: 'Pistoleiro', source: 'TCE', actionType: 'passive',
        abilityIncrease: { options: ['dex'], amount: 1 },
        desc: 'Aumenta DES em 1. Proficiência com armas de fogo. Ignora a propriedade "recarregar". Não sofre desvantagem em ataques à distância por estar a 5 pés de um inimigo.'
    },
    {
        id: 'feat_metamagic_adept', name: 'Adepto de Metamagia', source: 'TCE', actionType: 'passive',
        max: 2, recovery: 'long',
        desc: '(Pré-requisito: Conjurar magias) Aprende 2 opções de Metamagia do Feiticeiro. Ganha 2 pontos de feitiçaria para usá-las (recupera no descanso longo).'
    },
    {
        id: 'feat_piercer', name: 'Perfurador', source: 'TCE', actionType: 'other',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        desc: 'Aumenta FOR ou DES em 1. Uma vez por turno, ao acertar dano perfurante, pode rolar um dos dados de dano novamente. Críticos perfurantes rolam um dado de dano extra.'
    },
    {
        id: 'feat_poisoner', name: 'Envenenador', source: 'TCE', actionType: 'bonus',
        desc: '(Pré-requisito: Kit de venenos) Pode aplicar veneno a uma arma como ação bônus. Seus venenos ignoram resistência a dano de veneno. Ganha proficiência com kit de venenos.'
    },
    {
        id: 'feat_shadow_touched', name: 'Tocado pelas Sombras', source: 'TCE', actionType: 'passive',
        abilityIncrease: { options: ['int', 'wis', 'cha'], amount: 1 },
        desc: 'Aumenta INT, SAB ou CAR em 1. Aprende Invisibilidade e 1 magia de 1º nível de Ilusão/Necromancia. Conjura cada 1x por descanso longo sem gastar espaço.'
    },
    {
        id: 'feat_skill_expert', name: 'Especialista em Perícia', source: 'TCE', actionType: 'passive',
        abilityIncrease: { options: ['str', 'dex', 'con', 'int', 'wis', 'cha'], amount: 1 },
        desc: 'Aumenta 1 atributo em 1. Ganha proficiência em 1 perícia. Ganha Especialização em 1 perícia em que já seja proficiente.'
    },
    {
        id: 'feat_slasher', name: 'Cortador', source: 'TCE', actionType: 'other',
        abilityIncrease: { options: ['str', 'dex'], amount: 1 },
        desc: 'Aumenta FOR ou DES em 1. Uma vez por turno, ao acertar dano de corte, reduz deslocamento do alvo em 10 pés. Críticos de corte dão desvantagem nos ataques do alvo.'
    },
    {
        id: 'feat_telekinetic', name: 'Telecinético', source: 'TCE', actionType: 'bonus',
        abilityIncrease: { options: ['int', 'wis', 'cha'], amount: 1 },
        desc: 'Aumenta INT, SAB ou CAR em 1. Aprende Mãos Mágicas (invisível, sem componentes). Ação bônus: empurra criatura a 30 pés (TR de FOR CD 8 + prof. + atributo).'
    },
    {
        id: 'feat_telepathic', name: 'Telepata', source: 'TCE', actionType: 'passive',
        abilityIncrease: { options: ['int', 'wis', 'cha'], amount: 1 },
        desc: 'Aumenta INT, SAB ou CAR em 1. Fala telepaticamente com criaturas a 60 pés. Aprende Detectar Pensamentos (conjura 1x por descanso longo sem gastar espaço).'
    }
];
OFFICIAL_FEATS.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));