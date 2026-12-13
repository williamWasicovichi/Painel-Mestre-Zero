export const OFFICIAL_RACES = [
    {
        id: 'human',
        name: 'Humano',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 0,
        abilityBonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
        tashaFlexible: true,
        languages: ['Comum', '1 idioma à escolha'],
        extraLanguages: 1,
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Versatilidade Humana',
                desc: 'Todos os seus valores de atributo aumentam em 1 (ou use a regra do Tasha\'s para realocar os bônus de origem).'
            }
        ],
        subraces: [
            {
                id: 'human_standard',
                name: 'Humano Padrão',
                desc: '+1 em todos os seis atributos e um idioma adicional.'
            },
            {
                id: 'human_variant',
                name: 'Humano (Variante)',
                desc: '+1 em dois atributos à escolha, proficiência em 1 perícia e 1 Talento no 1º nível.',
                overrideAbilityBonuses: {},
                bonusChoices: { count: 2, amount: 1 },
                extraSkillChoices: 1,
                grantsFeat: true,
                traits: [
                    {
                        name: 'Talento Adicional (Variante)',
                        category: 'feat',
                        desc: 'Você recebe um Talento à sua escolha no 1º nível (registre o talento escolhido na aba Características).'
                    }
                ]
            }
        ]
    },
    {
        id: 'elf',
        name: 'Elfo',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 60,
        abilityBonuses: { dex: 2 },
        tashaFlexible: true,
        languages: ['Comum', 'Élfico'],
        defenses: 'Vantagem em TR contra Enfeitiçado; Imune a sono mágico',
        proficiencies: { armor: [], weapons: [], skills: ['perception'] },
        traits: [
            {
                name: 'Visão no Escuro',
                desc: 'Enxerga na penumbra a até 60 ft. como luz plena, e no escuro como penumbra (tons de cinza).'
            },
            {
                name: 'Ancestral Feérico',
                desc: 'Vantagem em testes de resistência contra ser enfeitiçado e magia não pode colocá-lo para dormir.'
            },
            {
                name: 'Transe',
                desc: 'Não precisa dormir; medita profundamente por 4 horas por dia obtendo o mesmo benefício de 8 horas de sono.'
            }
        ],
        subraces: [
            {
                id: 'high_elf',
                name: 'Alto Elfo',
                abilityBonuses: { int: 1 },
                racialSpellcasting: {
                    ability: 'int',
                    cantripChoices: {
                        count: 1,
                        classList: 'mago',
                        label: 'Truque de Alto Elfo (Lista de Mago)'
                    }
                },
                extraLanguages: 1,
                proficiencies: {
                    weapons: ['espada longa', 'espada curta', 'arco curto', 'arco longo']
                },
                traits: [
                    {
                        name: 'Truque de Alto Elfo',
                        desc: 'Você conhece um truque à sua escolha da lista de Mago (Inteligência é seu atributo de conjuração para ele).'
                    }
                ]
            },
            {
                id: 'wood_elf',
                name: 'Elfo da Floresta',
                abilityBonuses: { wis: 1 },
                speed: 35,
                proficiencies: {
                    weapons: ['espada longa', 'espada curta', 'arco curto', 'arco longo']
                },
                traits: [
                    {
                        name: 'Máscara da Natureza',
                        desc: 'Você pode tentar se esconder mesmo quando estiver apenas levemente obscurecido por folhagem, chuva forte, neve, névoa ou outros fenômenos naturais.'
                    }
                ]
            },
            {
                id: 'drow',
                name: 'Elfo Negro (Drow)',
                abilityBonuses: { cha: 1 },
                racialSpellcasting: {
                    ability: 'cha',
                    fixedCantrips: ['sp_dancing_lights']
                },
                darkvision: 120,
                proficiencies: {
                    weapons: ['rapieira', 'espada curta', 'besta de mão']
                },
                traits: [
                    {
                        name: 'Sensibilidade à Luz Solar',
                        desc: 'Desvantagem em jogadas de ataque e em testes de Sabedoria (Percepção) relacionados à visão sob luz solar direta.'
                    },
                    {
                        name: 'Magia Drow',
                        desc: 'Conhece o truque Globos de Luz. No 3º nível conjura Fogo das Fadas 1x/descanso longo; no 5º nível conjura Escuridão 1x/descanso longo (Carisma).'
                    }
                ]
            }
        ]
    },
    {
        id: 'dwarf',
        name: 'Anão',
        source: 'PHB',
        size: 'Médio',
        speed: 25,
        darkvision: 60,
        abilityBonuses: { con: 2 },
        tashaFlexible: true,
        languages: ['Comum', 'Anão'],
        defenses: 'Resistência a dano de Veneno; Vantagem em TR contra veneno',
        proficiencies: {
            armor: [],
            weapons: ['machado de batalha', 'machadinha', 'martelo leve', 'martelo de guerra'],
            skills: []
        },
        traits: [
            {
                name: 'Resiliência Anã',
                desc: 'Vantagem em testes de resistência contra veneno e resistência contra dano de veneno.'
            },
            {
                name: 'Proficiência com Ferramentas (Anão)',
                desc: 'Você possui proficiência com uma ferramenta de artesão à sua escolha: ferramentas de ferreiro, suprimentos de cervejeiro ou ferramentas de pedreiro.'
            },
            {
                name: 'Especialização em Rochas',
                desc: 'Sempre que fizer um teste de Inteligência (História) relacionado à origem de um trabalho em pedra, considera-se proficiente com o dobro do bônus de proficiência.'
            },
            {
                name: 'Deslocamento Constante',
                desc: 'Seu deslocamento não é reduzido por usar armadura pesada.'
            }
        ],
        subraces: [
            {
                id: 'hill_dwarf',
                name: 'Anão da Colina',
                abilityBonuses: { wis: 1 },
                hpPerLevelBonus: 1,
                traits: [
                    {
                        name: 'Tenacidade Anã',
                        desc: 'Seu máximo de Pontos de Vida aumenta em 1, e aumenta em +1 toda vez que você sobe de nível.'
                    }
                ]
            },
            {
                id: 'mountain_dwarf',
                name: 'Anão da Montanha',
                abilityBonuses: { str: 2 },
                proficiencies: {
                    armor: ['light', 'medium']
                },
                traits: [
                    {
                        name: 'Treinamento Anão com Armaduras',
                        desc: 'Você possui proficiência com armaduras leves e médias.'
                    }
                ]
            }
        ]
    },
    {
        id: 'halfling',
        name: 'Halfling',
        source: 'PHB',
        size: 'Pequeno',
        speed: 25,
        darkvision: 0,
        abilityBonuses: { dex: 2 },
        tashaFlexible: true,
        languages: ['Comum', 'Halfling'],
        defenses: 'Vantagem em TR contra Amedrontado',
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Sortudo',
                desc: 'Quando obtiver um 1 natural em uma jogada de ataque, teste de habilidade ou teste de resistência, você pode rolar o dado novamente e usar o novo resultado.'
            },
            {
                name: 'Bravura',
                desc: 'Vantagem em testes de resistência contra ficar amedrontado.'
            },
            {
                name: 'Agilidade Halfling',
                desc: 'Você pode se mover através do espaço de qualquer criatura que seja de um tamanho maior que o seu.'
            }
        ],
        subraces: [
            {
                id: 'lightfoot',
                name: 'Pés-Leves',
                abilityBonuses: { cha: 1 },
                traits: [
                    {
                        name: 'Furtividade Natural',
                        desc: 'Você pode tentar se esconder mesmo quando estiver apenas atrás de uma criatura que seja pelo menos um tamanho maior que você.'
                    }
                ]
            },
            {
                id: 'stout',
                name: 'Robusto',
                abilityBonuses: { con: 1 },
                defenses: 'Resistência a dano de Veneno; Vantagem em TR contra veneno',
                traits: [
                    {
                        name: 'Resiliência dos Robustos',
                        desc: 'Vantagem em testes de resistência contra veneno e resistência contra dano de veneno.'
                    }
                ]
            }
        ]
    },
    {
        id: 'dragonborn',
        name: 'Draconato',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 0,
        abilityBonuses: { str: 2, cha: 1 },
        tashaFlexible: true,
        languages: ['Comum', 'Dracônico'],
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Ancestral Dracônico',
                desc: 'Sua linhagem dracônica determina o tipo de dano e formato da sua Arma de Sopro, bem como sua Resistência a Dano.'
            }
        ],
        subraces: [
            {
                id: 'dragonborn_black',
                name: 'Dragão Negro (Ácido)',
                defenses: 'Resistência a dano de Ácido',
                traits: [{
                    name: 'Arma de Sopro (Ácido)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Linha de 5×30 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Ácido (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_blue',
                name: 'Dragão Azul (Elétrico)',
                defenses: 'Resistência a dano Elétrico',
                traits: [{
                    name: 'Arma de Sopro (Elétrico)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Linha de 5×30 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano Elétrico (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_brass',
                name: 'Dragão de Latão (Fogo)',
                defenses: 'Resistência a dano de Fogo',
                traits: [{
                    name: 'Arma de Sopro (Fogo)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Linha de 5×30 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Fogo (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_bronze',
                name: 'Dragão de Bronze (Elétrico)',
                defenses: 'Resistência a dano Elétrico',
                traits: [{
                    name: 'Arma de Sopro (Elétrico)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Linha de 5×30 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano Elétrico (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_copper',
                name: 'Dragão de Cobre (Ácido)',
                defenses: 'Resistência a dano de Ácido',
                traits: [{
                    name: 'Arma de Sopro (Ácido)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Linha de 5×30 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Ácido (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_gold',
                name: 'Dragão de Ouro (Fogo)',
                defenses: 'Resistência a dano de Fogo',
                traits: [{
                    name: 'Arma de Sopro (Fogo)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Cone de 15 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Fogo (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_green',
                name: 'Dragão Verde (Veneno)',
                defenses: 'Resistência a dano de Veneno',
                traits: [{
                    name: 'Arma de Sopro (Veneno)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Cone de 15 ft. (TR CON, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Veneno (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_red',
                name: 'Dragão Vermelho (Fogo)',
                defenses: 'Resistência a dano de Fogo',
                traits: [{
                    name: 'Arma de Sopro (Fogo)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Cone de 15 ft. (TR DES, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Fogo (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_silver',
                name: 'Dragão de Prata (Frio)',
                defenses: 'Resistência a dano de Frio',
                traits: [{
                    name: 'Arma de Sopro (Frio)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Cone de 15 ft. (TR CON, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Frio (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            },
            {
                id: 'dragonborn_white',
                name: 'Dragão Branco (Frio)',
                defenses: 'Resistência a dano de Frio',
                traits: [{
                    name: 'Arma de Sopro (Frio)',
                    actionType: 'action', max: 1, recovery: 'short', roll: '2d6', scaleRule: 'dragonborn_breath',
                    desc: 'Cone de 15 ft. (TR CON, CD = 8 + mod. CON + prof.). Causa 2d6 de dano de Frio (metade em sucesso); sobe para 3d6 (Nvl 6), 4d6 (Nvl 11) e 5d6 (Nvl 16).'
                }]
            }
        ]
    },
    {
        id: 'gnome',
        name: 'Gnomo',
        source: 'PHB',
        size: 'Pequeno',
        speed: 25,
        darkvision: 60,
        abilityBonuses: { int: 2 },
        tashaFlexible: true,
        languages: ['Comum', 'Gnômico'],
        defenses: 'Vantagem em TR de INT, SAB e CAR contra magia',
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Esperteza Gnômica',
                desc: 'Vantagem em todos os testes de resistência de Inteligência, Sabedoria e Carisma contra magia.'
            }
        ],
        subraces: [
            {
                id: 'forest_gnome',
                name: 'Gnomo da Floresta',
                abilityBonuses: { dex: 1 },
                racialSpellcasting: {
                    ability: 'int',
                    fixedCantrips: ['sp_minor_illusion']
                },
                traits: [
                    {
                        name: 'Ilusionista Nato',
                        desc: 'Você conhece o truque Ilusão Menor (Inteligência é seu atributo de conjuração).'
                    },
                    {
                        name: 'Falar com Bestas Pequenas',
                        desc: 'Comunica ideias simples com bestas Pequenas ou menores através de sons e gestos.'
                    }
                ]
            },
            {
                id: 'rock_gnome',
                name: 'Gnomo das Rochas',
                abilityBonuses: { con: 1 },
                traits: [
                    {
                        name: 'Conhecimento de Artífice',
                        desc: 'Sempre que fizer um teste de Inteligência (História) relacionado a itens mágicos, objetos alquímicos ou mecanismos tecnológicos, adicione o dobro do bônus de proficiência.'
                    },
                    {
                        name: 'Engenhoqueiro',
                        desc: 'Proficiência com ferramentas de engenhoqueiro; pode construir pequenos mecanismos (1 hora e 10 po).'
                    }
                ]
            }
        ]
    },
    {
        id: 'half_elf',
        name: 'Meio-Elfo',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 60,
        abilityBonuses: { cha: 2 },
        bonusChoices: { count: 2, amount: 1, exclude: ['cha'] },
        tashaFlexible: true,
        languages: ['Comum', 'Élfico', '1 idioma à escolha'],
        extraLanguages: 1,
        extraSkillChoices: 2,
        defenses: 'Vantagem em TR contra Enfeitiçado; Imune a sono mágico',
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Ancestral Feérico',
                desc: 'Vantagem em testes de resistência contra encantamento e magia não pode colocá-lo para dormir.'
            },
            {
                name: 'Versatilidade em Perícia',
                desc: 'Você ganha proficiência em duas perícias à sua escolha.'
            }
        ],
        subraces: []
    },
    {
        id: 'half_orc',
        name: 'Meio-Orc',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 60,
        abilityBonuses: { str: 2, con: 1 },
        tashaFlexible: true,
        languages: ['Comum', 'Orc'],
        proficiencies: { armor: [], weapons: [], skills: ['intimidation'] },
        traits: [
            {
                name: 'Resistência Implacável',
                actionType: 'other',
                max: 1,
                recovery: 'long',
                desc: 'Quando você é reduzido a 0 pontos de vida mas não é completamente morto, você pode voltar para 1 ponto de vida (1x por descanso longo).'
            },
            {
                name: 'Ataques Selvagens',
                desc: 'Quando você atinge um ataque crítico com uma arma corpo-a-corpo, pode rolar um dos dados de dano da arma mais uma vez e adicioná-lo ao dano extra.'
            }
        ],
        subraces: []
    },
    {
        id: 'tiefling',
        name: 'Tiefling',
        source: 'PHB',
        size: 'Médio',
        speed: 30,
        darkvision: 60,
        abilityBonuses: { cha: 2, int: 1 },
        racialSpellcasting: {
            ability: 'cha',
            fixedCantrips: ['sp_thaumaturgy']
        },
        tashaFlexible: true,
        languages: ['Comum', 'Infernal'],
        defenses: 'Resistência a dano de Fogo',
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Resistência Infernal',
                desc: 'Você possui resistência contra dano de fogo.'
            },
            {
                name: 'Legado Infernal',
                desc: 'Conhece o truque Taumaturgia. No 3º nível conjura Repreensão Infernal (2º círculo) 1x/descanso longo; no 5º nível conjura Escuridão 1x/descanso longo (Carisma).'
            }
        ],
        subraces: []
    },
    {
        id: 'custom_lineage',
        name: 'Linhagem Personalizada',
        source: 'TCE',
        size: 'Médio',
        sizeChoices: ['Pequeno', 'Médio'],
        speed: 30,
        darkvision: 0,
        abilityBonuses: {},
        bonusChoices: { count: 1, amount: 2 },
        tashaFlexible: false,
        grantsFeat: true,
        languages: ['Comum', '1 idioma à escolha'],
        extraLanguages: 1,
        proficiencies: { armor: [], weapons: [], skills: [] },
        traits: [
            {
                name: 'Talento de Origem (Linhagem Personalizada)',
                category: 'feat',
                desc: 'Você recebe um Talento à sua escolha no 1º nível para o qual cumpra os pré-requisitos.'
            }
        ],
        subraces: [
            {
                id: 'custom_darkvision',
                name: 'Traço Variável: Visão no Escuro',
                darkvision: 60,
                traits: [
                    {
                        name: 'Visão no Escuro',
                        desc: 'Enxerga na penumbra a até 60 ft. como luz plena, e no escuro como penumbra (tons de cinza).'
                    }
                ]
            },
            {
                id: 'custom_skill',
                name: 'Traço Variável: Perícia Extra',
                extraSkillChoices: 1,
                traits: [
                    {
                        name: 'Treinamento Variável',
                        desc: 'Você recebe proficiência em uma perícia à sua escolha.'
                    }
                ]
            }
        ]
    }
];