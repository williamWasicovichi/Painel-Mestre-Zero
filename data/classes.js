import { MARTIAL_SUBCLASSES, CASTER_SUBCLASSES } from './subclasses.js';

export const OFFICIAL_CLASSES = [
    // ==========================================
    // ARTÍFICE (TCE)
    // ==========================================
    {
        id: 'artificer',
        name: 'Artífice',
        source: 'TCE',
        hitDie: 8,
        primaryAbilities: ['int'],
        savingThrows: ['con', 'int'],
        proficiencies: {
            armor: ['light', 'medium', 'shield'],
            weapons: ['simple'],
            tools: 'Ferramentas de ladrão, ferramentas de engenhoqueiro, 1 ferramenta de artesão'
        },
        skillChoices: {
            count: 2,
            options: ['arcana', 'history', 'investigation', 'medicine', 'nature', 'perception', 'sleight']
        },
        spellcasting: { ability: 'int', startsAtLevel: 1 },
        subclassLevel: 3,
        subclassLabel: 'Especialização de Artífice',
        equipmentChoices: [
            {
                label: 'Armadura Inicial',
                options: [
                    { label: 'Couro Batido', items: ['phb_studded_leather'] },
                    { label: 'Brunea', items: ['phb_scale_mail'] }
                ]
            },
            {
                label: 'Duas Armas Simples',
                options: [
                    { label: 'Maça + Adaga', items: ['phb_mace', 'phb_dagger'] },
                    { label: 'Lança + Martelo Leve', items: ['phb_spear', 'phb_light_hammer'] }
                ]
            }
        ],
        fixedEquipment: ['phb_light_crossbow', 'phb_crossbow_bolts_20', 'phb_thieves_tools', 'phb_dungeoneers_pack'],
        startingNotes: 'Ferramentas de engenhoqueiro e 1 ferramenta de artesão à escolha.',
        featuresByLevel: {
            1: [
                {
                    name: 'Engenhoca Mágica',
                    actionType: 'action',
                    desc: 'Com ferramentas em mãos, toque um objeto Miúdo não mágico para dar luz (5 ft./+5 ft.), mensagem gravada (6s), som/odor ou efeito visual estático. Máx. igual ao mod. INT (mín. 1).'
                },
                {
                    name: 'Conjuração (Artífice)',
                    desc: 'Conjura magias através de ferramentas (INT). Prepara mod. INT + metade do nível (mín. 1). Possui Conjuração de Ritual.'
                }
            ],
            2: [
                {
                    name: 'Infundir Item',
                    desc: 'Conhece 4 infusões de artífice e pode manter até 2 itens infundidos por vez após um descanso longo (escala nos níveis 6, 10, 14 e 18).'
                }
            ],
            3: [
                {
                    name: 'Ferramenta Certa para o Trabalho',
                    desc: 'Com ferramentas de ladrão ou artesão em mãos, leva 1 hora para criar magicamente 1 conjunto de ferramentas de artesão em espaço desocupado a 5 ft.'
                }
            ],
            6: [
                {
                    name: 'Especialização em Ferramentas',
                    desc: 'Seu bônus de proficiência é dobrado para qualquer teste de habilidade que use sua proficiência com ferramentas.'
                }
            ],
            7: [
                {
                    name: 'Lampejo de Gênio',
                    actionType: 'reaction',
                    max: 2,
                    recovery: 'long',
                    scaleRule: 'int_mod',
                    desc: 'Reação quando você ou criatura a até 30 ft. faz teste de habilidade ou TR: soma seu mod. de INT (mín. +1) à rolagem. Usos = mod. INT (mín. 1).'
                }
            ],
            10: [
                {
                    name: 'Adepto de Itens Mágicos',
                    desc: 'Pode sintonizar até 4 itens mágicos simultaneamente e cria itens mágicos comuns/incomuns em 1/4 do tempo e pela metade do ouro.'
                }
            ],
            11: [
                {
                    name: 'Item Armazenador de Magia',
                    desc: 'Após descanso longo, armazena 1 magia de 1º ou 2º círculo (tempo 1A) de Artífice em uma arma ou foco; pode ser usada 2 × mod. INT vezes.'
                }
            ],
            14: [
                {
                    name: 'Sábio de Itens Mágicos',
                    desc: 'Pode sintonizar até 5 itens mágicos simultaneamente e ignora todos os requisitos de classe, raça, magia e nível para sintonizar ou usar itens mágicos.'
                }
            ],
            18: [
                {
                    name: 'Mestre de Itens Mágicos',
                    desc: 'Pode sintonizar até 6 itens mágicos simultaneamente.'
                }
            ],
            20: [
                {
                    name: 'Alma do Artífice',
                    desc: 'Ganha +1 em todos os Testes de Resistência por item mágico sintonizado (até +6). Reação ao cair a 0 PV: encerra 1 infusão para ficar com 1 PV.'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.artificer
    },

    // ==========================================
    // BÁRBARO (PHB)
    // ==========================================
    {
        id: 'barbarian',
        name: 'Bárbaro',
        source: 'PHB',
        hitDie: 12,
        primaryAbilities: ['str'],
        savingThrows: ['str', 'con'],
        proficiencies: {
            armor: ['light', 'medium', 'shield'],
            weapons: ['simple', 'martial'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['animal', 'athletics', 'intimidation', 'nature', 'perception', 'survival']
        },
        subclassLevel: 3,
        subclassLabel: 'Caminho Primitivo',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Machado Grande', items: ['phb_greataxe'] },
                    { label: 'Espada Grande', items: ['phb_greatsword'] },
                    { label: 'Machado de Batalha', items: ['phb_battleaxe'] }
                ]
            },
            {
                label: 'Armas Secundárias',
                options: [
                    { label: 'Duas Machadinhas', items: ['phb_handaxe', 'phb_handaxe'] },
                    { label: 'Lança', items: ['phb_spear'] }
                ]
            }
        ],
        fixedEquipment: ['phb_javelin', 'phb_explorers_pack'],
        startingNotes: '4 azagaias no total e pacote de explorador.',
        featuresByLevel: {
            1: [
                {
                    name: 'Fúria',
                    actionType: 'bonus',
                    max: 2,
                    recovery: 'long',
                    scaleRule: 'barbarian_rage',
                    desc: 'Por 1 minuto (sem armadura pesada): vantagem em testes/TR de FOR, +2 de dano corpo a corpo com FOR (escala com nível) e resistência a dano de concussão, cortante e perfurante.'
                },
                {
                    name: 'Defesa sem Armadura',
                    desc: 'Sem armadura, sua CA é 10 + mod. DES + mod. CON (pode usar escudo).'
                }
            ],
            2: [
                {
                    name: 'Ataque Descuidado',
                    desc: 'No primeiro ataque do seu turno, pode ganhar vantagem em ataques corpo a corpo com FOR neste turno, mas ataques contra você têm vantagem até seu próximo turno.'
                },
                {
                    name: 'Sentido de Perigo',
                    desc: 'Vantagem em Testes de Resistência de DES contra efeitos que você possa ver (armadilhas, magias), desde que não esteja cego, surdo ou incapacitado.'
                }
            ],
            5: [
                {
                    name: 'Ataque Extra',
                    desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.'
                },
                {
                    name: 'Movimento Rápido',
                    fastMovement: true,
                    desc: 'Seu deslocamento aumenta em +10 ft. enquanto você não estiver vestindo armadura pesada.'
                }
            ],
            7: [
                {
                    name: 'Instinto Feral',
                    desc: 'Você tem vantagem em jogadas de Iniciativa. Se for surpreendido no início do combate, pode agir normalmente no primeiro turno se entrar em Fúria primeiro.'
                }
            ],
            9: [
                {
                    name: 'Crítico Brutal',
                    desc: 'Você pode rolar 1 dado de dano de arma adicional ao determinar o dano extra de um acerto crítico corpo a corpo (2 dados no Nvl 13, 3 dados no Nvl 17).'
                }
            ],
            11: [
                {
                    name: 'Fúria Implacável',
                    desc: 'Se cair a 0 PV durante a Fúria sem morrer instantaneamente, faz TR de CON CD 10 (+5 por uso até descanso curto/longo) para ficar com 1 PV.'
                }
            ],
            15: [
                {
                    name: 'Fúria Persistente',
                    desc: 'Sua Fúria só termina prematuramente se você cair inconsciente ou decidir encerrá-la.'
                }
            ],
            18: [
                {
                    name: 'Força Indomável',
                    desc: 'Se o total de um teste de Força for menor que seu valor de Força, você pode usar seu valor de Força no lugar do resultado.'
                }
            ],
            20: [
                {
                    name: 'Campeão Primitivo',
                    primalChampion: true,
                    desc: 'Seus valores de Força e Constituição aumentam em +4 (até o novo máximo de 24).'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.barbarian
    },

    // ==========================================
    // BARDO (PHB)
    // ==========================================
    {
        id: 'bard',
        name: 'Bardo',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['cha'],
        savingThrows: ['dex', 'cha'],
        proficiencies: {
            armor: ['light'],
            weapons: ['simple', 'besta de mão', 'espada longa', 'rapieira', 'espada curta'],
            tools: 'Três instrumentos musicais à escolha'
        },
        skillChoices: {
            count: 3,
            options: 'all'
        },
        spellcasting: { ability: 'cha', startsAtLevel: 1 },
        subclassLevel: 3,
        subclassLabel: 'Colégio de Bardo',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Rapieira', items: ['phb_rapier'] },
                    { label: 'Espada Longa', items: ['phb_longsword'] },
                    { label: 'Adaga Extra', items: ['phb_dagger'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Diplomata', items: ['phb_diplomats_pack'] },
                    { label: 'Pacote de Artista', items: ['phb_entertainers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_leather', 'phb_dagger'],
        startingNotes: '1 instrumento musical (alaúde ou outro à escolha).',
        featuresByLevel: {
            1: [
                {
                    name: 'Inspiração de Bardo',
                    actionType: 'bonus',
                    max: 3,
                    recovery: 'long',
                    roll: '1d6',
                    scaleRule: 'bard_inspiration',
                    desc: 'Concede 1d6 a um aliado a até 60 ft. (usos = mod. CAR, mín. 1; dado vira d8 no Nvl 5, d10 no Nvl 10 e d12 no Nvl 15).'
                },
                {
                    name: 'Conjuração (Bardo)',
                    desc: 'Atributo de conjuração: CAR. Pode conjurar rituais.'
                }
            ],
            2: [
                {
                    name: 'Versatilidade',
                    jackOfAllTrades: true,
                    desc: 'Adiciona metade do seu bônus de proficiência (arredondado para baixo) a qualquer teste de habilidade (e Iniciativa) que já não inclua sua proficiência.'
                },
                {
                    name: 'Canção de Descanso',
                    roll: '1d6',
                    scaleRule: 'bard_song_of_rest',
                    desc: 'Durante um Descanso Curto, aliados que gastarem Dados de Vida recuperam +1d6 PV extras (+1d8 Nvl 9, +1d10 Nvl 13, +1d12 Nvl 17).'
                }
            ],
            3: [
                {
                    name: 'Especialização (Bardo)',
                    desc: 'Escolha 2 perícias proficientes para dobrar o bônus de proficiência (clique no círculo vermelho na coluna de Perícias).'
                }
            ],
            5: [
                {
                    name: 'Fonte de Inspiração',
                    desc: 'Você recupera todos os usos gastos de Inspiração de Bardo ao concluir um Descanso Curto ou Longo.'
                }
            ],
            6: [
                {
                    name: 'Contra-Encanto',
                    actionType: 'action',
                    desc: 'Usa sua ação para dar a você e aliados a até 30 ft. vantagem em Testes de Resistência contra efeitos de amedrontado ou enfeitiçado até o fim do seu próximo turno.'
                }
            ],
            10: [
                {
                    name: 'Segredos Mágicos',
                    desc: 'Você aprende 2 magias de qualquer classe (adicionadas à sua lista de magias de Bardo). Repete nos níveis 14 e 18.'
                }
            ],
            20: [
                {
                    name: 'Inspiração Superior',
                    desc: 'Quando rolar Iniciativa sem nenhum uso restante de Inspiração de Bardo, você recupera 1 uso imediatamente.'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.bard
    },

    // ==========================================
    // BRUXO (PHB)
    // ==========================================
    {
        id: 'warlock',
        name: 'Bruxo',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['cha'],
        savingThrows: ['wis', 'cha'],
        proficiencies: {
            armor: ['light'],
            weapons: ['simple'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['arcana', 'deception', 'history', 'intimidation', 'investigation', 'nature', 'religion']
        },
        spellcasting: { ability: 'cha', startsAtLevel: 1 },
        subclassLevel: 1,
        subclassLabel: 'Patrono Transcendental',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Besta Leve + 20 Virotes', items: ['phb_light_crossbow', 'phb_crossbow_bolts_20'] },
                    { label: 'Bordão', items: ['phb_quarterstaff'] }
                ]
            },
            {
                label: 'Foco de Conjuração',
                options: [
                    { label: 'Foco Arcano', items: ['phb_arcane_focus'] },
                    { label: 'Bolsa de Componentes', items: ['phb_component_pouch'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Estudioso', items: ['phb_scholars_pack'] },
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] }
                ]
            },
            {
                label: 'Arma Simples Extra',
                options: [
                    { label: 'Adaga', items: ['phb_dagger'] },
                    { label: 'Lança', items: ['phb_spear'] }
                ]
            }
        ],
        fixedEquipment: ['phb_leather', 'phb_dagger', 'phb_dagger'],
        startingNotes: 'Armadura de couro e duas adagas incluídas.',
        featuresByLevel: {
            1: [
                {
                    name: 'Magia de Pacto',
                    desc: 'Atributo: CAR. Todos os seus espaços de magia são do mesmo círculo (até 5º) e recarregam no Descanso Curto ou Longo.'
                }
            ],
            2: [
                {
                    name: 'Invocações Místicas',
                    desc: 'Você aprende 2 Invocações Místicas (ex.: Rajada Agonizante, Visão Diabólica, Armadura de Sombras), aumentando até 8 no Nvl 18.'
                }
            ],
            3: [
                {
                    name: 'Dádiva do Pacto',
                    desc: 'Recebe uma dádiva do patrono: Pacto da Corrente (familiar aprimorado), Pacto da Lâmina (arma mágica invocada) ou Pacto do Tomo (Livro das Sombras com 3 truques).'
                }
            ],
            11: [
                {
                    name: 'Arcana Mística (6º Círculo)',
                    max: 1,
                    recovery: 'long',
                    desc: 'Escolha 1 magia de 6º círculo de Bruxo; pode conjurá-la 1x por descanso longo sem gastar espaço.'
                }
            ],
            13: [
                {
                    name: 'Arcana Mística (7º Círculo)',
                    max: 1,
                    recovery: 'long',
                    desc: 'Escolha 1 magia de 7º círculo de Bruxo; pode conjurá-la 1x por descanso longo sem gastar espaço.'
                }
            ],
            15: [
                {
                    name: 'Arcana Mística (8º Círculo)',
                    max: 1,
                    recovery: 'long',
                    desc: 'Escolha 1 magia de 8º círculo de Bruxo; pode conjurá-la 1x por descanso longo sem gastar espaço.'
                }
            ],
            17: [
                {
                    name: 'Arcana Mística (9º Círculo)',
                    max: 1,
                    recovery: 'long',
                    desc: 'Escolha 1 magia de 9º círculo de Bruxo; pode conjurá-la 1x por descanso longo sem gastar espaço.'
                }
            ],
            20: [
                {
                    name: 'Mestre Místico',
                    actionType: 'other',
                    max: 1,
                    recovery: 'long',
                    desc: 'Gasta 1 minuto suplicando ao patrono para recuperar todos os seus espaços de Magia de Pacto (1x por descanso longo).'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.warlock
    },

    // ==========================================
    // CLÉRIGO (PHB)
    // ==========================================
    {
        id: 'cleric',
        name: 'Clérigo',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['wis'],
        savingThrows: ['wis', 'cha'],
        proficiencies: {
            armor: ['light', 'medium', 'shield'],
            weapons: ['simple'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['history', 'insight', 'medicine', 'persuasion', 'religion']
        },
        spellcasting: { ability: 'wis', startsAtLevel: 1 },
        subclassLevel: 1,
        subclassLabel: 'Domínio Divino',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Maça', items: ['phb_mace'] },
                    { label: 'Martelo de Guerra (se proficiente)', items: ['phb_warhammer'] }
                ]
            },
            {
                label: 'Armadura Inicial',
                options: [
                    { label: 'Brunea', items: ['phb_scale_mail'] },
                    { label: 'Armadura de Couro', items: ['phb_leather'] },
                    { label: 'Cota de Malha (se proficiente)', items: ['phb_chain_mail'] }
                ]
            },
            {
                label: 'Arma Secundária',
                options: [
                    { label: 'Besta Leve + 20 Virotes', items: ['phb_light_crossbow', 'phb_crossbow_bolts_20'] },
                    { label: 'Adaga', items: ['phb_dagger'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Sacerdote', items: ['phb_priests_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_shield', 'phb_holy_symbol'],
        startingNotes: 'Escudo e símbolo sagrado incluídos.',
        featuresByLevel: {
            1: [
                {
                    name: 'Conjuração (Clérigo)',
                    desc: 'Atributo: SAB. Prepara mod. SAB + nível de clérigo (mín. 1). Possui Conjuração de Ritual.'
                }
            ],
            2: [
                {
                    name: 'Canalizar Divindade: Expulsar Mortos-Vivos',
                    actionType: 'action',
                    max: 1,
                    recovery: 'short',
                    scaleRule: 'cleric_channel',
                    desc: 'Mortos-vivos a até 30 ft. que ouvirem ou virem seu símbolo sagrado fazem TR de SAB ou fogem por 1 minuto (1 uso/descanso; 2 no Nvl 6; 3 no Nvl 18).'
                }
            ],
            5: [
                {
                    name: 'Destruir Mortos-Vivos',
                    desc: 'Mortos-vivos que falharem no TR contra Expulsar Mortos-Vivos são destruídos instantaneamente se tiverem ND ≤ 1/2 (ND 1 Nvl 8, ND 2 Nvl 11, ND 3 Nvl 14, ND 4 Nvl 17).'
                }
            ],
            10: [
                {
                    name: 'Intervenção Divina',
                    actionType: 'action',
                    max: 1,
                    recovery: 'long',
                    desc: 'Implora auxílio direto à sua divindade: role 1d100 e obtenha um valor igual ou menor que seu nível de clérigo (sucesso automático no Nvl 20).'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.cleric
    },

    // ==========================================
    // DRUIDA (PHB)
    // ==========================================
    {
        id: 'druid',
        name: 'Druida',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['wis'],
        savingThrows: ['int', 'wis'],
        proficiencies: {
            armor: ['light', 'medium', 'shield'],
            weapons: ['clava', 'adaga', 'dardo', 'azagaia', 'maça', 'bordão', 'cimitarra', 'foice curta', 'funda', 'lança'],
            tools: 'Kit de herbalismo'
        },
        skillChoices: {
            count: 2,
            options: ['arcana', 'animal', 'insight', 'medicine', 'nature', 'perception', 'religion', 'survival']
        },
        spellcasting: { ability: 'wis', startsAtLevel: 1 },
        subclassLevel: 2,
        subclassLabel: 'Círculo Druídico',
        equipmentChoices: [
            {
                label: 'Mão Secundária',
                options: [
                    { label: 'Escudo de Madeira', items: ['phb_shield'] },
                    { label: 'Bordão', items: ['phb_quarterstaff'] }
                ]
            },
            {
                label: 'Arma Corpo a Corpo',
                options: [
                    { label: 'Cimitarra', items: ['phb_scimitar'] },
                    { label: 'Foice Curta', items: ['phb_sickle'] }
                ]
            }
        ],
        fixedEquipment: ['phb_leather', 'phb_explorers_pack', 'phb_druidic_focus'],
        startingNotes: 'Druidas não usam armaduras nem escudos feitos de metal.',
        featuresByLevel: {
            1: [
                {
                    name: 'Druídico',
                    desc: 'Você conhece o idioma secreto dos druidas e pode deixar mensagens ocultas (CD 15 Percepção para outros notarem).'
                },
                {
                    name: 'Conjuração (Druida)',
                    desc: 'Atributo: SAB. Prepara mod. SAB + nível de druida (mín. 1). Possui Conjuração de Ritual.'
                }
            ],
            2: [
                {
                    name: 'Forma Selvagem',
                    actionType: 'action',
                    max: 2,
                    recovery: 'short',
                    desc: 'Assume a forma de besta vista (ND ≤ 1/4 sem nado/voo no Nvl 2; ND ≤ 1/2 no Nvl 4; ND ≤ 1 com voo no Nvl 8). Duração = metade do nível em horas (2 usos/descanso curto).'
                }
            ],
            18: [
                {
                    name: 'Corpo Atemporal & Magia Bestial',
                    desc: 'Envelhece 10x mais devagar. Pode conjurar magias de druida (componentes V/S) enquanto estiver em Forma Selvagem.'
                }
            ],
            20: [
                {
                    name: 'Arquidruida',
                    desc: 'Você pode usar Forma Selvagem um número ilimitado de vezes e ignora componentes V, S e M sem custo de suas magias de druida.'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.druid
    },

    // ==========================================
    // FEITICEIRO (PHB)
    // ==========================================
    {
        id: 'sorcerer',
        name: 'Feiticeiro',
        source: 'PHB',
        hitDie: 6,
        primaryAbilities: ['cha'],
        savingThrows: ['con', 'cha'],
        proficiencies: {
            armor: [],
            weapons: ['adaga', 'dardo', 'funda', 'bordão', 'besta leve'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['arcana', 'deception', 'insight', 'intimidation', 'persuasion', 'religion']
        },
        spellcasting: { ability: 'cha', startsAtLevel: 1 },
        subclassLevel: 1,
        subclassLabel: 'Origem de Feitiçaria',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Besta Leve + 20 Virotes', items: ['phb_light_crossbow', 'phb_crossbow_bolts_20'] },
                    { label: 'Bordão', items: ['phb_quarterstaff'] }
                ]
            },
            {
                label: 'Foco de Conjuração',
                options: [
                    { label: 'Foco Arcano', items: ['phb_arcane_focus'] },
                    { label: 'Bolsa de Componentes', items: ['phb_component_pouch'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_dagger', 'phb_dagger'],
        startingNotes: 'Duas adagas incluídas.',
        featuresByLevel: {
            1: [
                {
                    name: 'Conjuração (Feiticeiro)',
                    desc: 'Atributo: CAR. Conjura magias inatas sem necessidade de prepará-las.'
                }
            ],
            2: [
                {
                    name: 'Fonte de Magia (Pontos de Feitiçaria)',
                    actionType: 'bonus',
                    max: 2,
                    recovery: 'long',
                    scaleRule: 'sorcerer_points',
                    desc: 'Você possui Pontos de Feitiçaria iguais ao seu nível de feiticeiro. Pode converter espaços em pontos ou criar espaços de magia com ação bônus.'
                }
            ],
            3: [
                {
                    name: 'Metamágica',
                    desc: 'Aprende 2 opções de Metamágica para modificar magias gastando Pontos de Feitiçaria (ex.: Magia Acelerada, Magia Gêmea, Magia Sutil). Aprende +1 no Nvl 10 e +1 no Nvl 17.'
                }
            ],
            20: [
                {
                    name: 'Restauração Mística',
                    desc: 'Você recupera 4 Pontos de Feitiçaria gastos sempre que concluir um Descanso Curto.'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.sorcerer
    },

    // ==========================================
    // GUERREIRO (PHB)
    // ==========================================
    {
        id: 'fighter',
        name: 'Guerreiro',
        source: 'PHB',
        hitDie: 10,
        primaryAbilities: ['str', 'dex'],
        savingThrows: ['str', 'con'],
        proficiencies: {
            armor: ['all'],
            weapons: ['simple', 'martial'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['acrobatics', 'animal', 'athletics', 'history', 'insight', 'intimidation', 'perception', 'survival']
        },
        subclassLevel: 3,
        subclassLabel: 'Arquétipo Marcial',
        equipmentChoices: [
            {
                label: 'Armadura / Kit Inicial',
                options: [
                    { label: 'Cota de Malha', items: ['phb_chain_mail'] },
                    { label: 'Armadura de Couro + Arco Longo + 20 Flechas', items: ['phb_leather', 'phb_longbow', 'phb_arrows_20'] }
                ]
            },
            {
                label: 'Armas Principais',
                options: [
                    { label: 'Espada Longa + Escudo', items: ['phb_longsword', 'phb_shield'] },
                    { label: 'Espada Grande (2 Mãos)', items: ['phb_greatsword'] },
                    { label: 'Duas Espadas Curtas', items: ['phb_shortsword', 'phb_shortsword'] }
                ]
            },
            {
                label: 'Arma à Distância',
                options: [
                    { label: 'Besta Leve + 20 Virotes', items: ['phb_light_crossbow', 'phb_crossbow_bolts_20'] },
                    { label: 'Duas Machadinhas', items: ['phb_handaxe', 'phb_handaxe'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: [],
        startingNotes: 'Equipamento inicial completo selecionado acima.',
        featuresByLevel: {
            1: [
                {
                    name: 'Estilo de Luta',
                    desc: 'Escolha uma especialidade: Arquearia (+2 ataque à distância), Defesa (+1 CA de armadura), Duelismo (+2 dano em 1 mão), Combate com Armas Grandes, Combate com Duas Armas, Proteção, Intercepção ou Luta às Cegas.'
                },
                {
                    name: 'Retomar o Fôlego',
                    actionType: 'bonus',
                    max: 1,
                    recovery: 'short',
                    roll: '1d10+1',
                    scaleRule: 'fighter_second_wind',
                    desc: 'Use uma ação bônus para recuperar 1d10 + nível de guerreiro em PV (1x por descanso curto ou longo).'
                }
            ],
            2: [
                {
                    name: 'Surto de Ação',
                    actionType: 'other',
                    max: 1,
                    recovery: 'short',
                    scaleRule: 'fighter_action_surge',
                    desc: 'No seu turno, pode realizar 1 ação adicional além da sua ação normal e ação bônus (1 uso/descanso curto ou longo; 2 usos no Nvl 17).'
                }
            ],
            5: [
                {
                    name: 'Ataque Extra (2 Ataques)',
                    desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.'
                }
            ],
            9: [
                {
                    name: 'Indomável',
                    max: 1,
                    recovery: 'long',
                    scaleRule: 'fighter_indomitable',
                    desc: 'Você pode rolar novamente um Teste de Resistência no qual falhou (1 uso/descanso longo; 2 no Nvl 13; 3 no Nvl 17).'
                }
            ],
            11: [
                {
                    name: 'Ataque Extra (3 Ataques)',
                    desc: 'Você pode atacar três vezes sempre que realizar a ação de Ataque no seu turno.'
                }
            ],
            20: [
                {
                    name: 'Ataque Extra (4 Ataques)',
                    desc: 'Você pode atacar quatro vezes sempre que realizar a ação de Ataque no seu turno.'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.fighter
    },

    // ==========================================
    // LADINO (PHB)
    // ==========================================
    {
        id: 'rogue',
        name: 'Ladino',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['dex'],
        savingThrows: ['dex', 'int'],
        proficiencies: {
            armor: ['light'],
            weapons: ['simple', 'besta de mão', 'espada longa', 'rapieira', 'espada curta'],
            tools: 'Ferramentas de ladrão'
        },
        skillChoices: {
            count: 4,
            options: ['acrobatics', 'athletics', 'performance', 'deception', 'stealth', 'intimidation', 'insight', 'investigation', 'perception', 'persuasion', 'sleight']
        },
        subclassLevel: 3,
        subclassLabel: 'Arquétipo de Ladino',
        equipmentChoices: [
            {
                label: 'Arma Principal',
                options: [
                    { label: 'Rapieira', items: ['phb_rapier'] },
                    { label: 'Espada Curta', items: ['phb_shortsword'] }
                ]
            },
            {
                label: 'Arma Secundária',
                options: [
                    { label: 'Arco Curto + 20 Flechas', items: ['phb_shortbow', 'phb_arrows_20'] },
                    { label: 'Espada Curta Extra', items: ['phb_shortsword'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Assaltante', items: ['phb_burglars_pack'] },
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_leather', 'phb_dagger', 'phb_dagger', 'phb_thieves_tools'],
        startingNotes: 'Armadura de couro, duas adagas e ferramentas de ladrão incluídas.',
        featuresByLevel: {
            1: [
                {
                    name: 'Ataque Furtivo',
                    actionType: 'other',
                    roll: '1d6',
                    scaleRule: 'rogue_sneak_attack',
                    desc: '1x por turno, causa dano extra (1d6 no Nvl 1, +1d6 a cada 2 níveis até 10d6) com arma de acuidade ou à distância se tiver vantagem ou aliado a 5 ft. do alvo.'
                },
                {
                    name: 'Especialização',
                    desc: 'Dobra o bônus de proficiência em 2 perícias proficientes (marque o círculo vermelho na coluna de Perícias) ou 1 perícia + ferramentas de ladrão.'
                },
                {
                    name: 'Gíria de Ladrão',
                    desc: 'Código secreto de sinais e jargões conhecido apenas por ladinos.'
                }
            ],
            2: [
                {
                    name: 'Ação Ardilosa',
                    actionType: 'bonus',
                    desc: 'Você pode usar uma ação bônus em cada turno para Disparar (Dash), Desengajar (Disengage) ou Esconder-se (Hide).'
                }
            ],
            3: [
                {
                    name: 'Mira Firme (TCE)',
                    actionType: 'bonus',
                    desc: 'Ação bônus se ainda não se moveu no turno: ganha vantagem na próxima jogada de ataque neste turno e seu deslocamento vira 0 até o fim do turno.'
                }
            ],
            5: [
                {
                    name: 'Esquiva Sobrenatural',
                    actionType: 'reaction',
                    desc: 'Quando um atacante que você possa ver o acerta com um ataque, use sua reação para reduzir pela metade o dano sofrido.'
                }
            ],
            6: [
                {
                    name: 'Especialização Adicional',
                    desc: 'Escolha mais 2 perícias proficientes (ou ferramentas de ladrão) para dobrar o bônus de proficiência.'
                }
            ],
            7: [
                {
                    name: 'Evasão',
                    desc: 'Em efeitos que exigem TR de DES para metade do dano, você não sofre dano algum se passar e sofre apenas metade se falhar.'
                }
            ],
            11: [
                {
                    name: 'Talento Confiável',
                    desc: 'Sempre que fizer um teste de habilidade que adicione seu bônus de proficiência, qualquer resultado de 9 ou menos no d20 é tratado como 10.'
                }
            ],
            14: [
                {
                    name: 'Sentido Cego',
                    desc: 'Se puder ouvir, você percebe a localização de qualquer criatura oculta ou invisível a até 10 ft. de você.'
                }
            ],
            15: [
                {
                    name: 'Mente Escorregadia',
                    grantSaveProf: ['wis'],
                    desc: 'Você ganha proficiência automática em Testes de Resistência de Sabedoria.'
                }
            ],
            18: [
                {
                    name: 'Elusivo',
                    desc: 'Nenhuma jogada de ataque tem vantagem contra você enquanto você não estiver incapacitado.'
                }
            ],
            20: [
                {
                    name: 'Golpe de Sorte',
                    max: 1,
                    recovery: 'short',
                    desc: 'Se um ataque seu errar, você pode transformá-lo em acerto; ou se falhar em um teste de habilidade, pode tratar o d20 como 20 (1x/descanso curto).'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.rogue
    },

    // ==========================================
    // MAGO (PHB)
    // ==========================================
    {
        id: 'wizard',
        name: 'Mago',
        source: 'PHB',
        hitDie: 6,
        primaryAbilities: ['int'],
        savingThrows: ['int', 'wis'],
        proficiencies: {
            armor: [],
            weapons: ['adaga', 'dardo', 'funda', 'bordão', 'besta leve'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['arcana', 'history', 'insight', 'investigation', 'medicine', 'religion']
        },
        spellcasting: { ability: 'int', startsAtLevel: 1 },
        subclassLevel: 2,
        subclassLabel: 'Tradição Arcana',
        equipmentChoices: [
            {
                label: 'Arma Inicial',
                options: [
                    { label: 'Bordão', items: ['phb_quarterstaff'] },
                    { label: 'Adaga', items: ['phb_dagger'] }
                ]
            },
            {
                label: 'Foco de Conjuração',
                options: [
                    { label: 'Foco Arcano', items: ['phb_arcane_focus'] },
                    { label: 'Bolsa de Componentes', items: ['phb_component_pouch'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Estudioso', items: ['phb_scholars_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: [],
        startingNotes: 'Grimório com 6 magias de 1º círculo.',
        featuresByLevel: {
            1: [
                {
                    name: 'Conjuração (Mago)',
                    desc: 'Atributo: INT. Prepara mod. INT + nível de mago (mín. 1). Pode conjurar rituais direto do grimório.'
                },
                {
                    name: 'Recuperação Arcana',
                    actionType: 'other',
                    max: 1,
                    recovery: 'long',
                    desc: '1x por dia durante um Descanso Curto, recupera espaços de magia cuja soma de círculos seja até metade do nível de mago (arredondado para cima).'
                }
            ],
            18: [
                {
                    name: 'Maestria em Magia',
                    desc: 'Escolha 1 magia de 1º círculo e 1 magia de 2º círculo do grimório; você pode conjurá-las no círculo base sem gastar espaços enquanto estiverem preparadas.'
                }
            ],
            20: [
                {
                    name: 'Assinatura Mágica',
                    max: 2,
                    recovery: 'short',
                    desc: 'Escolha duas magias de 3º círculo no grimório: elas ficam sempre preparadas e você pode conjurar cada uma 1x em 3º círculo sem gastar espaço (recarrega no descanso curto).'
                }
            ]
        },
        subclasses: CASTER_SUBCLASSES.wizard
    },

    // ==========================================
    // MONGE (PHB)
    // ==========================================
    {
        id: 'monk',
        name: 'Monge',
        source: 'PHB',
        hitDie: 8,
        primaryAbilities: ['dex', 'wis'],
        savingThrows: ['str', 'dex'],
        proficiencies: {
            armor: [],
            weapons: ['simple', 'espada curta'],
            tools: '1 ferramenta de artesão ou 1 instrumento musical'
        },
        skillChoices: {
            count: 2,
            options: ['acrobatics', 'athletics', 'stealth', 'history', 'insight', 'religion']
        },
        subclassLevel: 3,
        subclassLabel: 'Tradição Monástica',
        equipmentChoices: [
            {
                label: 'Arma Inicial',
                options: [
                    { label: 'Espada Curta', items: ['phb_shortsword'] },
                    { label: 'Bordão', items: ['phb_quarterstaff'] },
                    { label: 'Lança', items: ['phb_spear'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_dart'],
        startingNotes: '10 dardos no total.',
        featuresByLevel: {
            1: [
                {
                    name: 'Defesa sem Armadura (Monge)',
                    desc: 'Sem armadura e sem escudo, sua CA é 10 + mod. DES + mod. SAB.'
                },
                {
                    name: 'Artes Marciais',
                    actionType: 'bonus',
                    roll: '1d4',
                    scaleRule: 'monk_martial_arts',
                    desc: 'Usa DES em ataques desarmados e armas de monge (1d4 Nvl 1, 1d6 Nvl 5, 1d8 Nvl 11, 1d10 Nvl 17). Após atacar, faz 1 golpe desarmado como ação bônus.'
                }
            ],
            2: [
                {
                    name: 'Chi (Ki)',
                    max: 2,
                    recovery: 'short',
                    scaleRule: 'monk_ki',
                    desc: 'Pontos de Chi iguais ao nível de monge (recarregam no Descanso Curto/Longo): Rajada de Golpes (2 golpes bônus), Defesa Paciente (Esquivar bônus) ou Passo do Vento (Desengajar/Disparar bônus).'
                },
                {
                    name: 'Movimento sem Armadura',
                    unarmoredMovement: true,
                    desc: 'Sem armadura nem escudo, seu deslocamento aumenta em +10 ft. (+15 ft. Nvl 6, +20 ft. Nvl 10, +25 ft. Nvl 14, +30 ft. Nvl 18; anda sobre paredes e líquidos no Nvl 9).'
                }
            ],
            3: [
                {
                    name: 'Defletir Projéteis',
                    actionType: 'reaction',
                    desc: 'Reação ao ser atingido por ataque à distância com arma: reduz dano em 1d10 + mod. DES + nível de monge; se zerar, pode gastar 1 Chi para arremessar de volta.'
                }
            ],
            4: [
                {
                    name: 'Queda Lenta',
                    actionType: 'reaction',
                    desc: 'Reação ao cair: reduz qualquer dano de queda em 5 × seu nível de monge.'
                }
            ],
            5: [
                {
                    name: 'Ataque Extra & Ataque Atordoante',
                    desc: 'Ataca 2 vezes na ação de Ataque. Ao acertar ataque corpo a corpo, pode gastar 1 Chi: alvo faz TR de CON ou fica atordoado até o fim do seu próximo turno.'
                }
            ],
            6: [
                {
                    name: 'Golpes de Chi Potencializados',
                    desc: 'Seus ataques desarmados contam como mágicos para superar resistência e imunidade a ataques não mágicos.'
                }
            ],
            7: [
                {
                    name: 'Evasão & Tranquilidade da Mente',
                    actionType: 'action',
                    desc: 'Sem dano em TR de DES bem-sucedido (metade em falha). Pode usar sua ação para encerrar um efeito de enfeitiçado ou amedrontado em si mesmo.'
                }
            ],
            10: [
                {
                    name: 'Pureza do Corpo',
                    defenses: 'Imunidade a doenças e veneno',
                    desc: 'Sua maestria do Chi torna você completamente imune a doenças e a venenos.'
                }
            ],
            13: [
                {
                    name: 'Língua do Sol e da Lua',
                    desc: 'Você entende todos os idiomas falados e qualquer criatura que entenda um idioma compreende o que você diz.'
                }
            ],
            14: [
                {
                    name: 'Alma de Diamante',
                    grantSaveProf: ['str', 'dex', 'con', 'int', 'wis', 'cha'],
                    desc: 'Você ganha proficiência automática em TODOS os Testes de Resistência e pode gastar 1 Chi para rolar novamente um TR em que falhou.'
                }
            ],
            15: [
                {
                    name: 'Corpo Atemporal',
                    desc: 'Não sofre efeitos da velhice, não pode ser envelhecido magicamente e não precisa mais de comida nem água.'
                }
            ],
            18: [
                {
                    name: 'Corpo Vazio',
                    actionType: 'action',
                    desc: 'Gasta 4 Chi (ação) para ficar invisível e ganhar resistência a todo dano exceto força por 1 minuto (ou 8 Chi para conjurar Projeção Astral).'
                }
            ],
            20: [
                {
                    name: 'Auto-Perfeição',
                    desc: 'Quando rolar Iniciativa sem nenhum Ponto de Chi restante, você recupera 4 pontos de Chi imediatamente.'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.monk
    },

    // ==========================================
    // PALADINO (PHB)
    // ==========================================
    {
        id: 'paladin',
        name: 'Paladino',
        source: 'PHB',
        hitDie: 10,
        primaryAbilities: ['str', 'cha'],
        savingThrows: ['wis', 'cha'],
        proficiencies: {
            armor: ['all'],
            weapons: ['simple', 'martial'],
            tools: ''
        },
        skillChoices: {
            count: 2,
            options: ['athletics', 'insight', 'intimidation', 'medicine', 'persuasion', 'religion']
        },
        spellcasting: { ability: 'cha', startsAtLevel: 2 },
        subclassLevel: 3,
        subclassLabel: 'Juramento Sagrado',
        equipmentChoices: [
            {
                label: 'Armas Principais',
                options: [
                    { label: 'Espada Longa + Escudo', items: ['phb_longsword', 'phb_shield'] },
                    { label: 'Martelo de Guerra + Escudo', items: ['phb_warhammer', 'phb_shield'] },
                    { label: 'Espada Grande (2 Mãos)', items: ['phb_greatsword'] }
                ]
            },
            {
                label: 'Arma Secundária',
                options: [
                    { label: 'Cinco Azagaias', items: ['phb_javelin'] },
                    { label: 'Maça', items: ['phb_mace'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Sacerdote', items: ['phb_priests_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_chain_mail', 'phb_holy_symbol'],
        startingNotes: 'Cota de malha e símbolo sagrado incluídos.',
        featuresByLevel: {
            1: [
                {
                    name: 'Sentido Divino',
                    actionType: 'action',
                    max: 2,
                    recovery: 'long',
                    scaleRule: 'paladin_divine_sense',
                    desc: 'Detecta celestiais, corruptores e mortos-vivos a até 60 ft. (usos = 1 + mod. CAR, mín. 1; recupera no Descanso Longo).'
                },
                {
                    name: 'Cura pelas Mãos',
                    actionType: 'action',
                    max: 5,
                    recovery: 'long',
                    scaleRule: 'paladin_lay_on_hands',
                    desc: 'Reserva de cura igual a 5 × nível de paladino. Use uma ação para curar PV tocando uma criatura ou gastar 5 pontos para curar 1 doença ou neutralizar 1 veneno.'
                }
            ],
            2: [
                {
                    name: 'Estilo de Luta (Paladino)',
                    desc: 'Escolha uma especialidade: Defesa (+1 CA usando armadura), Duelismo (+2 dano com arma em 1 mão), Combate com Armas Grandes, Proteção, Intercepção ou Guerreiro Abençoado (2 truques de Clérigo).'
                },
                {
                    name: 'Conjuração (Paladino)',
                    desc: 'Atributo: CAR. Prepara magias iguais a mod. CAR + metade do nível de paladino (mín. 1).'
                },
                {
                    name: 'Destruição Divina (Divine Smite)',
                    actionType: 'other',
                    roll: '2d8',
                    specialAction: 'divine_smite',
                    desc: 'Ao acertar um ataque corpo a corpo com arma, gaste 1 espaço de magia para causar +2d8 radiante (+1d8 por círculo acima do 1º, máx. 5d8; +1d8 extra contra mortos-vivos ou corruptores).'
                }
            ],
            3: [
                {
                    name: 'Saúde Divina',
                    defenses: 'Imunidade a doenças',
                    desc: 'A magia divina que flui através de você o torna completamente imune a doenças.'
                }
            ],
            5: [
                {
                    name: 'Ataque Extra (Paladino)',
                    desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.'
                }
            ],
            6: [
                {
                    name: 'Aura de Proteção',
                    auraOfProtection: true,
                    desc: 'Sempre que você ou uma criatura amigável a até 10 ft. de você fizer um Teste de Resistência, ganha um bônus igual ao seu modificador de Carisma (mín. +1) enquanto você estiver consciente.'
                }
            ],
            10: [
                {
                    name: 'Aura da Coragem',
                    defenses: 'Imunidade a ser amedrontado (aura 10 ft.)',
                    desc: 'Você e criaturas amigáveis a até 10 ft. de você não podem ser amedrontados enquanto você estiver consciente.'
                }
            ],
            11: [
                {
                    name: 'Destruição Divina Aprimorada',
                    roll: '1d8',
                    improvedDivineSmite: true,
                    desc: 'Você está tão imbuído de poder sagrado que todos os seus ataques com armas corpo a corpo causam +1d8 de dano radiante extra automaticamente.'
                }
            ],
            14: [
                {
                    name: 'Toque Purificador',
                    actionType: 'action',
                    max: 2,
                    recovery: 'long',
                    scaleRule: 'cha_mod',
                    desc: 'Usa sua ação para encerrar uma magia em si mesmo ou em uma criatura voluntária tocada (usos = mod. CAR, mín. 1; recupera no Descanso Longo).'
                }
            ],
            18: [
                {
                    name: 'Auras Aprimoradas',
                    desc: 'O alcance da sua Aura de Proteção, da sua Aura da Coragem e da aura do seu Juramento Sagrado aumenta de 10 ft. para 30 ft.'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.paladin
    },

    // ==========================================
    // PATRULHEIRO (PHB)
    // ==========================================
    {
        id: 'ranger',
        name: 'Patrulheiro',
        source: 'PHB',
        hitDie: 10,
        primaryAbilities: ['dex', 'wis'],
        savingThrows: ['str', 'dex'],
        proficiencies: {
            armor: ['light', 'medium', 'shield'],
            weapons: ['simple', 'martial'],
            tools: ''
        },
        skillChoices: {
            count: 3,
            options: ['animal', 'athletics', 'stealth', 'insight', 'investigation', 'nature', 'perception', 'survival']
        },
        spellcasting: { ability: 'wis', startsAtLevel: 2 },
        subclassLevel: 3,
        subclassLabel: 'Arquétipo de Patrulheiro',
        equipmentChoices: [
            {
                label: 'Armadura Inicial',
                options: [
                    { label: 'Brunea', items: ['phb_scale_mail'] },
                    { label: 'Armadura de Couro', items: ['phb_leather'] }
                ]
            },
            {
                label: 'Armas Corpo a Corpo',
                options: [
                    { label: 'Duas Espadas Curtas', items: ['phb_shortsword', 'phb_shortsword'] },
                    { label: 'Machadinha + Adaga', items: ['phb_handaxe', 'phb_dagger'] }
                ]
            },
            {
                label: 'Pacote Inicial',
                options: [
                    { label: 'Pacote de Explorador de Masmorras', items: ['phb_dungeoneers_pack'] },
                    { label: 'Pacote de Explorador', items: ['phb_explorers_pack'] }
                ]
            }
        ],
        fixedEquipment: ['phb_longbow', 'phb_arrows_20'],
        startingNotes: 'Arco longo e aljava com 20 flechas incluídos.',
        featuresByLevel: {
            1: [
                {
                    name: 'Inimigo Favorito / Inimigo Predileto',
                    desc: 'Vantagem em Sobrevivência para rastrear e testes de INT sobre seu inimigo favorito (ou Inimigo Predileto do Tasha\'s: +1d4 de dano com concentração).'
                },
                {
                    name: 'Explorador Natural / Explorador Hábil',
                    desc: 'Benefícios de viagem no terreno favorito (ou Explorador Hábil do Tasha\'s: Especialização em 1 perícia + 2 idiomas).'
                }
            ],
            2: [
                {
                    name: 'Estilo de Luta (Patrulheiro)',
                    desc: 'Escolha uma especialidade: Arquearia (+2 ataque à distância), Defesa (+1 CA), Duelismo (+2 dano em 1 mão), Combate com Duas Armas, Luta às Cegas ou Guerreiro Druídico (2 truques de Druida).'
                },
                {
                    name: 'Conjuração (Patrulheiro)',
                    desc: 'Atributo: SAB. Conhece magias de Patrulheiro sem precisar prepará-las.'
                }
            ],
            3: [
                {
                    name: 'Prontidão Primitiva / Primal Awareness',
                    desc: 'Sente aberrações, celestiais, dragões, elementais, feéricos, corruptores e mortos-vivos a 1 milha gastando espaço (ou ganha magias naturais grátis 1x/dia pelo Tasha\'s).'
                }
            ],
            5: [
                {
                    name: 'Ataque Extra (Patrulheiro)',
                    desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.'
                }
            ],
            8: [
                {
                    name: 'Caminho da Floresta',
                    desc: 'Mover-se através de terreno difícil não mágico não custa movimento extra e você não sofre dano ao passar por plantas espinhosas.'
                }
            ],
            10: [
                {
                    name: 'Véu da Natureza (TCE) / Camuflagem',
                    actionType: 'bonus',
                    max: 4,
                    recovery: 'long',
                    scaleRule: 'prof_bonus',
                    desc: 'Ação bônus: fica invisível magicamente até o início do seu próximo turno (usos = bônus de proficiência, recupera no Descanso Longo).'
                }
            ],
            14: [
                {
                    name: 'Desaparecer',
                    actionType: 'bonus',
                    desc: 'Você pode usar a ação Esconder-se como ação bônus no seu turno e não pode ser rastreado por meios não mágicos.'
                }
            ],
            18: [
                {
                    name: 'Sentidos Selvagens',
                    desc: 'Você não sofre desvantagem por atacar criaturas que não pode ver e percebe a localização de qualquer criatura invisível a até 30 ft.'
                }
            ],
            20: [
                {
                    name: 'Matador de Inimigos',
                    desc: '1x por turno, você pode adicionar seu modificador de Sabedoria à jogada de ataque ou à rolagem de dano contra um de seus inimigos favoritos.'
                }
            ]
        },
        subclasses: MARTIAL_SUBCLASSES.ranger
    }
];