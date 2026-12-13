// ==========================================
// SUBCLASSES OFICIAIS — CLASSES MARCIAIS E MEIO-CONJURADORES
// (PHB / XGE / TCE • 2014 • 46 Subclasses)
// ==========================================

export const MARTIAL_SUBCLASSES = {
    // ==========================================
    // BÁRBARO (7 Subclasses)
    // ==========================================
    barbarian: [
        {
            id: 'berserker',
            name: 'Caminho do Furioso (Berserker)',
            source: 'PHB',
            desc: 'Canaliza a fúria em violência desenfreada, desferindo ataques adicionais com ação bônus e intimidando inimigos.',
            featuresByLevel: {
                3: [{ name: 'Frenesi', actionType: 'bonus', desc: 'Durante a Fúria, pode entrar em frenesi para fazer 1 ataque corpo a corpo com arma como ação bônus em cada turno (ganha 1 nível de exaustão ao terminar).' }],
                6: [{ name: 'Fúria Inconsciente', desc: 'Você não pode ser enfeitiçado nem amedrontado enquanto estiver em Fúria (efeitos ativos ficam suspensos).' }],
                10: [{ name: 'Presença Intimidadora', actionType: 'action', desc: 'Ação: amedronta 1 criatura a até 30 ft. (TR SAB CD 8 + prof. + mod. CAR) até o fim do seu próximo turno.' }],
                14: [{ name: 'Retaliação', actionType: 'reaction', desc: 'Reação ao sofrer dano de criatura a até 5 ft.: faz 1 ataque corpo a corpo com arma contra ela.' }]
            }
        },
        {
            id: 'totem_warrior',
            name: 'Caminho do Guerreiro Totêmico',
            source: 'PHB',
            desc: 'Busca orientação de espíritos animais (Urso, Águia, Lobo, Alce ou Tigre) para obter poderes sobrenaturais.',
            featuresByLevel: {
                3: [{ name: 'Espírito Totêmico (Urso / Águia / Lobo)', desc: 'Ganha rituais Sentido Bestial e Falar com Animais. Em Fúria: Urso (resistência a todo dano exceto psíquico), Águia (Desengajar como ação bônus e desv. em atq. de oportunidade) ou Lobo (aliados têm vantagem corpo a corpo contra inimigos a 5 ft. de você).' }],
                6: [{ name: 'Aspecto da Besta', desc: 'Urso (dobra carga e vant. em empurrar/puxar/quebrar), Águia (visão de até 1 milha) ou Lobo (rastrear em passo rápido e furtividade em passo normal).' }],
                10: [{ name: 'Andarilho Espiritual', desc: 'Pode conjurar Comunhão com a Natureza como ritual para consultar seus espíritos ancestrais.' }],
                14: [{ name: 'Sintonia Totêmica', desc: 'Em Fúria: Urso (desv. a inimigos a 5 ft. que ataquem aliados), Águia (voo em rajadas curtas) ou Lobo (ação bônus derruba criatura Grande ou menor).' }]
            }
        },
        {
            id: 'ancestral_guardian',
            name: 'Caminho do Guardião Ancestral',
            source: 'XGE',
            desc: 'Invoca espíritos de ancestrais guerreiros para proteger aliados e reduzir o dano inimigo.',
            featuresByLevel: {
                3: [{ name: 'Protetores Ancestrais', desc: 'Em Fúria, o primeiro alvo que você acertar no turno tem desvantagem em ataques contra outros e aliados têm resistência ao dano dele até seu próximo turno.' }],
                6: [{ name: 'Escudo Espiritual', actionType: 'reaction', roll: '2d6', scaleRule: 'ancestral_shield', desc: 'Em Fúria, reação quando aliado a 30 ft. sofre dano: reduz o dano em 2d6 (3d6 Nvl 10, 4d6 Nvl 14).' }],
                10: [{ name: 'Consultar os Espíritos', actionType: 'action', max: 1, recovery: 'short', desc: 'Conjura Augúrio ou Clarividência sem espaço/componentes usando SAB (1x por descanso curto ou longo).' }],
                14: [{ name: 'Ancestrais Vingativos', desc: 'Quando usar Escudo Espiritual para reduzir dano, o atacante sofre dano de força igual ao dano reduzido.' }]
            }
        },
        {
            id: 'storm_herald',
            name: 'Caminho do Arauto da Tempestade',
            source: 'XGE',
            desc: 'Canaliza a fúria elemental do Deserto (fogo), Mar (relâmpago) ou Tundra (gelo) em uma aura de 10 ft.',
            featuresByLevel: {
                3: [{ name: 'Aura da Tempestade (Deserto / Mar / Tundra)', actionType: 'bonus', desc: 'Em Fúria, ação bônus ativa aura de 10 ft.: Deserto (2 fogo automático, escala até 6), Mar (1d6 elétrico TR DES, escala até 4d6) ou Tundra (2 PV temp. a aliados, escala até 6).' }],
                6: [{ name: 'Alma da Tempestade', desc: 'Ganha resistência elemental permanente (Deserto: fogo; Mar: elétrico + respirar na água/nado 30 ft.; Tundra: frio) e proteção climática.' }],
                10: [{ name: 'Tempestade Protetora', desc: 'Aliados à escolha dentro da sua Aura da Tempestade ganham a mesma resistência elemental da sua Alma da Tempestade.' }],
                14: [{ name: 'Tempestade Furiosa', actionType: 'reaction', desc: 'Deserto (reação: metade do nível em fogo ao ser atingido), Mar (reação: derruba alvo atingido, TR FOR) ou Tundra (aura zera deslocamento de 1 inimigo, TR FOR).' }]
            }
        },
        {
            id: 'zealot',
            name: 'Caminho do Fanático (Zealot)',
            source: 'XGE',
            desc: 'Guerreiro sagrado cuja fúria causa dano radiante/necrótico e desafia a própria morte.',
            featuresByLevel: {
                3: [{ name: 'Fúria Divina & Guerreiro dos Deuses', roll: '1d6', desc: 'Em Fúria, o 1º acerto por turno causa +1d6 + metade do nível de bárbaro em dano radiante ou necrótico. Magias de ressurreição em você não consomem componentes materiais.' }],
                6: [{ name: 'Foco Fanático', max: 1, recovery: 'short', desc: 'Se falhar em um Teste de Resistência em Fúria, pode rolar novamente (1x por Fúria).' }],
                10: [{ name: 'Presença Zelosa', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus: até 10 criaturas a 60 ft. ganham vantagem em ataques e TR até o início do seu próximo turno.' }],
                14: [{ name: 'Fúria Além da Morte', desc: 'Em Fúria, chegar a 0 PV não o deixa inconsciente e você só morre ao fim da Fúria se ainda estiver com 0 PV após 3 falhas.' }]
            }
        },
        {
            id: 'beast',
            name: 'Caminho da Besta',
            source: 'TCE',
            desc: 'Manifesta armas naturais bestiais ao entrar em Fúria: Presas (cura), Garras (ataque extra) ou Cauda (defesa).',
            featuresByLevel: {
                3: [{ name: 'Forma da Besta', desc: 'Ao entrar em Fúria, escolhe arma natural: Mordida (1d8 perf., recupera prof. PV se ≤ metade dos PV), Garras (1d6 corte, faz +1 ataque de garra grátis) ou Cauda (1d8 perf., alcance 10 ft., reação +1d8 CA).' }],
                6: [{ name: 'Alma Bestial', desc: 'Armas naturais contam como mágicas. Após descanso curto/longo, escolhe: nado + respirar na água, escalar tetos/paredes ou somar Atletismo no salto.' }],
                10: [{ name: 'Fúria Infecciosa', max: 4, recovery: 'long', scaleRule: 'prof_bonus', roll: '2d12', desc: 'Ao acertar com arma natural, força TR de SAB: alvo usa reação para atacar aliado ou sofre 2d12 psíquico (usos = proficiência).' }],
                14: [{ name: 'Chamado à Caçada', actionType: 'bonus', max: 4, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Em Fúria, marca aliados (até mod. CON) a 30 ft.: você ganha 5 PV temp. por aliado e eles somam +1d6 de dano 1x/turno.' }]
            }
        },
        {
            id: 'wild_magic_barb',
            name: 'Caminho da Magia Selvagem',
            source: 'TCE',
            desc: 'Canaliza magia feérica e caótica ao entrar em Fúria, gerando surtos mágicos e restaurando espaços de aliados.',
            featuresByLevel: {
                3: [{ name: 'Consciência Mágica & Surto Selvagem', actionType: 'action', max: 2, recovery: 'long', scaleRule: 'prof_bonus', roll: '1d8', desc: 'Ação: detecta magias/itens mágicos a 60 ft. (usos = prof.). Ao entrar em Fúria, rola 1d8 na tabela de Surto Selvagem.' }],
                6: [{ name: 'Magia Reforçadora', actionType: 'action', max: 3, recovery: 'long', scaleRule: 'prof_bonus', roll: '1d3', desc: 'Ação (usos = prof.): toca aliado para dar +1d3 em ataques/testes por 10 min ou recuperar 1 espaço de magia de círculo até 1d3.' }],
                10: [{ name: 'Contragolpe Instável', actionType: 'reaction', desc: 'Em Fúria, reação ao sofrer dano ou falhar em TR: rola novo efeito na tabela de Surto Selvagem.' }],
                14: [{ name: 'Surto Controlado', desc: 'Sempre que rolar na tabela de Surto Selvagem, rola dois d8 e escolhe qual efeito ocorre (se iguais, escolhe qualquer um da tabela).' }]
            }
        }
    ],

    // ==========================================
    // GUERREIRO (9 Subclasses)
    // ==========================================
    fighter: [
        {
            id: 'champion',
            name: 'Campeão',
            source: 'PHB',
            desc: 'Focado no aprimoramento físico bruto e na precisão letal com margem de acerto crítico ampliada.',
            featuresByLevel: {
                3: [{ name: 'Crítico Aprimorado', desc: 'Seus ataques com armas obtêm acerto crítico ao rolar 19 ou 20 no d20.' }],
                7: [{ name: 'Atleta Extraordinário', desc: 'Soma metade do bônus de proficiência (arred. cima) em testes de FOR, DES ou CON sem proficiência e aumenta salto em corrida.' }],
                10: [{ name: 'Estilo de Luta Adicional', desc: 'Você aprende uma segunda opção de Estilo de Luta da classe Guerreiro.' }],
                15: [{ name: 'Crítico Superior', desc: 'Seus ataques com armas obtêm acerto crítico ao rolar 18, 19 ou 20 no d20.' }],
                18: [{ name: 'Sobrevivente', desc: 'No início do turno, se estiver com metade dos PV ou menos (e > 0 PV), recupera 5 + mod. CON em PV.' }]
            }
        },
        {
            id: 'battle_master',
            name: 'Mestre de Batalha',
            source: 'PHB',
            desc: 'Estrategista marcial que emprega Dados de Superioridade e Manobras para controlar o campo de batalha.',
            featuresByLevel: {
                3: [{ name: 'Superioridade em Combate (Manobras)', actionType: 'other', max: 4, recovery: 'short', roll: '1d8', scaleRule: 'battlemaster_dice', desc: 'Aprende 3 Manobras (+2 nos Nvl 7, 10 e 15) e ganha Dados de Superioridade que escalam automaticamente (4d8 → 5d8 Nvl 7 → 5d10 Nvl 10 → 6d10 Nvl 15 → 6d12 Nvl 18).' }],
                10: [{ name: 'Superioridade em Combate Aprimorada (d10)', desc: 'Seus dados de superioridade passam a ser d10.' }],
                7: [{ name: 'Conheça Seu Inimigo', desc: 'Observando uma criatura por 1 min fora de combate, descobre capacidades comparadas às suas (FOR, DES, CON, CA ou PV).' }],
                15: [{ name: 'Implacável', desc: 'Quando rolar Iniciativa sem nenhum Dado de Superioridade restante, recupera 1 dado imediatamente.' }],
                18: [{ name: 'Superioridade em Combate Aprimorada (d12)', desc: 'Seus dados de superioridade passam a ser d12.' }]
            }
        },
        {
            id: 'eldritch_knight',
            name: 'Cavaleiro Arcano',
            source: 'PHB',
            desc: 'Combina maestria marcial com magia arcana (Abjuração e Evocação) e vínculo mágico com suas armas.',
            featuresByLevel: {
                3: [{ name: 'Conjuração (Cavaleiro Arcano) & Vínculo com Arma', actionType: 'bonus', desc: 'Aprende truques e magias de Mago (INT). Vínculo com até 2 armas: não pode ser desarmado e invoca à mão como ação bônus.' }],
                7: [{ name: 'Magia de Guerra', actionType: 'bonus', desc: 'Quando usar sua ação para conjurar um truque, pode fazer 1 ataque com arma como ação bônus.' }],
                10: [{ name: 'Golpe Místico', desc: 'Alvo atingido por sua arma tem desvantagem no próximo TR contra magia que você conjurar até o fim do seu próximo turno.' }],
                15: [{ name: 'Investida Arcana', desc: 'Quando usar Surto de Ação, pode teleportar-se até 30 ft. para um espaço desocupado que possa ver.' }],
                18: [{ name: 'Magia de Guerra Aprimorada', actionType: 'bonus', desc: 'Quando usar sua ação para conjurar qualquer magia, pode fazer 1 ataque com arma como ação bônus.' }]
            }
        },
        {
            id: 'arcane_archer',
            name: 'Arqueiro Arcano',
            source: 'XGE',
            desc: 'Infunde flechas com magia élfica para disparar Tiros Arcanos (Sombra, Explosivo, Buscador, Banidor, etc.).',
            featuresByLevel: {
                3: [{ name: 'Tiro Arcano', actionType: 'other', max: 2, recovery: 'short', roll: '2d6', desc: 'Aprende 2 opções de Tiro Arcano (+1 nos Nvl 7, 10, 15 e 18). 1x/turno aplica efeito mágico à flecha (CD 8 + prof. + INT; 2 usos/descanso curto; dano dobra no Nvl 18).' }],
                7: [{ name: 'Flecha Mágica & Tiro Curvo', actionType: 'bonus', desc: 'Suas flechas não mágicas contam como mágicas. Ação bônus ao errar um tiro: redireciona a flecha para outro alvo a até 60 ft.' }],
                10: [{ name: 'Tiro Arcano Adicional (Nvl 10)', desc: 'Aprende mais 1 opção de Tiro Arcano.' }],
                15: [{ name: 'Tiro Sempre Pronto', desc: 'Quando rolar Iniciativa sem usos de Tiro Arcano restantes, recupera 1 uso imediatamente.' }],
                18: [{ name: 'Tiros Arcanos Aprimorados', desc: 'Aprende mais 1 opção de Tiro Arcano e o dano dos seus Tiros Arcanos aumenta (ex.: 2d6 → 4d6).' }],
            }
        },
        {
            id: 'cavalier',
            name: 'Cavaleiro (Cavalier)',
            source: 'XGE',
            desc: 'Guardião montado e protetor da linha de frente que marca inimigos e defende aliados com o escudo.',
            featuresByLevel: {
                3: [{ name: 'Nascido na Sela & Marca Inabalável', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'str_mod', desc: 'Vantagem contra cair da montaria. Ao acertar corpo a corpo, marca o alvo (desv. contra outros); se causar dano a aliado, ação bônus para ataque especial com vantagem e +metade do nível no dano (usos = mod. FOR).' }],
                7: [{ name: 'Manobra Protetora', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'con_mod', roll: '1d8', desc: 'Reação quando você ou aliado a 5 ft. é atingido: soma +1d8 à CA e concede resistência se ainda acertar (usos = mod. CON).' }],
                10: [{ name: 'Manter a Linha', desc: 'Inimigos provocam ataque de oportunidade ao se mover 5 ft. dentro do seu alcance; se acertar, zera o deslocamento deles.' }],
                15: [{ name: 'Investida Feroz', desc: 'Mover 10 ft. em linha reta antes de acertar exige TR FOR ou derruba o alvo (1x/turno).' }],
                18: [{ name: 'Defensor Vigilante', desc: 'Ganha uma reação especial em cada turno de qualquer outra criatura apenas para fazer ataques de oportunidade.' }]
            }
        },
        {
            id: 'samurai',
            name: 'Samurai',
            source: 'XGE',
            desc: 'Guerreiro de determinação inabalável que ganha vantagem em todos os ataques do turno e resiste à queda.',
            featuresByLevel: {
                3: [{ name: 'Espírito de Luta', actionType: 'bonus', max: 3, recovery: 'long', desc: 'Ação bônus: vantagem em todos os ataques com arma neste turno e ganha 5 PV temp. (10 Nvl 10, 15 Nvl 15).' }],
                7: [{ name: 'Cortesão Elegante', grantSaveProf: ['wis'], desc: 'Soma mod. SAB em testes de Persuasão e ganha proficiência automática em Testes de Resistência de Sabedoria.' }],
                10: [{ name: 'Espírito Incansável', desc: 'Quando rolar Iniciativa sem usos de Espírito de Luta restantes, recupera 1 uso imediatamente.' }],
                15: [{ name: 'Golpe Rápido', desc: '1x/turno, quando tiver vantagem em um ataque com arma, pode abrir mão da vantagem para fazer 1 ataque extra contra o mesmo alvo.' }],
                18: [{ name: 'Força Antes da Morte', actionType: 'reaction', max: 1, recovery: 'long', desc: 'Reação ao cair a 0 PV: interrompe o turno atual e realiza um turno extra completo imediatamente antes de cair.' }]
            }
        },
        {
            id: 'psi_warrior',
            name: 'Guerreiro Psiônico',
            source: 'TCE',
            desc: 'Combina combate marcial com poderes telecinéticos alimentados por Dados de Energia Psiônica.',
            featuresByLevel: {
                3: [{ name: 'Poder Psiônico (Campo / Golpe / Movimento)', actionType: 'other', max: 4, recovery: 'long', roll: '1d6', scaleRule: 'psionic_energy', desc: 'Dados de Energia Psiônica (2 × prof.; d6 → d8 Nvl 5 → d10 Nvl 11 → d12 Nvl 17): Campo Protetor (reação reduz dano 1d6+INT), Golpe Psiônico (+1d6+INT força) e Movimento Telecinético (move objeto/aliado 30 ft.).' }],
                7: [{ name: 'Adepto Telecinético', actionType: 'bonus', desc: 'Salto Psiônico (ação bônus: voo igual a 2× deslocamento até fim do turno) e Impulso Telecinético (Golpe Psiônico derruba ou move 10 ft., TR FOR).' }],
                10: [{ name: 'Mente Guardada', defenses: 'Resistência a dano Psíquico', desc: 'Resistência a dano psíquico. Se iniciar o turno enfeitiçado ou amedrontado, gasta 1 Dado Psiônico para encerrar.' }],
                15: [{ name: 'Baluarte de Força', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus: concede meia cobertura (+2 CA/TR DES) a você e aliados (até mod. INT) a 30 ft. por 1 min.' }],
                18: [{ name: 'Mestre Telecinético', actionType: 'action', max: 1, recovery: 'long', desc: 'Conjura Telecinésia sem espaço (1x/descanso longo ou gastando 1 Dado Psiônico) e ataca como ação bônus enquanto mantém concentração.' }]
            }
        },
        {
            id: 'rune_knight',
            name: 'Cavaleiro Rúnico',
            source: 'TCE',
            desc: 'Grava runas mágicas de gigantes em armas e armaduras e cresce de tamanho em combate.',
            featuresByLevel: {
                3: [{ name: 'Entalhador de Runas & Poder do Gigante', actionType: 'bonus', max: 2, recovery: 'long', scaleRule: 'prof_bonus', roll: '1d6', desc: 'Conhece 2 Runas de Gigante (+1 nos Nvl 7, 10 e 15). Poder do Gigante (1BA, usos = prof.): fica Grande, vantagem em testes/TR FOR e +1d6 dano 1x/turno (1d8 Nvl 10, 1d10 Nvl 18).' }],
                7: [{ name: 'Escudo Rúnico', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Reação quando aliado a 60 ft. é atingido: força o atacante a rolar o d20 novamente e usar o novo resultado (usos = prof.).' }],
                10: [{ name: 'Grande Estatura', desc: 'Cresce 3d4 polegadas e o dano extra de Poder do Gigante aumenta para 1d8.' }],
                15: [{ name: 'Mestre das Runas', desc: 'Pode invocar cada Runa conhecida 2 vezes (em vez de 1) por Descanso Curto ou Longo.' }],
                18: [{ name: 'Colosso Rúnico', desc: 'Poder do Gigante permite ficar Enorme, aumenta alcance em +5 ft. e dano extra sobe para 1d10.' }]
            }
        },
        {
            id: 'echo_knight',
            name: 'Cavaleiro do Eco',
            source: 'EGW',
            desc: 'Um guerreiro misterioso que domina a magia da dunamancia para invocar ecos translúcidos de linhas do tempo não realizadas em combate.',
            featuresByLevel: {
                3: [
                    {
                        name: 'Manifestar Eco',
                        actionType: 'bonus',
                        desc: 'Ação Bônus: manifesta magicamente um eco seu (translúcido e cinzento, mesmo tamanho) em um espaço desocupado que possa ver a até 15 ft. Ele dura até ser destruído, dispensado (sem ação), você manifestar outro ou ficar incapacitado.\n• Estatísticas do Eco: CA 14 + Bônus de Proficiência, 1 PV, imune a todas as condições e usa seus bônus em testes de resistência.\n• Movimento: no seu turno, você pode mover o eco até 30 ft. em qualquer direção (sem ação). Se terminar seu turno a mais de 30 ft. de você, o eco é destruído.\n• Trocar de Lugar (Ação Bônus): teleporte-se trocando de lugar com seu eco ao custo de 15 ft. do seu deslocamento (independentemente da distância).\n• Ataques e Oportunidade: ao realizar a ação de Ataque, qualquer ataque pode se originar do seu espaço ou do espaço do eco. Quando uma criatura visível a até 5 ft. do eco se afasta dele, você pode usar sua Reação para fazer um ataque de oportunidade a partir do eco.'
                    },
                    {
                        name: 'Liberar Encarnação',
                        actionType: 'other',
                        max: 1,
                        recovery: 'long',
                        scaleRule: 'con_mod',
                        desc: 'Sempre que realizar a ação de Ataque, você pode gastar 1 uso para fazer um ataque corpo a corpo adicional a partir da posição do seu eco. Usos iguais ao seu modificador de Constituição (mínimo 1); recupera todos em um Descanso Longo.'
                    }
                ],
                7: [
                    {
                        name: 'Avatar do Eco',
                        actionType: 'action',
                        desc: 'Ação: transfere temporariamente sua consciência para o eco por até 10 minutos. Você enxerga pelos olhos e ouve pelos ouvidos dele (ficando cego e surdo ao seu próprio entorno). Enquanto usado dessa forma, o eco pode ficar a até 1.000 ft. de você sem ser destruído.'
                    }
                ],
                10: [
                    {
                        name: 'Mártir das Sombras',
                        actionType: 'reaction',
                        max: 1,
                        recovery: 'short',
                        desc: 'Reação: antes de uma jogada de ataque ser feita contra outra criatura que você possa ver, você pode teleportar seu eco para um espaço desocupado a até 5 ft. do alvo. A jogada de ataque passa a ser feita contra o eco em vez da criatura (1 uso por Descanso Curto ou Longo).'
                    }
                ],
                15: [
                    {
                        name: 'Recuperar Potencial',
                        actionType: 'other',
                        max: 1,
                        recovery: 'long',
                        scaleRule: 'con_mod',
                        roll: '2d6',
                        desc: 'Quando um eco seu é destruído por sofrer dano, você pode gastar 1 uso para ganhar 2d6 + seu modificador de Constituição em Pontos de Vida Temporários (desde que já não possua PV temporários). Usos iguais ao seu modificador de Constituição (mínimo 1); recupera todos em um Descanso Longo.'
                    }
                ],
                18: [
                    {
                        name: 'Legião de Um',
                        actionType: 'passive',
                        desc: 'Você pode usar sua Ação Bônus de Manifestar Eco para criar dois ecos simultâneos (criar um terceiro destrói os dois anteriores). Qualquer efeito realizável a partir de um eco pode ser feito a partir do outro. Além disso, se rolar Iniciativa sem usos restantes de Liberar Encarnação, você recupera 1 uso imediatamente.'
                    }
                ]
            }
        }
    ],

    // ==========================================
    // LADINO (9 Subclasses)
    // ==========================================
    rogue: [
        {
            id: 'thief',
            name: 'Ladrão',
            source: 'PHB',
            desc: 'Mestre da agilidade acrobática, arrombamento rápido, uso de itens em combate e infiltração silenciosa.',
            featuresByLevel: {
                3: [{ name: 'Mãos Rápidas & Andarilho de Telhados', actionType: 'bonus', desc: 'Pode usar Prestidigitação, ferramentas de ladrão ou Usar Objeto como ação bônus. Escalar não custa movimento extra e salto soma mod. DES.' }],
                9: [{ name: 'Furtividade Suprema', desc: 'Vantagem em Furtividade se não se mover mais que metade do deslocamento no turno.' }],
                13: [{ name: 'Usar Dispositivo Mágico', desc: 'Ignora todos os requisitos de classe, raça e nível para usar qualquer item mágico.' }],
                17: [{ name: 'Reflexos de Ladrão', desc: 'Na 1ª rodada de qualquer combate, realiza dois turnos completos: na sua Iniciativa normal e na Iniciativa − 10.' }]
            }
        },
        {
            id: 'assassin',
            name: 'Assassino',
            source: 'PHB',
            desc: 'Especialista em emboscadas letais, disfarces e eliminação instantânea de alvos desprevenidos.',
            featuresByLevel: {
                3: [{ name: 'Assassinar', desc: 'Proficiência com kit de disfarce e kit de venenos. Vantagem contra criaturas que ainda não agiram; qualquer acerto em criatura surpresa é crítico.' }],
                9: [{ name: 'Especialista em Infiltração', desc: 'Cria identidades falsas infalíveis com documentos e histórico estabelecido em 7 dias.' }],
                13: [{ name: 'Impostor', desc: 'Imita perfeitamente fala, escrita e maneirismos de outra pessoa após estudá-la por 3 horas.' }],
                17: [{ name: 'Golpe Mortal', desc: 'Ao acertar criatura surpresa, ela faz TR de CON (CD 8 + DES + prof.) ou sofre o dobro do dano total.' }]
            }
        },
        {
            id: 'arcane_trickster',
            name: 'Trapaceiro Arcano',
            source: 'PHB',
            desc: 'Combina furtividade com ilusões, encantamentos e Mãos Mágicas invisíveis.',
            spellsByLevel: {
                3: ['sp_mage_hand']
            },
            featuresByLevel: {
                3: [{ name: 'Conjuração (Trapaceiro Arcano) & Prestidigitação Mágica', actionType: 'bonus', desc: 'Aprende truques e magias de Mago (INT). Mãos Mágicas invisíveis podem roubar bolsos, abrir fechaduras ou desarmar armadilhas como ação bônus.' }],
                9: [{ name: 'Emboscada Mágica', desc: 'Se estiver escondido de uma criatura ao conjurar magia nela, ela tem desvantagem no TR.' }],
                13: [{ name: 'Trapaceiro Versátil', actionType: 'bonus', desc: 'Ação bônus distrai 1 criatura a 5 ft. das Mãos Mágicas, ganhando vantagem em ataques contra ela neste turno.' }],
                17: [{ name: 'Ladrão de Magias', actionType: 'reaction', max: 1, recovery: 'long', desc: 'Reação quando conjuram magia contra você: TR anula efeito em você e permite roubar e conjurar a magia por 8 horas.' }]
            }
        },
        {
            id: 'inquisitive',
            name: 'Inquisitivo',
            source: 'XGE',
            desc: 'Detetive afiado capaz de farejar mentiras, analisar fraquezas e aplicar Ataque Furtivo sem aliados.',
            featuresByLevel: {
                3: [{ name: 'Ouvido para Enganação & Combate Perspicaz', actionType: 'bonus', desc: 'Mín. 8 no d20 em Intuição para detectar mentiras. Ação bônus: Intuição vs Enganação do alvo permite usar Ataque Furtivo nele por 1 min sem vantagem/aliado.' }],
                9: [{ name: 'Olho Firme', desc: 'Vantagem em Percepção e Investigação se não se mover mais que metade do deslocamento no turno.' }],
                13: [{ name: 'Olho Infalível', actionType: 'action', max: 2, recovery: 'long', scaleRule: 'wis_mod', desc: 'Ação: percebe ilusões, metamorfos e magia oculta a até 30 ft. (usos = mod. SAB).' }],
                17: [{ name: 'Olho para Fraquezas', roll: '3d6', desc: 'Seu Ataque Furtivo causa +3d6 de dano extra contra o alvo analisado por Combate Perspicaz.' }]
            }
        },
        {
            id: 'mastermind',
            name: 'Mentor (Mastermind)',
            source: 'XGE',
            desc: 'Manipulador tático que usa Ajudar à distância como ação bônus e domina intrigas e disfarces.',
            featuresByLevel: {
                3: [{ name: 'Mestre da Intriga & Mestre da Tática', actionType: 'bonus', desc: 'Proficiência em kit de disfarce, falsificação e +2 idiomas. Pode usar a ação Ajudar como ação bônus a até 30 ft. de distância.' }],
                9: [{ name: 'Manipulador Perspicaz', desc: 'Estudando uma criatura por 1 min fora de combate, descobre INT, SAB, CAR ou níveis de classe comparados aos seus.' }],
                13: [{ name: 'Desvio de Direção', actionType: 'reaction', desc: 'Reação ao ser alvo de ataque enquanto tem cobertura atrás de outra criatura a 5 ft.: redireciona o ataque para ela.' }],
                17: [{ name: 'Alma do Engano', desc: 'Imune a leitura de pensamentos e magias que detectam mentiras; pode enviar pensamentos falsos.' }]
            }
        },
        {
            id: 'scout',
            name: 'Batedor (Scout)',
            source: 'XGE',
            desc: 'Explorador ágil que ganha Especialização em Natureza e Sobrevivência e recua ao ser cercado.',
            featuresByLevel: {
                3: [{ name: 'Escaramuçador & Sobrevivencialista', actionType: 'reaction', desc: 'Ganha proficiência e Especialização em Natureza e Sobrevivência. Reação quando inimigo termina turno a 5 ft.: move metade do deslocamento sem ataques de oportunidade.' }],
                9: [{ name: 'Mobilidade Superior', desc: 'Seu deslocamento de caminhada aumenta em +10 ft. (também aplicado a escalada e nado).' }],
                13: [{ name: 'Mestre de Emboscadas', desc: 'Vantagem na Iniciativa; a 1ª criatura que você acertar na 1ª rodada concede vantagem a todos os ataques contra ela até seu próximo turno.' }],
                17: [{ name: 'Golpe Súbito', actionType: 'bonus', desc: 'Após realizar a ação de Ataque, pode fazer 1 ataque extra como ação bônus e aplicar Ataque Furtivo nele em um segundo alvo.' }]
            }
        },
        {
            id: 'swashbuckler',
            name: 'Espadachim (Swashbuckler)',
            source: 'XGE',
            desc: 'Duelista carismático que soma Carisma na Iniciativa e aplica Ataque Furtivo em duelos 1 contra 1.',
            featuresByLevel: {
                3: [{ name: 'Jogo de Pernas & Audácia Elegante', initiativeAbility: 'cha', desc: 'Alvos que você atacar corpo a corpo não podem fazer ataques de oportunidade contra você. Soma mod. CAR na Iniciativa e aplica Ataque Furtivo em duelos 1x1 a 5 ft.' }],
                9: [{ name: 'Brio (Panache)', actionType: 'action', desc: 'Ação: Persuasão vs Intuição do alvo a 30 ft.: hostil tem desv. contra outros e não pode atacar aliados; não hostil fica enfeitiçado por 1 min.' }],
                13: [{ name: 'Manobra Elegante', actionType: 'bonus', desc: 'Ação bônus para ganhar vantagem no próximo teste de Acrobacia ou Atletismo neste turno.' }],
                17: [{ name: 'Mestre Duelista', max: 1, recovery: 'short', desc: 'Se errar uma jogada de ataque, pode rolar novamente com vantagem (1x por descanso curto ou longo).' }]
            }
        },
        {
            id: 'phantom',
            name: 'Fantasma',
            source: 'TCE',
            desc: 'Canaliza sussurros dos mortos para ganhar proficiências temporárias, causar dano necrótico e colher almas.',
            featuresByLevel: {
                3: [{ name: 'Sussurros dos Mortos & Lamentos do Túmulo', max: 2, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Após descanso, ganha proficiência em 1 perícia ou ferramenta à escolha. Ao aplicar Ataque Furtivo, causa metade dos dados de Furtivo como necrótico a 2ª criatura a 30 ft. (usos = prof.).' }],
                9: [{ name: 'Símbolos dos Partidos', actionType: 'reaction', desc: 'Reação quando criatura morre a 30 ft.: cria Bugiganga de Alma (máx. prof.). Dá vantagem em TR de CON e Morte; destruir permite usar Lamentos sem gasto ou fazer 1 pergunta à alma.' }],
                13: [{ name: 'Caminhada Fantasma', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus (10 min): voo 10 ft., ataques contra você têm desvantagem e atravessa paredes/objetos.' }],
                17: [{ name: 'Amigo da Morte', desc: 'Lamentos do Túmulo causa dano necrótico tanto no 1º quanto no 2º alvo. Se iniciar descanso longo sem Bugigangas de Alma, ganha 1 automaticamente.' }]
            }
        },
        {
            id: 'soulknife',
            name: 'Lâmina Espiritual (Soulknife)',
            source: 'TCE',
            desc: 'Manifesta lâminas psíquicas que não deixam feridas e usa Dados de Energia Psiônica para telepatia e precisão.',
            featuresByLevel: {
                3: [{ name: 'Poder Psiônico & Lâminas Psíquicas', actionType: 'bonus', max: 4, recovery: 'long', roll: '1d6', scaleRule: 'psionic_energy', desc: 'Dados Psiônicos (2 × prof.): Talento Psiônico (+dado em teste falho) e Sussurros Psíquicos (telepatia). Lâminas Psíquicas: 1d6 psíquico (arremesso 60 ft.) + ataque bônus 1d4 psíquico.' }],
                9: [{ name: 'Lâminas da Alma', actionType: 'bonus', desc: 'Lâminas Guiadas (soma Dado Psiônico ao ataque que errou) e Teleporte Psíquico (arremessa lâmina e teleporta 10 × dado em pés).' }],
                13: [{ name: 'Véu Psíquico', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: fica invisível por 1 hora (ou até atacar/forçar TR). 1x/descanso longo ou gastando 1 Dado Psiônico.' }],
                17: [{ name: 'Despedaçar a Mente', actionType: 'other', max: 1, recovery: 'long', desc: 'Ao aplicar Ataque Furtivo com Lâmina Psíquica, alvo faz TR de SAB ou fica atordoado por 1 minuto.' }]
            }
        }
    ],

    // ==========================================
    // MONGE (8 Subclasses)
    // ==========================================
    monk: [
        {
            id: 'open_hand',
            name: 'Caminho da Mão Aberta',
            source: 'PHB',
            desc: 'Mestre supremo do combate desarmado, manipulando o Chi inimigo para derrubar, empurrar ou curar a si mesmo.',
            featuresByLevel: {
                3: [{ name: 'Técnica da Mão Aberta', desc: 'Ao acertar com Rajada de Golpes: TR DES ou cai no chão; TR FOR ou empurrado 15 ft.; ou perde reações até fim do próximo turno.' }],
                6: [{ name: 'Integridade do Corpo', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: recupera PV iguais a 3 × seu nível de monge (1x por descanso longo).' }],
                11: [{ name: 'Tranquilidade', desc: 'Após descanso longo, ganha o efeito da magia Santuário até atacar ou conjurar magia ofensiva.' }],
                17: [{ name: 'Palma Vibrante', actionType: 'action', desc: 'Gasta 3 Chi ao acertar para implantar vibrações; ação para encerrar: TR CON ou cai a 0 PV (10d10 necrótico em sucesso).' }]
            }
        },
        {
            id: 'shadow',
            name: 'Caminho da Sombra',
            source: 'PHB',
            desc: 'Ninja e infiltrador místico que manipula trevas, silêncio e teleporte entre sombras.',
            featuresByLevel: {
                3: [{ name: 'Artes das Sombras', actionType: 'action', desc: 'Aprende Ilusão Menor. Gasta 2 Chi para conjurar Escuridão, Visão no Escuro, Passos sem Pegadas ou Silêncio.' }],
                6: [{ name: 'Passo das Sombras', actionType: 'bonus', desc: 'Em penumbra/escuridão, ação bônus teleporta até 60 ft. para outra sombra e ganha vantagem no próximo ataque corpo a corpo.' }],
                11: [{ name: 'Manto de Sombras', actionType: 'action', desc: 'Em penumbra/escuridão, ação para ficar invisível até atacar, conjurar magia ou entrar em luz plena.' }],
                17: [{ name: 'Oportunista', actionType: 'reaction', desc: 'Reação quando criatura a 5 ft. é atingida por outro atacante: faz 1 ataque corpo a corpo contra ela.' }]
            }
        },
        {
            id: 'four_elements',
            name: 'Caminho dos Quatro Elementos',
            source: 'PHB',
            desc: 'Usa Chi para conjurar disciplinas elementais de ar, terra, fogo e água.',
            featuresByLevel: {
                3: [{ name: 'Discípulo dos Elementos', desc: 'Aprende Sintonia Elemental e 1 Disciplina Elemental (+1 nos Nvl 6, 11 e 17), gastando Chi para efeitos como Punho do Ar Ininterrupto, Chicote de Água ou Mãos Flamejantes.' }],
                6: [{ name: 'Disciplina Elemental Adicional (Nvl 6)', desc: 'Aprende mais 1 Disciplina Elemental (acesso a efeitos de 2º/3º círculo como Despedaçar ou Lufada).' }],
                11: [{ name: 'Disciplina Elemental Adicional (Nvl 11)', desc: 'Aprende mais 1 Disciplina Elemental (acesso a efeitos como Bola de Fogo, Voo ou Forma Gasosa).' }],
                17: [{ name: 'Disciplina Elemental Adicional (Nvl 17)', desc: 'Aprende mais 1 Disciplina Elemental (acesso a efeitos como Cone de Frio, Muralha de Pedra ou Pele de Pedra).' }]
            }
        },
        {
            id: 'drunken_master',
            name: 'Caminho do Mestre Bêbado',
            source: 'XGE',
            desc: 'Engana oponentes com movimentos erráticos e acrobáticos, redirecionando ataques perdidos.',
            featuresByLevel: {
                3: [{ name: 'Técnica Bêbada', desc: 'Proficiência em Atuação e suprimentos de cervejeiro. Ao usar Rajada de Golpes, ganha benefício de Desengajar e +10 ft. de deslocamento.' }],
                6: [{ name: 'Oscilação Embriagada', actionType: 'reaction', desc: 'Levantar do chão custa apenas 5 ft. Reação (1 Chi) quando inimigo erra ataque corpo a corpo: redireciona o golpe para outra criatura a 5 ft.' }],
                11: [{ name: 'Sorte do Bêbado', desc: 'Quando tiver desvantagem em teste, ataque ou TR, pode gastar 2 Chi para cancelar a desvantagem.' }],
                17: [{ name: 'Frenesi Intoxicado', desc: 'Ao usar Rajada de Golpes, pode fazer até 3 ataques adicionais (total 5) se cada um mirar uma criatura diferente.' }]
            }
        },
        {
            id: 'kensei',
            name: 'Caminho do Kensei',
            source: 'XGE',
            desc: 'Trata armas marciais e arcos como extensões do próprio corpo, combinando lâminas e Artes Marciais.',
            featuresByLevel: {
                3: [{ name: 'Caminho do Kensei', actionType: 'bonus', roll: '1d4', desc: 'Escolhe 2 armas Kensei (1 corpo a corpo + 1 distância). Esquiva Ágil (+2 CA ao atacar desarmado segurando arma Kensei) e Tiro Kensei (ação bônus: +1d4 dano à distância).' }],
                6: [{ name: 'Uno com a Lâmina', desc: 'Armas Kensei contam como mágicas. Golpe Habilidoso (1 Chi ao acertar): soma 1 dado de Artes Marciais ao dano (1x/turno).' }],
                11: [{ name: 'Afiar a Lâmina', actionType: 'bonus', desc: 'Ação bônus (1 a 3 Chi): concede bônus mágico de +1 a +3 em ataque e dano a uma arma Kensei não mágica por 1 min.' }],
                17: [{ name: 'Precisão Infalível', desc: '1x/turno, se errar ataque com arma de monge, pode rolar a jogada de ataque novamente.' }]
            }
        },
        {
            id: 'sun_soul',
            name: 'Caminho da Alma Solar',
            source: 'XGE',
            desc: 'Projeta raios radiantes de energia vital à distância e explode em luz solar pura.',
            featuresByLevel: {
                3: [{ name: 'Raio Solar Radiante', actionType: 'action', desc: 'Ataque mágico à distância (30 ft.) usando DES que causa dano radiante igual ao dado de Artes Marciais (+1 Chi para 2 raios como ação bônus).' }],
                6: [{ name: 'Golpe de Arco Ardente', actionType: 'bonus', desc: 'Após ação de Ataque, gasta 2 Chi para conjurar Mãos Flamejantes como ação bônus (+1 Chi/círculo).' }],
                11: [{ name: 'Explosão Solar Cauterizante', actionType: 'action', roll: '2d6', desc: 'Ação: esfera radiante de 20 ft. a até 150 ft. (TR CON ou 2d6 radiante; pode gastar 1–3 Chi para +2d6 por Chi).' }],
                17: [{ name: 'Escudo Solar', actionType: 'reaction', desc: 'Emite luz plena 30 ft. Reação ao ser atingido corpo a corpo: atacante sofre 5 + mod. SAB de dano radiante.' }]
            }
        },
        {
            id: 'astral_self',
            name: 'Caminho do Eu Astral',
            source: 'TCE',
            desc: 'Manifesta braços, rosto e corpo astrais usando Sabedoria para atacar a 10 ft. com dano de força.',
            featuresByLevel: {
                3: [{ name: 'Braços do Eu Astral', actionType: 'bonus', desc: 'Ação bônus (1 Chi, 10 min): inimigos a 10 ft. fazem TR DES ou sofrem 2× dado de Artes Marciais (força). Braços dão alcance +5 ft., usam SAB em ataques/testes de FOR e causam dano de força.' }],
                6: [{ name: 'Rosto do Eu Astral', actionType: 'bonus', desc: '1 Chi (ou junto dos Braços): visão no escuro mágica 120 ft., vantagem em Intuição/Intimidação e voz amplificada ou direcionada.' }],
                11: [{ name: 'Corpo do Eu Astral', actionType: 'reaction', desc: 'Com Braços + Rosto ativos: reação reduz dano elemental em 1d10+SAB e 1x/turno soma +1 dado de Artes Marciais no dano.' }],
                17: [{ name: 'Eu Astral Desperto', actionType: 'bonus', desc: '5 Chi ativa forma completa: +2 CA e pode fazer 3 ataques desarmados na ação de Ataque.' }]
            }
        },
        {
            id: 'mercy',
            name: 'Caminho da Misericórdia',
            source: 'TCE',
            desc: 'Manipula a força vital para curar ferimentos e doenças com um toque ou infligir necrose debilitante.',
            featuresByLevel: {
                3: [{ name: 'Mãos de Cura & Mãos de Dano', desc: 'Mãos de Cura (1 Chi ou substitui golpe da Rajada): cura 1 dado de Artes Marciais + mod. SAB. Mãos de Dano (1 Chi ao acertar): +1 dado de Artes Marciais + mod. SAB necrótico.' }],
                6: [{ name: 'Toque do Médico', desc: 'Mãos de Cura remove cego, surdo, paralisado, envenenado ou atordoado. Mãos de Dano impõe Envenenado até fim do próximo turno sem TR.' }],
                11: [{ name: 'Rajada de Cura e Dano', desc: 'Substitui cada golpe da Rajada por Mãos de Cura sem Chi extra e usa Mãos de Dano 1x/turno grátis.' }],
                17: [{ name: 'Mão da Misericórdia Suprema', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (5 Chi): revive criatura morta há até 24h com 4d10 + mod. SAB PV e remove condições/doenças.' }]
            }
        }
    ],

    // ==========================================
    // PALADINO (7 Subclasses)
    // ==========================================
    paladin: [
        {
            id: 'devotion',
            name: 'Juramento da Devoção',
            source: 'PHB',
            desc: 'O ideal do cavaleiro branco: honra, justiça, luz sagrada e proteção contra corrupção e encantamentos.',
            spellsByLevel: {
                3: ['sp_protection_from_evil_and_good', 'sp_sanctuary'],
                5: ['sp_lesser_restoration', 'sp_zone_of_truth'],
                9: ['sp_beacon_of_hope', 'sp_dispel_magic'],
                13: ['sp_freedom_of_movement', 'sp_guardian_of_faith'],
                17: ['sp_commune', 'sp_flame_strike']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Arma Sagrada & Expulsar Profanos', actionType: 'action', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Arma Sagrada (1A): soma mod. CAR no ataque de 1 arma por 1 min e emite luz 20/40 ft. Expulsar Profanos (1A): corruptores/mortos-vivos a 30 ft. fazem TR SAB ou fogem.' }],
                7: [{ name: 'Aura da Devoção', defenses: 'Imunidade a ser enfeitiçado (aura 10 ft.)', desc: 'Você e aliados a até 10 ft. (30 ft. Nvl 18) não podem ser enfeitiçados.' }],
                15: [{ name: 'Pureza de Espírito', desc: 'Você está permanentemente sob os efeitos da magia Proteção contra o Bem e o Mal.' }],
                20: [{ name: 'Aura Sagrada (Avatar)', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (1 min): luz solar 30 ft., inimigos na luz sofrem 10 radiante/turno e vantagem em TR contra magias de corruptores/mortos-vivos.' }]
            }
        },
        {
            id: 'ancients',
            name: 'Juramento dos Antigos',
            source: 'PHB',
            desc: 'Cavaleiro feérico que preserva a luz, a vida e a natureza contra as trevas e a magia hostil.',
            spellsByLevel: {
                3: ['sp_ensnaring_strike', 'sp_speak_with_animals'],
                5: ['sp_moonbeam', 'sp_misty_step'],
                9: ['sp_plant_growth', 'sp_protection_from_energy'],
                13: ['sp_ice_storm', 'sp_stoneskin'],
                17: ['sp_commune_with_nature', 'sp_tree_stride']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Ira da Natureza & Expulsar os Infiéis', actionType: 'action', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Ira da Natureza (1A): vinhas prendem 1 alvo a 10 ft. (TR FOR/DES). Expulsar os Infiéis (1A): feéricos/corruptores a 30 ft. fazem TR SAB ou fogem.' }],
                7: [{ name: 'Aura de Proteção contra Magia', defenses: 'Resistência ao dano de magias (aura 10 ft.)', desc: 'Você e aliados a até 10 ft. (30 ft. Nvl 18) têm resistência contra o dano de magias.' }],
                15: [{ name: 'Sentinela Imortal', max: 1, recovery: 'long', desc: 'Ao cair a 0 PV sem morte instantânea, pode ficar com 1 PV (1x/descanso longo). Não sofre efeitos da velhice.' }],
                20: [{ name: 'Campeão Ancião', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (1 min): cura 10 PV/turno, conjura magias de paladino de 1A como ação bônus e inimigos a 10 ft. têm desv. em TR contra suas magias.' }]
            }
        },
        {
            id: 'vengeance',
            name: 'Juramento da Vingança',
            source: 'PHB',
            desc: 'Caçador implacável que pune transgressores perseguindo alvos com votos de inimizade.',
            spellsByLevel: {
                3: ['sp_bane', 'sp_hunters_mark'],
                5: ['sp_hold_person', 'sp_misty_step'],
                9: ['sp_haste', 'sp_protection_from_energy'],
                13: ['sp_banishment', 'sp_dimension_door'],
                17: ['sp_hold_monster', 'sp_scrying']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Abjurar Inimigo & Voto de Inimizade', actionType: 'bonus', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Voto de Inimizade (1BA): vantagem em ataques contra 1 alvo a 10 ft. por 1 min. Abjurar Inimigo (1A): alvo a 60 ft. faz TR SAB ou fica amedrontado e deslocamento 0.' }],
                7: [{ name: 'Vingador Implacável', desc: 'Ao acertar ataque de oportunidade, move até metade do deslocamento sem provocar ataques de oportunidade.' }],
                15: [{ name: 'Alma da Vingança', actionType: 'reaction', desc: 'Reação quando o alvo do seu Voto de Inimizade faz um ataque: faz 1 ataque corpo a corpo contra ele.' }],
                20: [{ name: 'Anjo Vingador', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (1 hora): asas com voo 60 ft. e aura de 30 ft. que amedronta inimigos (TR SAB).' }]
            }
        },
        {
            id: 'conquest',
            name: 'Juramento da Conquista',
            source: 'XGE',
            desc: 'Cavaleiro tirânico que esmaga a esperança dos inimigos através do terror absoluto e domínio de campo.',
            spellsByLevel: {
                3: ['sp_armor_of_agathys', 'sp_command'],
                5: ['sp_hold_person', 'sp_spiritual_weapon'],
                9: ['sp_bestow_curse', 'sp_fear'],
                13: ['sp_dominate_beast', 'sp_stoneskin'],
                17: ['sp_cloudkill', 'sp_dominate_person']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Presença Conquistadora & Golpe Guiado', actionType: 'action', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Presença Conquistadora (1A): inimigos a 30 ft. fazem TR SAB ou ficam amedrontados por 1 min. Golpe Guiado: +10 em 1 jogada de ataque.' }],
                7: [{ name: 'Aura da Conquista', desc: 'Inimigos amedrontados por você a até 10 ft. (30 ft. Nvl 18) têm deslocamento 0 e sofrem dano psíquico igual à metade do nível de paladino no início do turno.' }],
                15: [{ name: 'Repreensão Desdenhosa', desc: 'Qualquer criatura que o acertar com um ataque sofre dano psíquico igual ao seu mod. de CAR (mín. 1).' }],
                20: [{ name: 'Conquistador Invencível', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (1 min): resistência a todo dano, faz +1 ataque na ação de Ataque e crítico em 19–20.' }]
            }
        },
        {
            id: 'redemption',
            name: 'Juramento da Redenção',
            source: 'XGE',
            desc: 'Pacificador que busca resolver conflitos com diplomacia e usa violência apenas para punir agressores.',
            spellsByLevel: {
                3: ['sp_sanctuary', 'sp_sleep'],
                5: ['sp_calm_emotions', 'sp_hold_person'],
                9: ['sp_counterspell', 'sp_hypnotic_pattern'],
                13: ['sp_otilukes_resilient_sphere', 'sp_stoneskin'],
                17: ['sp_hold_monster', 'sp_wall_of_force']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Emissário da Paz & Repreender o Violento', actionType: 'reaction', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Emissário (1BA): +5 Persuasão por 10 min. Repreender (reação): atacante a 30 ft. que feriu aliado faz TR SAB ou sofre o mesmo dano em radiante (metade em sucesso).' }],
                7: [{ name: 'Aura do Guardião', actionType: 'reaction', desc: 'Reação quando aliado a até 10 ft. (30 ft. Nvl 18) sofre dano: você assume o dano no lugar dele.' }],
                15: [{ name: 'Espírito Protetor', desc: 'No fim do seu turno em combate, se estiver com menos da metade dos PV (e > 0), recupera 1d6 + metade do nível de paladino em PV.' }],
                20: [{ name: 'Emissário da Redenção', defenses: 'Resistência a todo dano de criaturas que você não atacou', desc: 'Resistência permanente a todo dano de criaturas que você não atacou/feriu e devolve metade do dano em radiante.' }]
            }
        },
        {
            id: 'glory',
            name: 'Juramento da Glória',
            source: 'TCE',
            desc: 'Herói atlético e inspirador que realiza feitos lendários, concede PV temporários e acelera aliados.',
            spellsByLevel: {
                3: ['sp_guiding_bolt', 'sp_heroism'],
                5: ['sp_enhance_ability', 'sp_magic_weapon'],
                9: ['sp_haste', 'sp_protection_from_energy'],
                13: ['sp_compulsion', 'sp_freedom_of_movement'],
                17: ['sp_commune', 'sp_flame_strike']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Atleta Inigualável & Destruição Inspiradora', actionType: 'bonus', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Atleta (1BA, 10 min): vant. Atletismo/Acrobacia, dobra carga e +10 ft. salto. Destruição Inspiradora (1BA após Smite): distribui 2d8 + nível em PV temp. a aliados a 30 ft.' }],
                7: [{ name: 'Aura da Vivacidade', desc: 'Seu deslocamento aumenta em +10 ft. e aliados que iniciarem o turno a até 5 ft. (10 ft. Nvl 18) ganham +10 ft. de deslocamento.' }],
                15: [{ name: 'Defesa Gloriosa', actionType: 'reaction', max: 2, recovery: 'long', scaleRule: 'cha_mod', desc: 'Reação quando você ou aliado a 10 ft. é atingido: soma mod. CAR à CA; se errar, faz 1 ataque contra o agressor (usos = mod. CAR).' }],
                20: [{ name: 'Lenda Viva', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus (1 min): vantagem em testes de CAR, 1x/turno transforma erro de arma em acerto e reação repete TR falho.' }]
            }
        },
        {
            id: 'watchers',
            name: 'Juramento dos Observadores',
            source: 'TCE',
            desc: 'Sentinela vigilante que protege o Plano Material contra aberrações, celestiais, elementais, feéricos e corruptores.',
            spellsByLevel: {
                3: ['sp_alarm', 'sp_detect_magic'],
                5: ['sp_moonbeam', 'sp_see_invisibility'],
                9: ['sp_counterspell', 'sp_nondetection'],
                13: ['sp_aura_of_purity', 'sp_banishment'],
                17: ['sp_hold_monster', 'sp_scrying']
            },
            featuresByLevel: {
                3: [{ name: 'Canalizar Divindade: Vontade do Observador & Abjurar Extraplanares', actionType: 'action', max: 1, recovery: 'short', desc: '1 uso/Descanso Curto. Vontade (1A, 1 min): vantagem em TR INT/SAB/CAR para você e aliados (mod. CAR). Abjurar (1A): extraplanares a 30 ft. fazem TR SAB ou fogem.' }],
                7: [{ name: 'Aura da Sentinela', initiativeProf: true, desc: 'Você e aliados a até 10 ft. (30 ft. Nvl 18) somam seu bônus de proficiência nas jogadas de Iniciativa.' }],
                15: [{ name: 'Repreensão Vigilante', actionType: 'reaction', roll: '2d8', desc: 'Reação quando você ou aliado a 30 ft. passa em TR INT/SAB/CAR: causa 2d8 + mod. CAR de dano de força ao conjurador.' }],
                20: [{ name: 'Baluarte Mortal', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus (1 min): Visão Verdadeira 120 ft., vantagem contra extraplanares e acertos forçam TR CAR ou banem o alvo.' }]
            }
        }
    ],

    // ==========================================
    // PATRULHEIRO (7 Subclasses)
    // ==========================================
    ranger: [
        {
            id: 'hunter',
            name: 'Caçador',
            source: 'PHB',
            desc: 'Especialista em abater monstros gigantes ou hordas inteiras com técnicas marciais versáteis.',
            featuresByLevel: {
                3: [{ name: 'Presa do Caçador (Matador de Colossos)', roll: '1d8', desc: '1x/turno, ao acertar criatura ferida com arma, causa +1d8 extra (ou escolha Matador de Gigantes / Destruidor de Hordas).' }],
                7: [{ name: 'Táticas Defensivas', desc: 'Defesa contra Múltiplos Ataques (-4 em ataques seguintes no turno), Escapar da Horda ou Vontade de Aço.' }],
                11: [{ name: 'Multiataque (Saraivada / Ataque Giratório)', actionType: 'action', desc: 'Ação: ataques à distância contra todos em raio de 10 ft. (Saraivada) ou corpo a corpo contra todos a 5 ft. (Giratório).' }],
                15: [{ name: 'Defesa Superior do Caçador', actionType: 'reaction', desc: 'Esquiva Sobrenatural (reação reduz dano à metade), Evasão ou Virar a Maré.' }]
            }
        },
        {
            id: 'beast_master',
            name: 'Mestre das Bestas',
            source: 'PHB',
            desc: 'Luta lado a lado com um Companheiro Primordial (Terra, Céu ou Mar) ligado espiritualmente a você.',
            featuresByLevel: {
                3: [{ name: 'Companheiro Primordial (TCE)', actionType: 'bonus', desc: 'Invoca Besta da Terra, Céu ou Mar (PV = 5 + 5 × nível). Comanda com ação bônus ou sacrificando 1 ataque seu.' }],
                7: [{ name: 'Treinamento Excepcional', desc: 'Ataques do companheiro contam como mágicos; se não atacar, pode Disparar, Desengajar ou Ajudar como ação bônus.' }],
                11: [{ name: 'Fúria Bestial', desc: 'Quando você comanda seu companheiro a realizar a ação de Ataque, ele faz dois ataques.' }],
                15: [{ name: 'Compartilhar Magias', desc: 'Magias com alvo "Pessoal" conjuradas por você também afetam seu companheiro a até 30 ft.' }]
            }
        },
        {
            id: 'gloom_stalker',
            name: 'Perseguidor Obscuro (Gloom Stalker)',
            source: 'XGE',
            desc: 'Predador das sombras que soma Sabedoria na Iniciativa, ataca com letalidade no 1º turno e é invisível no escuro.',
            spellsByLevel: {
                3: ['sp_disguise_self'],
                5: ['sp_rope_trick'],
                9: ['sp_fear'],
                13: ['sp_greater_invisibility'],
                17: ['sp_seeming']
            },
            featuresByLevel: {
                3: [{ name: 'Emboscador Terrível & Visão Umbral', initiativeAbility: 'wis', roll: '1d8', desc: 'Soma mod. SAB na Iniciativa. 1º turno: +10 ft. deslocamento e 1 ataque extra (+1d8). Visão no Escuro +30 ft. e invisível no escuro contra visão no escuro.' }],
                7: [{ name: 'Mente de Ferro', grantSaveProf: ['wis'], desc: 'Você ganha proficiência automática em Testes de Resistência de Sabedoria.' }],
                11: [{ name: 'Rajada do Perseguidor', desc: '1x/turno, quando errar um ataque com arma, pode fazer outro ataque com arma imediatamente.' }],
                15: [{ name: 'Esquiva Sombria', actionType: 'reaction', desc: 'Reação quando atacado sem vantagem: impõe desvantagem nessa jogada de ataque.' }]
            }
        },
        {
            id: 'horizon_walker',
            name: 'Andarilho do Horizonte',
            source: 'XGE',
            desc: 'Guardião planar que converte ataques em dano de força, teleporta entre golpes e atravessa o Plano Etéreo.',
            spellsByLevel: {
                3: ['sp_protection_from_evil_and_good'],
                5: ['sp_misty_step'],
                9: ['sp_haste'],
                13: ['sp_banishment'],
                17: ['sp_teleportation_circle']
            },
            featuresByLevel: {
                3: [{ name: 'Detectar Portal & Guerreiro Planar', actionType: 'bonus', roll: '1d8', desc: 'Ação: detecta portal planar a 1 milha (1x/descanso). Ação bônus: próximo acerto no turno converte todo dano em Força e soma +1d8 força (+2d8 Nvl 11).' }],
                7: [{ name: 'Passo Etéreo', actionType: 'bonus', max: 1, recovery: 'short', desc: 'Ação bônus: conjura Forma Etérea até o fim do turno atual (1x por descanso curto ou longo).' }],
                11: [{ name: 'Golpe Distante', desc: 'Ao usar a ação de Ataque, teleporta 10 ft. antes de cada ataque; se atacar 2 alvos diferentes, faz 1 terceiro ataque contra um 3º alvo.' }],
                15: [{ name: 'Defesa Espectral', actionType: 'reaction', desc: 'Reação ao sofrer dano de um ataque: ganha resistência a todo o dano daquele ataque.' }]
            }
        },
        {
            id: 'monster_slayer',
            name: 'Matador de Monstros',
            source: 'XGE',
            desc: 'Caçador de criaturas sobrenaturais que analisa imunidades, marca presas e cancela magias e teleportes.',
            spellsByLevel: {
                3: ['sp_protection_from_evil_and_good'],
                5: ['sp_zone_of_truth'],
                9: ['sp_magic_circle'],
                13: ['sp_banishment'],
                17: ['sp_hold_monster']
            },
            featuresByLevel: {
                3: [{ name: 'Sentido do Caçador & Presa do Matador', actionType: 'bonus', roll: '1d6', desc: 'Ação (usos = mod. SAB): descobre imunidades, resistências e vulnerabilidades de 1 criatura a 60 ft. Ação bônus: marca presa para +1d6 extra no 1º acerto/turno.' }],
                7: [{ name: 'Defesa Sobrenatural', roll: '1d6', desc: 'Soma +1d6 em Testes de Resistência e testes para escapar de agarrão feitos contra sua Presa do Matador.' }],
                11: [{ name: 'Nêmesis do Conjurador', actionType: 'reaction', max: 1, recovery: 'short', desc: 'Reação quando criatura a 60 ft. conjura magia ou teleporta: TR SAB ou a magia/teleporte falha e é desperdiçada.' }],
                15: [{ name: 'Contra-Ataque do Matador', actionType: 'reaction', desc: 'Reação quando sua Presa do Matador força um TR: faz 1 ataque contra ela; se acertar, você passa automaticamente no TR.' }]
            }
        },
        {
            id: 'fey_wanderer',
            name: 'Andarilho Feérico',
            source: 'TCE',
            desc: 'Imbuído pela magia de Faéria, soma Sabedoria em testes de Carisma, causa dano psíquico e reflete encantamentos.',
            spellsByLevel: {
                3: ['sp_charm_person'],
                5: ['sp_misty_step'],
                9: ['sp_dispel_magic'],
                13: ['sp_dimension_door'],
                17: ['sp_mislead']
            },
            featuresByLevel: {
                3: [{ name: 'Golpes Terríveis & Glamour de Outro Mundo', roll: '1d4', desc: 'Causa +1d4 psíquico extra em cada criatura 1x/turno (+1d6 Nvl 11). Soma mod. SAB em todos os testes de Carisma e ganha 1 perícia social.' }],
                7: [{ name: 'Reviravolta Sedutora', actionType: 'reaction', desc: 'Vantagem em TR contra enfeitiçado/amedrontado. Reação quando alguém a 120 ft. passa em TR contra medo/encanto: transfere para outro alvo (TR SAB).' }],
                11: [{ name: 'Reforços Feéricos', desc: 'Aprende Invocar Feérico (1x/dia grátis e pode conjurar sem concentração durando 1 min).' }],
                15: [{ name: 'Andarilho Nebuloso', max: 2, recovery: 'long', scaleRule: 'wis_mod', desc: 'Conjura Passo Nebuloso grátis (usos = mod. SAB) e pode levar 1 criatura voluntária a 5 ft. junto.' }]
            }
        },
        {
            id: 'swarmkeeper',
            name: 'Guardião do Enxame',
            source: 'TCE',
            desc: 'Cercado por espíritos da natureza em forma de enxame que causam dano extra, movem inimigos ou carregam você.',
            spellsByLevel: {
                3: ['sp_faerie_fire', 'sp_mage_hand'],
                5: ['sp_web'],
                9: ['sp_gaseous_form'],
                13: ['sp_arcane_eye'],
                17: ['sp_insect_plague']
            },
            featuresByLevel: {
                3: [{ name: 'Enxame Reunido', roll: '1d6', desc: '1x/turno ao acertar ataque: causa +1d6 perfurante (1d8 Nvl 11), move o alvo 15 ft. (TR FOR) ou move você 5 ft. sem ataques de oportunidade.' }],
                7: [{ name: 'Maré Retorcida', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Ação bônus (1 min, usos = prof.): ganha voo 10 ft. com pairar.' }],
                11: [{ name: 'Enxame Poderoso', desc: 'Dano do Enxame sobe para 1d8; mover alvo pode derrubá-lo e mover você concede meia cobertura (+2 CA).' }],
                15: [{ name: 'Dispersão Enxameante', actionType: 'reaction', max: 5, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Reação ao sofrer dano: ganha resistência àquele dano e teleporta 30 ft. em nuvem de enxame (usos = prof.).' }]
            }
        }
    ]


};
// ==========================================
// SUBCLASSES OFICIAIS — CLASSES CONJURADORAS
// (PHB / XGE / TCE • 2014 • 55 Subclasses)
// ==========================================

export const CASTER_SUBCLASSES = {
    // ==========================================
    // ARTÍFICE (4 Subclasses — TCE)
    // ==========================================
    artificer: [
        {
            id: 'alchemist',
            name: 'Alquimista',
            source: 'TCE',
            desc: 'Combina reagentes arcanos para produzir elixires experimentais, curas potencializadas e dano ácido/venenoso.',
            spellsByLevel: {
                3: ['sp_healing_word', 'sp_ray_of_sickness'],
                5: ['sp_flaming_sphere', 'sp_melfs_acid_arrow'],
                9: ['sp_gaseous_form', 'sp_mass_healing_word'],
                13: ['sp_blight', 'sp_death_ward'],
                17: ['sp_cloudkill', 'sp_raise_dead']
            },
            featuresByLevel: {
                3: [{ name: 'Elixir Experimental', actionType: 'action', max: 1, recovery: 'long', desc: 'Após descanso longo (ou gastando 1 espaço), cria elixires (Cura 2d4+INT, Rapidez +10 ft., Resiliência +1 CA, Ousadia +1d4, Voo 10 ft. ou Transformação).' }],
                5: [{ name: 'Savant Alquímico', desc: 'Usando suprimentos de alquimista como foco, soma mod. INT a 1 rolagem de cura ou dano de ácido, fogo, necrótico ou veneno.' }],
                9: [{ name: 'Reagentes Restauradores', actionType: 'action', max: 2, recovery: 'long', scaleRule: 'int_mod', desc: 'Elixires concedem 2d6 + mod. INT PV temp. Conjura Restauração Menor sem espaço (usos = mod. INT).' }],
                15: [{ name: 'Maestria Química', defenses: 'Resistência a dano de Ácido e Veneno; Imunidade à condição Envenenado', desc: 'Resistência a ácido/veneno, imunidade a envenenado e conjura Restauração Maior e Cura Completa 1x/dia grátis.' }]
            }
        },
        {
            id: 'armorer',
            name: 'Armeiro',
            source: 'TCE',
            desc: 'Modifica uma armadura para funcionar como segunda pele arcana, alternando entre os modelos Guardião e Infiltrador.',
            proficiencies: { armor: ['heavy'] },
            spellsByLevel: {
                3: ['sp_magic_missile', 'sp_thunderwave'],
                5: ['sp_mirror_image', 'sp_shatter'],
                9: ['sp_hypnotic_pattern', 'sp_lightning_bolt'],
                13: ['sp_fire_shield', 'sp_greater_invisibility'],
                17: ['sp_passwall', 'sp_wall_of_force']
            },
            featuresByLevel: {
                3: [{ name: 'Armadura Arcana (Guardião / Infiltrador)', actionType: 'bonus', desc: 'Proficiência em armadura pesada e ignora requisito de FOR. Guardião: Manoplas Trovejantes (1d8 trovão com INT, impõe desv.) e Campo Defensivo (PV temp. = nível). Infiltrador: Lançador de Raios (1d6 elétrico com INT) e +5 ft. deslocamento.' }],
                5: [{ name: 'Ataque Extra (Armeiro)', desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.' }],
                9: [{ name: 'Modificações de Armadura', desc: 'Sua Armadura Arcana conta como peças separadas (peito, botas, braçadeiras e arma) para infusões e ganha +2 infusões conhecidas.' }],
                15: [{ name: 'Armadura Aperfeiçoada', actionType: 'reaction', desc: 'Guardião: reação puxa criatura a 30 ft. (TR FOR) e ataca. Infiltrador: Lançador de Raios brilha o alvo (vantagem no próximo ataque e +1d6 elétrico).' }]
            }
        },
        {
            id: 'artillerist',
            name: 'Artilheiro',
            source: 'TCE',
            desc: 'Especialista em invocar Canhões Místicos (Lança-Chamas, Balista de Força ou Protetor) e canalizar magias destrutivas.',
            spellsByLevel: {
                3: ['sp_shield', 'sp_thunderwave'],
                5: ['sp_scorching_ray', 'sp_shatter'],
                9: ['sp_fireball', 'sp_wind_wall'],
                13: ['sp_ice_storm', 'sp_wall_of_fire'],
                17: ['sp_cone_of_cold', 'sp_wall_of_force']
            },
            featuresByLevel: {
                3: [{ name: 'Canhão Místico', actionType: 'bonus', max: 1, recovery: 'long', roll: '2d8', desc: 'Cria canhão por 1h (1x grátis/dia ou espaço). Ação bônus: Lança-Chamas (cone 15 ft., 2d8 fogo), Balista (120 ft., 2d8 força) ou Protetor (1d8+INT PV temp. em 10 ft.).' }],
                5: [{ name: 'Arma de Fogo Arcana', roll: '1d8', desc: 'Ao conjurar magia de artífice através da sua varinha/bastão/cajado rúnico, soma +1d8 em 1 rolagem de dano.' }],
                9: [{ name: 'Canhão Explosivo', actionType: 'action', roll: '3d8', desc: 'Dano do Canhão sobe para 3d8 e pode detoná-lo como ação (TR DES a 20 ft. ou 3d8 força).' }],
                15: [{ name: 'Posição Fortificada', desc: 'Pode manter 2 Canhões Místicos ativos ao mesmo tempo e aliados a 10 ft. deles ganham meia cobertura (+2 CA/TR DES).' }]
            }
        },
        {
            id: 'battle_smith',
            name: 'Ferreiro de Batalha (Battle Smith)',
            source: 'TCE',
            desc: 'Combate na linha de frente usando Inteligência com armas mágicas ao lado de um Defensor de Aço.',
            proficiencies: { weapons: ['martial'] },
            spellsByLevel: {
                3: ['sp_heroism', 'sp_shield'],
                5: ['sp_branding_smite', 'sp_warding_bond'],
                9: ['sp_aura_of_vitality', 'sp_conjure_barrage'],
                13: ['sp_aura_of_purity', 'sp_fire_shield'],
                17: ['sp_banishing_smite', 'sp_mass_cure_wounds']
            },
            featuresByLevel: {
                3: [{ name: 'Pronto para Batalha & Defensor de Aço', actionType: 'bonus', desc: 'Proficiência em armas marciais e usa INT em ataque/dano com armas mágicas. Acompanhado por um Defensor de Aço comandado com ação bônus.' }],
                5: [{ name: 'Ataque Extra (Ferreiro de Batalha)', desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.' }],
                9: [{ name: 'Choque Arcano', max: 2, recovery: 'long', scaleRule: 'int_mod', roll: '2d6', desc: 'Ao acertar com arma mágica (ou o Defensor acertar): +2d6 força no alvo ou cura 2d6 PV a aliado a 30 ft. (4d6 Nvl 15; usos = mod. INT).' }],
                15: [{ name: 'Defensor Aprimorado', desc: 'Choque Arcano sobe para 4d6, Defensor de Aço ganha +2 CA e sua reação Defletir Ataque causa 1d4+INT de força ao atacante.' }]
            }
        }
    ],

    // ==========================================
    // BARDO (7 Subclasses — PHB / XGE / TCE)
    // ==========================================
    bard: [
        {
            id: 'lore',
            name: 'Colégio do Conhecimento',
            source: 'PHB',
            desc: 'Bardos eruditos que usam palavras afiadas para distrair inimigos e aprendem segredos mágicos antecipadamente.',
            featuresByLevel: {
                3: [{ name: 'Proficiências Bônus & Palavras Cortantes', actionType: 'reaction', desc: 'Ganha 3 perícias. Reação: gasta 1 Inspiração de Bardo para subtrair o dado do ataque, teste ou dano de criatura a 60 ft.' }],
                6: [{ name: 'Segredos Mágicos Adicionais', desc: 'Aprende 2 magias de qualquer classe (de círculo que possa conjurar).' }],
                14: [{ name: 'Perícia Inigualável', desc: 'Ao fazer um teste de habilidade, pode gastar 1 Inspiração de Bardo e somar o dado ao resultado.' }]
            }
        },
        {
            id: 'valor',
            name: 'Colégio do Valor',
            source: 'PHB',
            desc: 'Skalds e menestréis de guerra que inspiram aliados em batalha e lutam com armadura média e escudo.',
            proficiencies: { armor: ['medium', 'shield'], weapons: ['martial'] },
            featuresByLevel: {
                3: [{ name: 'Inspiração em Combate', desc: 'Aliados com sua Inspiração podem somar o dado ao dano de arma ou usar reação para somar o dado à CA contra 1 ataque.' }],
                6: [{ name: 'Ataque Extra (Valor)', desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.' }],
                14: [{ name: 'Magia de Batalha', actionType: 'bonus', desc: 'Quando usar sua ação para conjurar uma magia de bardo, pode fazer 1 ataque com arma como ação bônus.' }]
            }
        },
        {
            id: 'glamour',
            name: 'Colégio do Glamour',
            source: 'XGE',
            desc: 'Imbuído pela beleza sedutora de Faéria, reposiciona aliados no campo de batalha e cativa plateias.',
            featuresByLevel: {
                3: [{ name: 'Manto da Inspiração & Performance Cativante', actionType: 'bonus', desc: 'Ação bônus (1 Inspiração): até mod. CAR aliados a 60 ft. ganham 5 PV temp. (escala até 14) e usam reação para mover sem atq. de oportunidade.' }],
                6: [{ name: 'Manto da Majestade', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus (1 min, conc.): conjura Comando como ação bônus a cada turno sem gastar espaços (alvos enfeitiçados falham automaticamente).' }],
                14: [{ name: 'Majestade Inquebrável', actionType: 'bonus', max: 1, recovery: 'short', desc: 'Ação bônus (1 min): inimigos que tentarem atacá-lo precisam passar em TR de CAR ou escolher outro alvo.' }]
            }
        },
        {
            id: 'swords',
            name: 'Colégio das Espadas',
            source: 'XGE',
            desc: 'Acróbata marcial que usa armas como foco de conjuração e executa Floreios de Lâmina com Inspiração.',
            proficiencies: { armor: ['medium'], weapons: ['cimitarra'] },
            featuresByLevel: {
                3: [{ name: 'Estilo de Luta & Floreio de Lâmina', desc: 'Escolhe Duelismo ou Combate com Duas Armas. Ao atacar: +10 ft. deslocamento e pode gastar 1 Inspiração para Floreio Defensivo (+dado na CA), Cortante (dano extra em adjacente) ou Móvel (empurra).' }],
                6: [{ name: 'Ataque Extra (Espadas)', desc: 'Você pode atacar duas vezes sempre que realizar a ação de Ataque no seu turno.' }],
                14: [{ name: 'Floreio do Mestre', desc: 'Sempre que usar um Floreio de Lâmina, pode rolar 1d6 em vez de gastar um dado de Inspiração de Bardo.' }]
            }
        },
        {
            id: 'whispers',
            name: 'Colégio dos Sussurros',
            source: 'XGE',
            desc: 'Espião sombrio que inflige dano psíquico com lâminas, semeia paranoia e rouba sombras de mortos.',
            featuresByLevel: {
                3: [{ name: 'Lâminas Psíquicas & Palavras de Terror', roll: '2d6', desc: 'Ao acertar com arma, gasta 1 Inspiração para causar +2d6 psíquico (3d6 Nvl 5, 5d6 Nvl 10, 8d6 Nvl 15). Conversar 1 min amedronta o alvo (TR SAB).' }],
                6: [{ name: 'Manto dos Sussurros', actionType: 'reaction', max: 1, recovery: 'short', desc: 'Reação quando humanoide morre a 30 ft.: captura a sombra e assume a aparência e memórias superficiais dele por 1 hora.' }],
                14: [{ name: 'Conhecimento das Sombras', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: sussurra a criatura a 30 ft. (TR SAB): fica enfeitiçada e obedece por medo de segredos revelados por 8 horas.' }]
            }
        },
        {
            id: 'creation',
            name: 'Colégio da Criação',
            source: 'TCE',
            desc: 'Tece a Canção da Criação para materializar objetos do nada e animar itens em combate.',
            featuresByLevel: {
                3: [{ name: 'Centelha de Potencial & Performance da Criação', actionType: 'action', max: 1, recovery: 'long', desc: 'Inspiração de Bardo dá efeito extra (vantagem em teste, dano trovejante em ataque ou PV temp. em TR). Ação cria 1 objeto não mágico (valor máx. 20 × nível em po).' }],
                6: [{ name: 'Item Animador', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: anima 1 objeto Grande ou menor a 30 ft. como Item Dançante por 1 hora (comandado com ação bônus).' }],
                14: [{ name: 'Crescendo Criativo', desc: 'Performance da Criação ignora limite de valor em ouro e pode criar até mod. CAR objetos de uma vez.' }]
            }
        },
        {
            id: 'eloquence',
            name: 'Colégio da Eloquência',
            source: 'TCE',
            desc: 'Mestre da retórica que garante mínimo 10 em testes sociais e reduz os TR dos inimigos.',
            featuresByLevel: {
                3: [{ name: 'Língua de Prata & Palavras Perturbadoras', actionType: 'bonus', desc: 'Persuasão e Enganação tratam d20 < 10 como 10. Ação bônus (1 Inspiração): subtrai o dado do próximo TR de 1 criatura a 60 ft.' }],
                6: [{ name: 'Inspiração Inabalável & Fala Universal', desc: 'Se aliado falhar usando sua Inspiração, ele mantém o dado. Ação: qualquer criatura entende suas palavras por 1 hora.' }],
                14: [{ name: 'Inspiração Contagiante', actionType: 'reaction', desc: 'Reação quando aliado passa usando sua Inspiração: concede outro dado de inspiração a outro aliado a 60 ft. sem gastar usos.' }]
            }
        }
    ],

    // ==========================================
    // BRUXO (7 Subclasses — PHB / XGE / TCE)
    // ==========================================
    warlock: [
        {
            id: 'archfey',
            name: 'A Arquifada (Archfey)',
            source: 'PHB',
            desc: 'Pacto com um lorde ou dama das fadas, dominando encantamentos, ilusões e fugas nebulosas.',
            featuresByLevel: {
                1: [{ name: 'Presença Feérica', actionType: 'action', max: 1, recovery: 'short', desc: 'Ação: criaturas em cubo de 10 ft. adjacente fazem TR SAB ou ficam enfeitiçadas ou amedrontadas até o fim do próximo turno.' }],
                6: [{ name: 'Fuga Nebulosa', actionType: 'reaction', max: 1, recovery: 'short', desc: 'Reação ao sofrer dano: fica invisível e teleporta até 60 ft. para um espaço desocupado.' }],
                10: [{ name: 'Defesas Sedutoras', actionType: 'reaction', defenses: 'Imunidade a ser enfeitiçado', desc: 'Imune a ser enfeitiçado. Reação quando tentam enfeitiçá-lo: reflete o efeito (TR SAB).' }],
                14: [{ name: 'Delírio Sombrio', actionType: 'action', max: 1, recovery: 'short', desc: 'Ação: alvo a 60 ft. faz TR SAB ou fica enfeitiçado/amedrontado e preso em reino ilusório por 1 minuto.' }]
            }
        },
        {
            id: 'fiend',
            name: 'O Corruptor (Fiend)',
            source: 'PHB',
            desc: 'Pacto com um arquidemônio ou senhor dos Nove Infernos, concedendo PV temporários ao abater inimigos.',
            featuresByLevel: {
                1: [{ name: 'Bênção do Obscuro', desc: 'Ao reduzir criatura hostil a 0 PV, ganha PV temporários iguais a mod. CAR + nível de bruxo (mín. 1).' }],
                6: [{ name: 'Sorte do Próprio Obscuro', max: 1, recovery: 'short', roll: '1d10', desc: 'Soma +1d10 a um teste de habilidade ou TR após ver o dado (1x/descanso curto ou longo).' }],
                10: [{ name: 'Resiliência Demoníaca', desc: 'Após descanso curto ou longo, escolhe 1 tipo de dano para ganhar resistência (exceto armas mágicas ou prateadas).' }],
                14: [{ name: 'Arremessar pelo Inferno', max: 1, recovery: 'long', roll: '10d10', desc: 'Ao acertar ataque, envia alvo pelos planos inferiores até fim do próximo turno (10d10 psíquico se não for corruptor).' }]
            }
        },
        {
            id: 'great_old_one',
            name: 'O Grande Antigo',
            source: 'PHB',
            desc: 'Pacto com uma entidade cósmica alienígena, concedendo telepatia, defesa psíquica e domínio mental.',
            featuresByLevel: {
                1: [{ name: 'Mente Desperta', desc: 'Comunica-se telepaticamente com qualquer criatura visível a até 30 ft. que conheça ao menos um idioma.' }],
                6: [{ name: 'Proteção Entrópica', actionType: 'reaction', max: 1, recovery: 'short', desc: 'Reação quando atacado: impõe desvantagem; se errar, você tem vantagem no próximo ataque contra ele.' }],
                10: [{ name: 'Escudo de Pensamentos', defenses: 'Resistência a dano Psíquico; Imune a leitura mental', desc: 'Seus pensamentos não podem ser lidos, tem resistência a psíquico e quem causar dano psíquico em você sofre o mesmo dano.' }],
                14: [{ name: 'Criar Servo', actionType: 'action', desc: 'Ação: toca humanoide incapacitado deixando-o enfeitiçado permanentemente sob comunicação telepática até Remover Maldição.' }]
            }
        },
        {
            id: 'celestial',
            name: 'O Celestial',
            source: 'XGE',
            desc: 'Pacto com um ser dos Planos Superiores, concedendo reserva de cura à distância e chama radiante.',
            spellsByLevel: {
                1: ['sp_light', 'sp_sacred_flame']
            },
            featuresByLevel: {
                1: [{ name: 'Luz Curativa', actionType: 'bonus', max: 2, recovery: 'long', roll: '1d6', scaleRule: 'celestial_healing', desc: 'Reserva de d6 igual a 1 + nível de bruxo. Ação bônus: gasta até mod. CAR dados para curar criatura a até 60 ft.' }],
                6: [{ name: 'Alma Radiante', defenses: 'Resistência a dano Radiante', desc: 'Resistência a dano radiante e soma mod. CAR em 1 rolagem de dano radiante ou de fogo das suas magias.' }],
                10: [{ name: 'Resiliência Celestial', desc: 'Após descanso curto/longo, você ganha PV temp. = nível + CAR, e até 5 aliados ganham metade do nível + CAR.' }],
                14: [{ name: 'Vingança Cauterizante', max: 1, recovery: 'long', roll: '2d8', desc: 'Ao fazer TR contra a morte, levanta com metade dos PV máximos e explode em luz a 30 ft. (2d8+CAR radiante e cega inimigos).' }]
            }
        },
        {
            id: 'hexblade',
            name: 'A Lâmina Maldita (Hexblade)',
            source: 'XGE',
            desc: 'Pacto com uma entidade do Plano das Sombras que forja armas conscientes e amaldiçoa alvos em combate.',
            proficiencies: { armor: ['medium', 'shield'], weapons: ['martial'] },
            featuresByLevel: {
                1: [{ name: 'Maldição da Lâmina Maldita & Guerreiro Maldito', actionType: 'bonus', max: 1, recovery: 'short', desc: 'Ação bônus amaldiçoa alvo a 30 ft. (1 min): +prof. no dano, crítico 19–20 e cura nível+CAR se morrer. Usa CAR em ataque/dano com 1 arma.' }],
                6: [{ name: 'Espectro Amaldiçoado', max: 1, recovery: 'long', desc: 'Ao matar humanoide, ergue seu espírito como Espectro sob seu comando até o próximo descanso longo.' }],
                10: [{ name: 'Armadura de Maldições', actionType: 'reaction', desc: 'Reação quando o alvo da sua Maldição acerta você: role 1d6; em 4+, o ataque erra.' }],
                14: [{ name: 'Mestre das Maldições', desc: 'Quando o alvo da Maldição morre, transfere a maldição para outra criatura a 30 ft. sem gastar ação.' }]
            }
        },
        {
            id: 'fathomless',
            name: 'O Insondável (Fathomless)',
            source: 'TCE',
            desc: 'Pacto com uma entidade abissal dos oceanos, invocando tentáculos espectrais e resistindo às profundezas.',
            featuresByLevel: {
                1: [{ name: 'Tentáculo das Profundezas & Dádiva do Mar', actionType: 'bonus', max: 2, recovery: 'long', roll: '1d8', scaleRule: 'prof_bonus', desc: 'Nado 40 ft. e respira na água. Ação bônus (usos = prof.): invoca tentáculo a 60 ft. (ataque mágico: 1d8 frio e -10 ft. desloc.; 2d8 Nvl 10).' }],
                6: [{ name: 'Alma Oceânica & Espiral Guardiã', actionType: 'reaction', defenses: 'Resistência a dano de Frio', desc: 'Resistência a frio e comunicação subaquática. Reação: seu Tentáculo a 10 ft. reduz dano sofrido em 1d8 (2d8 Nvl 10).' }],
                10: [{ name: 'Tentáculos Agarradores', desc: 'Aprende Tentáculos Negros de Evard (1x/dia grátis sem perder concentração por dano; ganha PV temp. = nível de bruxo).' }],
                14: [{ name: 'Mergulho Insondável', actionType: 'action', max: 1, recovery: 'short', desc: 'Ação: teleporta você e até 5 aliados a 30 ft. para um corpo d\'água visto a até 1 milha.' }]
            }
        },
        {
            id: 'genie',
            name: 'O Gênio (Genie)',
            source: 'TCE',
            desc: 'Pacto com um Dao, Djinni, Efreeti ou Marid, recebendo um Receptáculo extradimensional e dano elemental.',
            featuresByLevel: {
                1: [{ name: 'Receptáculo do Gênio & Ira do Gênio', desc: 'Possui objeto mágico com espaço interno mobiliado (entra como ação). 1x/turno ao acertar ataque, soma bônus de proficiência como dano elemental do patrono.' }],
                6: [{ name: 'Dádiva Elemental', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Resistência ao elemento do patrono. Ação bônus (usos = prof.): ganha deslocamento de voo de 30 ft. com pairar por 10 min.' }],
                10: [{ name: 'Receptáculo Santuário', desc: 'Pode levar até 5 aliados para dentro do Receptáculo; 10 minutos lá dentro equivalem a um Descanso Curto.' }],
                14: [{ name: 'Desejo Limitado', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: duplica o efeito de qualquer magia de 6º círculo ou inferior (tempo 1A) de qualquer classe sem componentes (recarrega em 1d4 descansos longos).' }]
            }
        }
    ],

    // ==========================================
    // CLÉRIGO (12 Subclasses — PHB / XGE / TCE)
    // ==========================================
    cleric: [
        {
            id: 'knowledge',
            name: 'Domínio do Conhecimento',
            source: 'PHB',
            desc: 'Devoto do saber arcano e histórico, com Especialização em duas perícias mentais e leitura de mentes.',
            spellsByLevel: {
                1: ['sp_command', 'sp_identify'],
                3: ['sp_augury', 'sp_suggestion'],
                5: ['sp_nondetection', 'sp_speak_with_dead'],
                7: ['sp_arcane_eye', 'sp_confusion'],
                9: ['sp_legend_lore', 'sp_scrying']
            },
            featuresByLevel: {
                1: [{ name: 'Bênçãos do Conhecimento', desc: 'Aprende 2 idiomas e ganha proficiência + Especialização em duas perícias entre Arcanismo, História, Natureza ou Religião.' }],
                2: [{ name: 'Canalizar Divindade: Conhecimento das Eras', actionType: 'action', desc: 'Ação: ganha proficiência em qualquer perícia ou ferramenta à escolha por 10 minutos.' }],
                6: [{ name: 'Canalizar Divindade: Ler Pensamentos', actionType: 'action', desc: 'Ação: lê pensamentos superficiais de 1 criatura a 60 ft. (TR SAB) e pode conjurar Sugestão nela sem espaço.' }],
                8: [{ name: 'Conjuração Poderosa', desc: 'Soma seu modificador de Sabedoria ao dano causado por qualquer truque de clérigo.' }],
                17: [{ name: 'Visões do Passado', actionType: 'action', max: 1, recovery: 'short', desc: 'Medita por 1 min para ler a história de um objeto tocado ou eventos passados da área ao redor.' }]
            }
        },
        {
            id: 'life',
            name: 'Domínio da Vida',
            source: 'PHB',
            desc: 'Focado na energia vital positiva, concedendo armadura pesada e ampliando drasticamente toda magia de cura.',
            proficiencies: { armor: ['heavy'] },
            spellsByLevel: {
                1: ['sp_bless', 'sp_cure_wounds'],
                3: ['sp_lesser_restoration', 'sp_spiritual_weapon'],
                5: ['sp_beacon_of_hope', 'sp_revivify'],
                7: ['sp_death_ward', 'sp_guardian_of_faith'],
                9: ['sp_mass_cure_wounds', 'sp_raise_dead']
            },
            featuresByLevel: {
                1: [{ name: 'Discípulo da Vida', desc: 'Proficiência em armaduras pesadas. Magias de cura de 1º+ círculo curam +2 + círculo da magia em PV extras.' }],
                2: [{ name: 'Canalizar Divindade: Preservar Vida', actionType: 'action', desc: 'Distribui 5 × nível de clérigo em cura a criaturas a 30 ft. (até metade dos PV máx. de cada alvo).' }],
                6: [{ name: 'Curandeiro Abençoado', desc: 'Ao conjurar magia de cura em outra criatura, você também recupera 2 + círculo da magia em PV.' }],
                8: [{ name: 'Golpe Divino (Vida)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 radiante (+2d8 Nvl 14).' }],
                17: [{ name: 'Cura Suprema', desc: 'Usa sempre o valor máximo de cada dado ao rolar magias de cura.' }]
            }
        },
        {
            id: 'light',
            name: 'Domínio da Luz',
            source: 'PHB',
            desc: 'Canaliza fogo sagrado e brilho ofuscante para queimar inimigos e proteger aliados.',
            spellsByLevel: {
                1: ['sp_light', 'sp_burning_hands', 'sp_faerie_fire'],
                3: ['sp_flaming_sphere', 'sp_scorching_ray'],
                5: ['sp_daylight', 'sp_fireball'],
                7: ['sp_guardian_of_faith', 'sp_wall_of_fire'],
                9: ['sp_flame_strike', 'sp_scrying']
            },
            featuresByLevel: {
                1: [{ name: 'Labareda Protetora', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Aprende o truque Luz. Reação ao ser atacado a até 30 ft.: impõe desvantagem no ataque (usos = mod. SAB).' }],
                2: [{ name: 'Canalizar Divindade: Radiância do Amanhecer', actionType: 'action', roll: '2d10', desc: 'Dissipa escuridão mágica a 30 ft.; inimigos fazem TR CON ou sofrem 2d10 + nível de clérigo radiante.' }],
                6: [{ name: 'Labareda Aprimorada', desc: 'Pode usar Labareda Protetora também quando um inimigo a 30 ft. atacar um aliado.' }],
                8: [{ name: 'Conjuração Poderosa', desc: 'Soma seu modificador de Sabedoria ao dano causado por qualquer truque de clérigo.' }],
                17: [{ name: 'Coroa de Luz', actionType: 'action', desc: 'Emite luz solar 60 ft. (1 min): inimigos na luz têm desvantagem em TR contra magias de fogo ou radiante.' }]
            }
        },
        {
            id: 'nature',
            name: 'Domínio da Natureza',
            source: 'PHB',
            desc: 'Protetor divino das florestas e animais, usando armadura pesada e absorvendo dano elemental.',
            proficiencies: { armor: ['heavy'] },
            spellsByLevel: {
                1: ['sp_animal_friendship', 'sp_speak_with_animals'],
                3: ['sp_barkskin', 'sp_spike_growth'],
                5: ['sp_plant_growth', 'sp_wind_wall'],
                7: ['sp_dominate_beast', 'sp_grasping_vine'],
                9: ['sp_insect_plague', 'sp_tree_stride']
            },
            featuresByLevel: {
                1: [{ name: 'Acólito da Natureza', desc: 'Aprende 1 truque de Druida, 1 perícia natural e ganha proficiência com armaduras pesadas.' }],
                2: [{ name: 'Canalizar Divindade: Encantar Animais e Plantas', actionType: 'action', desc: 'Ação: bestas e plantas a 30 ft. fazem TR SAB ou ficam enfeitiçadas por você por 1 minuto.' }],
                6: [{ name: 'Amortecer Elementos', actionType: 'reaction', desc: 'Reação quando você ou aliado a 30 ft. sofre dano de ácido, frio, fogo, elétrico ou trovão: concede resistência àquele dano.' }],
                8: [{ name: 'Golpe Divino (Natureza)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 de frio, fogo ou elétrico (+2d8 Nvl 14).' }],
                17: [{ name: 'Mestre da Natureza', actionType: 'bonus', desc: 'Usa ação bônus para comandar bestas e plantas enfeitiçadas por seu Canalizar Divindade.' }]
            }
        },
        {
            id: 'tempest',
            name: 'Domínio da Tempestade',
            source: 'PHB',
            desc: 'Guerreiro dos raios e trovões capaz de maximizar dano elétrico/trovejante em armadura pesada.',
            proficiencies: { armor: ['heavy'], weapons: ['martial'] },
            spellsByLevel: {
                1: ['sp_fog_cloud', 'sp_thunderwave'],
                3: ['sp_gust_of_wind', 'sp_shatter'],
                5: ['sp_call_lightning', 'sp_sleet_storm'],
                7: ['sp_control_water', 'sp_ice_storm'],
                9: ['sp_destructive_wave', 'sp_insect_plague']
            },
            featuresByLevel: {
                1: [{ name: 'Ira da Tempestade', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'wis_mod', roll: '2d8', desc: 'Reação ao ser atingido a 5 ft.: atacante faz TR DES ou sofre 2d8 elétrico ou trovão (metade em sucesso; usos = mod. SAB).' }],
                2: [{ name: 'Canalizar Divindade: Ira Destrutiva', desc: 'Ao rolar dano elétrico ou de trovão, gasta Canalizar Divindade para causar o dano máximo possível.' }],
                6: [{ name: 'Golpe do Relâmpago', desc: 'Sempre que causar dano elétrico a uma criatura Grande ou menor, pode empurrá-la até 10 ft. para longe.' }],
                8: [{ name: 'Golpe Divino (Tempestade)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 trovão (+2d8 Nvl 14).' }],
                17: [{ name: 'Nascido da Tormenta', desc: 'Ao ar livre (fora de ambientes fechados ou subterrâneos), você possui deslocamento de voo igual ao seu deslocamento de caminhada.' }]
            }
        },
        {
            id: 'trickery',
            name: 'Domínio da Enganação',
            source: 'PHB',
            desc: 'Clérigo ilusionista e furtivo que cria cópias perfeitas de si mesmo e abençoa aliados nas sombras.',
            spellsByLevel: {
                1: ['sp_charm_person', 'sp_disguise_self'],
                3: ['sp_mirror_image', 'sp_pass_without_trace'],
                5: ['sp_blink', 'sp_dispel_magic'],
                7: ['sp_dimension_door', 'sp_polymorph'],
                9: ['sp_dominate_person', 'sp_modify_memory']
            },
            featuresByLevel: {
                1: [{ name: 'Bênção do Trapaceiro', actionType: 'action', desc: 'Ação: toca outra criatura dando vantagem em testes de Furtividade por 1 hora.' }],
                2: [{ name: 'Canalizar Divindade: Invocar Duplicidade', actionType: 'action', desc: 'Ação (1 min, conc.): cria ilusão perfeita sua a 30 ft.; pode conjurar magias a partir dela e ganha vantagem corpo a corpo se ambos estiverem a 5 ft. do alvo.' }],
                6: [{ name: 'Canalizar Divindade: Manto das Sombras', actionType: 'action', desc: 'Ação: fica invisível até o fim do seu próximo turno (ou até atacar/conjurar magia).' }],
                8: [{ name: 'Golpe Divino (Enganação)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 veneno (+2d8 Nvl 14).' }],
                17: [{ name: 'Duplicidade Aprimorada', desc: 'Invocar Duplicidade cria até 4 ilusões simultâneas que podem ser movidas com a mesma ação bônus.' }]
            }
        },
        {
            id: 'war',
            name: 'Domínio da Guerra',
            source: 'PHB',
            desc: 'Campeão divino na linha de frente, equipado com armadura pesada, armas marciais e golpes guiados.',
            proficiencies: { armor: ['heavy'], weapons: ['martial'] },
            spellsByLevel: {
                1: ['sp_divine_favor', 'sp_shield_of_faith'],
                3: ['sp_magic_weapon', 'sp_spiritual_weapon'],
                5: ['sp_crusaders_mantle', 'sp_spirit_guardians'],
                7: ['sp_freedom_of_movement', 'sp_stoneskin'],
                9: ['sp_flame_strike', 'sp_hold_monster']
            },
            featuresByLevel: {
                1: [{ name: 'Sacerdote da Guerra', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Após ação de Ataque, faz 1 ataque com arma como ação bônus (usos = mod. SAB).' }],
                2: [{ name: 'Canalizar Divindade: Golpe Guiado', desc: 'Soma +10 de bônus em uma jogada de ataque sua após ver o dado.' }],
                6: [{ name: 'Canalizar Divindade: Bênção do Deus da Guerra', actionType: 'reaction', desc: 'Reação quando aliado a 30 ft. ataca: concede +10 na jogada de ataque dele.' }],
                8: [{ name: 'Golpe Divino (Guerra)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 extra do tipo da arma (+2d8 Nvl 14).' }],
                17: [{ name: 'Avatar da Batalha', defenses: 'Resistência a dano de concussão, cortante e perfurante não mágico', desc: 'Resistência a concussão, corte e perfuração de ataques não mágicos.' }]
            }
        },
        {
            id: 'forge',
            name: 'Domínio da Forja',
            source: 'XGE',
            desc: 'Ferreiro divino que encanta armas e armaduras (+1), molda metais e resiste ao fogo.',
            proficiencies: { armor: ['heavy'] },
            spellsByLevel: {
                1: ['sp_identify', 'sp_searing_smite'],
                3: ['sp_heat_metal', 'sp_magic_weapon'],
                5: ['sp_elemental_weapon', 'sp_protection_from_energy'],
                7: ['sp_fabricate', 'sp_wall_of_fire'],
                9: ['sp_animate_objects', 'sp_creation']
            },
            featuresByLevel: {
                1: [{ name: 'Bênção da Forja', desc: 'Proficiência em armadura pesada e ferramentas de ferreiro. Após descanso longo, torna 1 arma ou armadura não mágica em item mágico +1 até o próximo descanso.' }],
                2: [{ name: 'Canalizar Divindade: Bênção do Artesão', desc: 'Ritual de 1 hora: transforma metal no valor de até 100 po em qualquer objeto metálico (arma, armadura, chave, etc.).' }],
                6: [{ name: 'Alma da Forja', defenses: 'Resistência a dano de Fogo', desc: 'Ganha resistência a dano de fogo e +1 na CA enquanto vestir armadura pesada.' }],
                8: [{ name: 'Golpe Divino (Forja)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 fogo (+2d8 Nvl 14).' }],
                17: [{ name: 'Santo da Forja e do Fogo', defenses: 'Imunidade a dano de Fogo; Resistência a dano físico não mágico (armadura pesada)', desc: 'Imunidade a fogo e, vestindo armadura pesada, resistência a concussão, corte e perfuração não mágicos.' }]
            }
        },
        {
            id: 'grave',
            name: 'Domínio da Sepultura (Grave)',
            source: 'XGE',
            desc: 'Guardião da fronteira entre vida e morte: maximiza curas em aliados a 0 PV e cancela acertos críticos.',
            spellsByLevel: {
                1: ['sp_spare_the_dying', 'sp_bane', 'sp_false_life'],
                3: ['sp_gentle_repose', 'sp_ray_of_enfeeblement'],
                5: ['sp_revivify', 'sp_vampiric_touch'],
                7: ['sp_blight', 'sp_death_ward'],
                9: ['sp_antilife_shell', 'sp_raise_dead']
            },
            featuresByLevel: {
                1: [{ name: 'Círculo da Mortalidade & Olhos da Sepultura', actionType: 'action', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Curar criatura a 0 PV usa sempre o valor máximo dos dados. Estabilizar tem alcance 30 ft. e ação bônus. Ação detecta mortos-vivos a 60 ft. (usos = mod. SAB).' }],
                2: [{ name: 'Canalizar Divindade: Caminho da Sepultura', actionType: 'action', desc: 'Ação: amaldiçoa criatura a 30 ft.; ela fica vulnerável (dano dobrado) ao próximo ataque que a acertar.' }],
                6: [{ name: 'Sentinela à Porta da Morte', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Reação quando você ou aliado a 30 ft. sofre acerto crítico: transforma o crítico em acerto normal (usos = mod. SAB).' }],
                8: [{ name: 'Conjuração Poderosa', desc: 'Soma seu modificador de Sabedoria ao dano causado por qualquer truque de clérigo.' }],
                17: [{ name: 'Guardião das Almas', desc: 'Quando inimigo morre a 60 ft., você ou aliado a 60 ft. recupera PV iguais ao número de Dados de Vida da criatura (1x/rodada).' }]
            }
        },
        {
            id: 'order',
            name: 'Domínio da Ordem',
            source: 'TCE',
            desc: 'Juiz e estrategista divino que concede ataques imediatos aos aliados quando conjura magias neles.',
            proficiencies: { armor: ['heavy'] },
            spellsByLevel: {
                1: ['sp_command', 'sp_heroism'],
                3: ['sp_hold_person', 'sp_zone_of_truth'],
                5: ['sp_mass_healing_word', 'sp_slow'],
                7: ['sp_compulsion', 'sp_locate_creature'],
                9: ['sp_commune', 'sp_dominate_person']
            },
            featuresByLevel: {
                1: [{ name: 'Voz da Autoridade', desc: 'Proficiência em armadura pesada. Quando conjura magia de 1º+ círculo mirando um aliado, ele pode usar reação para fazer 1 ataque com arma imediatamente.' }],
                2: [{ name: 'Canalizar Divindade: Demanda da Ordem', actionType: 'action', desc: 'Ação: criaturas à escolha a 30 ft. fazem TR SAB ou ficam enfeitiçadas e largam o que estão segurando.' }],
                6: [{ name: 'Personificação da Lei', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Conjura magias de Encantamento de 1º+ círculo (tempo 1A) como ação bônus (usos = mod. SAB).' }],
                8: [{ name: 'Golpe Divino (Ordem)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 psíquico (+2d8 Nvl 14).' }],
                17: [{ name: 'Ira da Ordem', desc: 'Inimigo atingido pelo seu Golpe Divino fica marcado: o próximo aliado que acertá-lo causa +2d8 psíquico extra.' }]
            }
        },
        {
            id: 'peace',
            name: 'Domínio da Paz',
            source: 'TCE',
            desc: 'Une o grupo com Vínculo Encorajador (+1d4 em ataques/testes/TR) e permite que aliados compartilhem proteção.',
            spellsByLevel: {
                1: ['sp_heroism', 'sp_sanctuary'],
                3: ['sp_aid', 'sp_warding_bond'],
                5: ['sp_beacon_of_hope', 'sp_sending'],
                7: ['sp_aura_of_purity', 'sp_otilukes_resilient_sphere'],
                9: ['sp_greater_restoration', 'sp_rarys_telepathic_bond']
            },
            featuresByLevel: {
                1: [{ name: 'Vínculo Encorajador', actionType: 'action', max: 2, recovery: 'long', scaleRule: 'prof_bonus', roll: '1d4', desc: 'Ação (10 min, usos = prof.): liga até prof. criaturas a 30 ft.; 1x/turno enquanto a 30 ft. uma da outra, somam +1d4 em ataque, teste ou TR.' }],
                2: [{ name: 'Canalizar Divindade: Bálsamo da Paz', actionType: 'action', roll: '2d6', desc: 'Ação: move seu deslocamento sem provocar ataques de oportunidade; cada aliado a 5 ft. no trajeto cura 2d6 + mod. SAB.' }],
                6: [{ name: 'Vínculo Protetor', actionType: 'reaction', desc: 'Aliados ligados pelo Vínculo Encorajador a até 30 ft. podem usar reação para teleportar e receber o dano no lugar de outro aliado ferido.' }],
                8: [{ name: 'Conjuração Poderosa', desc: 'Soma seu modificador de Sabedoria ao dano causado por qualquer truque de clérigo.' }],
                17: [{ name: 'Vínculo Expansivo', desc: 'Alcance do Vínculo Encorajador/Protetor sobe para 60 ft. e quem assumir o dano pelo Vínculo Protetor ganha resistência a esse dano.' }]
            }
        },
        {
            id: 'twilight',
            name: 'Domínio do Crepúsculo (Twilight)',
            source: 'TCE',
            desc: 'Guardião da noite com Visão no Escuro 300 ft., vantagem na Iniciativa e Santuário de PV temporários.',
            proficiencies: { armor: ['heavy'], weapons: ['martial'] },
            spellsByLevel: {
                1: ['sp_faerie_fire', 'sp_sleep'],
                3: ['sp_moonbeam', 'sp_see_invisibility'],
                5: ['sp_aura_of_vitality', 'sp_leomunds_tiny_hut'],
                7: ['sp_aura_of_life', 'sp_greater_invisibility'],
                9: ['sp_circle_of_power', 'sp_mislead']
            },
            featuresByLevel: {
                1: [{ name: 'Olhos da Noite & Bênção Vigilante', desc: 'Visão no Escuro 300 ft. (compartilhável). Ação: concede vantagem na próxima rolagem de Iniciativa a você ou 1 criatura tocada.' }],
                2: [{ name: 'Canalizar Divindade: Santuário do Crepúsculo', actionType: 'action', roll: '1d6', desc: 'Ação (esfera 30 ft., 1 min): aliado que terminar turno na esfera ganha 1d6 + nível de clérigo PV temp. ou encerra enfeitiçado/amedrontado.' }],
                6: [{ name: 'Passos da Noite', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Em penumbra ou escuridão, ação bônus concede voo igual ao seu deslocamento por 1 min (usos = prof.).' }],
                8: [{ name: 'Golpe Divino (Crepúsculo)', roll: '1d8', desc: '1x/turno ao acertar com arma, causa +1d8 radiante (+2d8 Nvl 14).' }],
                17: [{ name: 'Mortalha do Crepúsculo', desc: 'Você e aliados dentro do seu Santuário do Crepúsculo recebem meia cobertura (+2 CA e TR DES).' }]
            }
        }
    ],

    // ==========================================
    // DRUIDA (7 Subclasses — PHB / XGE / TCE)
    // ==========================================
    druid: [
        {
            id: 'land',
            name: 'Círculo da Terra',
            source: 'PHB',
            desc: 'Guardião da magia antiga da natureza, recuperando espaços de magia no descanso curto e recebendo magias de terreno.',
            spellsByLevel: {
                3: ['sp_barkskin', 'sp_spider_climb'],
                5: ['sp_call_lightning', 'sp_plant_growth'],
                7: ['sp_divination', 'sp_freedom_of_movement'],
                9: ['sp_commune_with_nature', 'sp_insect_plague']
            },
            featuresByLevel: {
                2: [{ name: 'Truque Bônus & Recuperação Natural', max: 1, recovery: 'long', desc: 'Aprende 1 truque de druida. 1x/dia em Descanso Curto recupera espaços cuja soma de círculos seja até metade do nível (arred. cima).' }],
                6: [{ name: 'Caminho da Floresta', desc: 'Ignora terreno difícil não mágico e plantas espinhosas; vantagem contra plantas mágicas.' }],
                10: [{ name: 'Proteção da Natureza', defenses: 'Imunidade a veneno e doenças; Imunidade a enfeitiçado/amedrontado por elementais e feéricos', desc: 'Imune a veneno, doenças e a ser enfeitiçado/amedrontado por elementais ou feéricos.' }],
                14: [{ name: 'Santuário da Natureza', desc: 'Bestas e plantas precisam passar em TR SAB para atacá-lo ou mirá-lo com magia nociva.' }]
            }
        },
        {
            id: 'moon',
            name: 'Círculo da Lua',
            source: 'PHB',
            desc: 'Mestre da metamorfose selvagem, assumindo formas de combate poderosas como ação bônus e formas elementais.',
            featuresByLevel: {
                2: [{ name: 'Forma Selvagem de Combate & Formas do Círculo', actionType: 'bonus', desc: 'Usa Forma Selvagem como ação bônus e gasta espaço (1BA) para curar 1d8/círculo. Vira bestas até ND 1 (e ND = nível / 3 no Nvl 6+).' }],
                6: [{ name: 'Golpe Primordial', desc: 'Seus ataques na Forma Selvagem contam como mágicos para superar resistências e imunidades.' }],
                10: [{ name: 'Forma Selvagem Elemental', desc: 'Gasta 2 usos de Forma Selvagem para se transformar em Elemental do Ar, Terra, Fogo ou Água.' }],
                14: [{ name: 'Mil Formas', desc: 'Conjura Alterar-se à vontade sem gastar espaços de magia.' }]
            }
        },
        {
            id: 'dreams',
            name: 'Círculo dos Sonhos',
            source: 'XGE',
            desc: 'Ligado à Corte de Verão de Faéria, cura aliados com dados extras, protege acampamentos e abre caminhos ocultos.',
            featuresByLevel: {
                2: [{ name: 'Bálsamo da Corte de Verão', actionType: 'bonus', max: 2, recovery: 'long', roll: '1d6', scaleRule: 'druid_dreams_balm', desc: 'Reserva de d6 igual ao nível de druida. Ação bônus: gasta até metade do nível em dados para curar aliado a 120 ft. (+1 PV temp./dado).' }],
                6: [{ name: 'Lareira do Luar e das Sombras', desc: 'No descanso curto/longo, cria esfera invisível de 30 ft. (+5 Furtividade/Percepção para quem está dentro e oculta luzes/fogueiras).' }],
                10: [{ name: 'Caminhos Ocultos', actionType: 'bonus', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Ação bônus (usos = mod. SAB): teleporta você até 60 ft. ou teleporta aliado voluntário adjacente até 30 ft.' }],
                14: [{ name: 'Andarilho dos Sonhos', max: 1, recovery: 'long', desc: 'Ao terminar descanso curto, conjura Sonho, Vidência ou Círculo de Teletransporte sem espaço ou componentes (1x/descanso longo).' }]
            }
        },
        {
            id: 'shepherd',
            name: 'Círculo do Pastor',
            source: 'XGE',
            desc: 'Invoca Totens Espirituais (Urso, Falcão ou Unicórnio) e fortalece drasticamente criaturas conjuradas.',
            featuresByLevel: {
                2: [{ name: 'Fala dos Bosques & Totem Espiritual', actionType: 'bonus', max: 1, recovery: 'short', desc: 'Fala Silvestre e comunica com bestas. Ação bônus (1 min): Totem de 30 ft. — Urso (5+nível PV temp.), Falcão (reação dá vantagem) ou Unicórnio (cura extra = nível).' }],
                6: [{ name: 'Invocador Poderoso', desc: 'Bestas e feéricos invocados por você ganham +2 PV por Dado de Vida e seus ataques contam como mágicos.' }],
                10: [{ name: 'Espírito Guardião', desc: 'Bestas/feéricos invocados que terminem o turno na aura do Totem Espiritual recuperam metade do seu nível de druida em PV.' }],
                14: [{ name: 'Invocações Fiéis', max: 1, recovery: 'long', desc: 'Se cair a 0 PV ou incapacitado, conjura automaticamente Conjurar Animais (9º círculo: 4 bestas ND 2) para protegê-lo.' }]
            }
        },
        {
            id: 'spores',
            name: 'Círculo dos Esporos',
            source: 'TCE',
            desc: 'Canaliza fungos necróticos para ganhar PV temporários, causar dano em aura e erguer esporos zumbis.',
            spellsByLevel: {
                2: ['sp_chill_touch'],
                3: ['sp_blindness_deafness', 'sp_gentle_repose'],
                5: ['sp_animate_dead', 'sp_gaseous_form'],
                7: ['sp_blight', 'sp_confusion'],
                9: ['sp_cloudkill', 'sp_contagion']
            },
            featuresByLevel: {
                2: [{ name: 'Halo de Esporos & Entidade Simbiótica', actionType: 'action', roll: '1d4', desc: 'Reação: 1d4 necrótico a 10 ft. (TR CON; escala até 1d10). Ação gasta Forma Selvagem: ganha 4 × nível PV temp., dobra dano do Halo e soma +1d6 necrótico corpo a corpo.' }],
                6: [{ name: 'Infestação Fúngica', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'wis_mod', desc: 'Reação quando besta/humanoide morre a 10 ft.: ergue-o como zumbi com 1 PV por 1 hora (usos = mod. SAB).' }],
                10: [{ name: 'Esporos Dispersos', actionType: 'bonus', desc: 'Com Entidade Simbiótica ativa, ação bônus lança cubo de 10 ft. de esporos a até 30 ft. (TR CON ou dano do Halo).' }],
                14: [{ name: 'Corpo Fúngico', defenses: 'Imunidade a cego, surdo, amedrontado, envenenado e acertos críticos', desc: 'Imune a cego, surdo, amedrontado, envenenado e acertos críticos (exceto se incapacitado).' }]
            }
        },
        {
            id: 'stars',
            name: 'Círculo das Estrelas',
            source: 'TCE',
            desc: 'Canaliza constelações através de um Mapa Estelar para curar, disparar flechas radiantes ou manter concentração.',
            spellsByLevel: {
                2: ['sp_guidance', 'sp_guiding_bolt']
            },
            featuresByLevel: {
                2: [{ name: 'Mapa Estelar & Forma Estrelada', actionType: 'bonus', desc: 'Ganha Orientação e Raio Guiador (usos grátis = prof.). Gasta Forma Selvagem (1BA): Arqueiro (1d8+SAB radiante), Cálice (+1d8+SAB cura) ou Dragão (mín. 10 em concentração/INT/SAB).' }],
                6: [{ name: 'Presságio Cósmico', actionType: 'reaction', max: 3, recovery: 'long', scaleRule: 'prof_bonus', roll: '1d6', desc: 'Após descanso longo, role 1d6 (par = +1d6, ímpar = -1d6). Reação a 30 ft. aplica ±1d6 em ataque/teste/TR (usos = prof.).' }],
                10: [{ name: 'Constelações Cintilantes', desc: 'Arqueiro e Cálice sobem para 2d8, Dragão ganha voo 20 ft. e você pode trocar de constelação no início de cada turno.' }],
                14: [{ name: 'Cheio de Estrelas', defenses: 'Resistência a dano de concussão, cortante e perfurante (em Forma Estrelada)', desc: 'Em Forma Estrelada, fica parcialmente incorpóreo com resistência a concussão, corte e perfuração.' }]
            }
        },
        {
            id: 'wildfire',
            name: 'Círculo do Fogo Selvagem',
            source: 'TCE',
            desc: 'Invoca um Espírito de Fogo Selvagem que queima inimigos, teleporta aliados e potencializa fogo e cura.',
            spellsByLevel: {
                2: ['sp_burning_hands', 'sp_cure_wounds'],
                3: ['sp_flaming_sphere', 'sp_scorching_ray'],
                5: ['sp_plant_growth', 'sp_revivify'],
                7: ['sp_aura_of_life', 'sp_fire_shield'],
                9: ['sp_flame_strike', 'sp_mass_cure_wounds']
            },
            featuresByLevel: {
                2: [{ name: 'Invocar Espírito de Fogo Selvagem', actionType: 'action', roll: '2d6', desc: 'Ação gasta Forma Selvagem: invoca Espírito (explode em 10 ft.: 2d6 fogo TR DES). Comanda com ação bônus (Semente de Chama ou Teleporte Flamejante 15 ft.).' }],
                6: [{ name: 'Vínculo Aprimorado', roll: '1d8', desc: 'Com o Espírito ativo, soma +1d8 a 1 rolagem de dano de fogo ou cura e pode originar magias a partir dele.' }],
                10: [{ name: 'Chamas Cauterizantes', actionType: 'reaction', max: 4, recovery: 'long', scaleRule: 'prof_bonus', roll: '2d10', desc: 'Reação quando criatura morre a 30 ft.: cria chama que cura ou causa 2d10+SAB fogo a quem pisar (usos = prof.).' }],
                14: [{ name: 'Renascimento Flamejante', actionType: 'reaction', max: 1, recovery: 'long', desc: 'Reação ao cair a 0 PV a 120 ft. do Espírito: sacrifica o Espírito para levantar com metade dos PV máximos.' }]
            }
        }
    ],

    // ==========================================
    // FEITICEIRO (7 Subclasses — PHB / XGE / TCE)
    // ==========================================
    sorcerer: [
        {
            id: 'draconic',
            name: 'Linhagem Dracônica',
            source: 'PHB',
            hpPerLevelBonus: 1,
            unarmoredAcBase: 13,
            desc: 'Magia dracônica aumenta seus PV (+1/nível), endurece sua pele (CA 13 + DES) e potencializa magias elementais.',
            featuresByLevel: {
                1: [{ name: 'Ancestral Dracônico & Resiliência Dracônica', desc: 'Fala Dracônico. +1 PV máximo por nível de feiticeiro e sem armadura sua CA base é 13 + mod. DES.' }],
                6: [{ name: 'Afinidade Elemental', desc: 'Soma mod. CAR em 1 rolagem de dano do elemento dracônico e gasta 1 Ponto de Feitiçaria para ganhar resistência por 1h.' }],
                14: [{ name: 'Asas de Dragão', actionType: 'bonus', desc: 'Ação bônus manifesta asas dracônicas com deslocamento de voo igual ao seu deslocamento atual.' }],
                18: [{ name: 'Presença Dracônica', actionType: 'action', desc: '5 Pontos de Feitiçaria (ação): aura de 60 ft. (1 min) que amedronta ou enfeitiça inimigos (TR SAB).' }]
            }
        },
        {
            id: 'wild_magic',
            name: 'Magia Selvagem',
            source: 'PHB',
            desc: 'Canaliza magia caótica bruta, manipulando probabilidades e desencadeando surtos imprevisíveis.',
            featuresByLevel: {
                1: [{ name: 'Surto de Magia Selvagem & Marés do Caos', max: 1, recovery: 'long', desc: 'Ganha vantagem em 1 ataque, teste ou TR (1x/descanso longo ou recarregado pelo Mestre após Surto).' }],
                6: [{ name: 'Dobrar a Sorte', actionType: 'reaction', roll: '1d4', desc: 'Reação (2 Pontos de Feitiçaria): aplica +1d4 ou -1d4 a um ataque, teste ou TR a até 60 ft.' }],
                14: [{ name: 'Caos Controlado', desc: 'Ao rolar na tabela de Surto de Magia Selvagem, rola duas vezes e escolhe qual efeito ocorre.' }],
                18: [{ name: 'Bombardeio de Magia', desc: 'Ao rolar o valor máximo em um dado de dano de magia, pode rolá-lo novamente e somar (1x/turno).' }]
            }
        },
        {
            id: 'divine_soul',
            name: 'Alma Favorecida (Divine Soul)',
            source: 'XGE',
            desc: 'Centelha divina permite aprender magias tanto da lista de Feiticeiro quanto da lista de Clérigo.',
            featuresByLevel: {
                1: [{ name: 'Magia Divina & Favorecido pelos Deuses', max: 1, recovery: 'short', roll: '2d4', desc: 'Pode aprender magias de Clérigo + 1 magia de afinidade. Se falhar em ataque ou TR, soma +2d4 (1x/descanso curto).' }],
                6: [{ name: 'Cura Potencializada', desc: 'Gasta 1 Ponto de Feitiçaria para rolar novamente dados de cura seus ou de aliado a 5 ft. (1x/turno).' }],
                14: [{ name: 'Asas Celestiais', actionType: 'bonus', desc: 'Ação bônus manifesta asas espectrais concedendo deslocamento de voo de 30 ft.' }],
                18: [{ name: 'Recuperação Sobrenatural', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus com menos da metade dos PV máximos: recupera metade dos seus PV máximos.' }]
            }
        },
        {
            id: 'shadow_magic',
            name: 'Magia das Sombras',
            source: 'XGE',
            desc: 'Tocado pelo Reino das Sombras: enxerga na própria escuridão mágica, resiste à morte e invoca Cães de Sombra.',
            featuresByLevel: {
                1: [{ name: 'Olhos da Escuridão & Força do Túmulo', max: 1, recovery: 'long', desc: 'Visão no Escuro 120 ft. (no Nvl 3 aprende Escuridão e enxerga nela). Ao cair a 0 PV, TR CAR (CD 5+dano) para ficar com 1 PV.' }],
                6: [{ name: 'Cão do Mau Presságio', actionType: 'bonus', desc: 'Ação bônus (3 Pontos de Feitiçaria): invoca lobo atroz sombrio que persegue 1 alvo e impõe desvantagem nos TR dele contra suas magias.' }],
                14: [{ name: 'Caminhada Sombria', actionType: 'bonus', desc: 'Em penumbra ou escuridão, ação bônus teleporta até 120 ft. para outro espaço em penumbra ou escuridão.' }],
                18: [{ name: 'Forma Umbral', actionType: 'bonus', desc: 'Ação bônus (6 Pontos de Feitiçaria, 1 min): resistência a todo dano (exceto força/radiante) e atravessa paredes/objetos.' }]
            }
        },
        {
            id: 'storm_sorcery',
            name: 'Feitiçaria da Tempestade',
            source: 'XGE',
            desc: 'Controla ventos, raios e trovões, voando após conjurar magias e punindo atacantes corpo a corpo.',
            featuresByLevel: {
                1: [{ name: 'Voz do Vento & Magia Tempestuosa', actionType: 'bonus', desc: 'Fala Primordial. Ação bônus antes/depois de conjurar magia de 1º+ círculo: voa 10 ft. sem provocar ataques de oportunidade.' }],
                6: [{ name: 'Coração da Tempestade & Guia da Tempestade', defenses: 'Resistência a dano Elétrico e de Trovão', desc: 'Resistência a elétrico e trovão. Ao conjurar magia elétrica/trovão de 1º+, inimigos a 10 ft. sofrem metade do seu nível desse dano.' }],
                14: [{ name: 'Fúria da Tempestade', actionType: 'reaction', desc: 'Reação ao ser atingido corpo a corpo: atacante sofre seu nível de feiticeiro em dano elétrico e faz TR FOR ou é empurrado 20 ft.' }],
                18: [{ name: 'Alma do Vento', defenses: 'Imunidade a dano Elétrico e de Trovão', desc: 'Imunidade a elétrico e trovão e voo permanente de 60 ft. (pode compartilhar voo 30 ft. com aliados por 1h).' }]
            }
        },
        {
            id: 'aberrant_mind',
            name: 'Mente Aberrante',
            source: 'TCE',
            desc: 'Poderes psiônicos despertados pelo Reino Distante com magias extras, telepatia e conjuração sem componentes.',
            spellsByLevel: {
                1: ['sp_arms_of_hadar', 'sp_dissonant_whispers', 'sp_mind_sliver'],
                3: ['sp_calm_emotions', 'sp_detect_thoughts'],
                5: ['sp_hunger_of_hadar', 'sp_sending'],
                7: ['sp_evards_black_tentacles', 'sp_summon_aberration'],
                9: ['sp_rarys_telepathic_bond', 'sp_telekinesis']
            },
            featuresByLevel: {
                1: [{ name: 'Fala Telepática', actionType: 'bonus', desc: 'Ação bônus cria elo telepático com 1 criatura a 30 ft. (funciona até mod. CAR milhas por nível em minutos).' }],
                6: [{ name: 'Feitiçaria Psiônica & Defesas Psíquicas', defenses: 'Resistência a dano Psíquico', desc: 'Conjura magias psiônicas gastando Pontos de Feitiçaria iguais ao círculo (sem V/S). Resistência a psíquico e vant. contra enfeitiçado/amedrontado.' }],
                14: [{ name: 'Revelação na Carne', actionType: 'bonus', desc: 'Ação bônus (1+ Ponto de Feitiçaria, 10 min): ganha ver invisível 60 ft., voo com pairar, nado ou corpo gelatinoso.' }],
                18: [{ name: 'Implosão Distorcida', actionType: 'action', max: 1, recovery: 'long', roll: '3d10', desc: 'Ação: teleporta 120 ft. e cria vácuo no ponto de origem (TR FOR a 30 ft. ou puxado e 3d10 força).' }]
            }
        },
        {
            id: 'clockwork_soul',
            name: 'Alma Mecânica (Clockwork Soul)',
            source: 'TCE',
            desc: 'Canaliza a ordem absoluta de Mechanus para cancelar vantagens/desvantagens e criar escudos de força.',
            spellsByLevel: {
                1: ['sp_alarm', 'sp_protection_from_evil_and_good'],
                3: ['sp_aid', 'sp_lesser_restoration'],
                5: ['sp_dispel_magic', 'sp_protection_from_energy'],
                7: ['sp_freedom_of_movement', 'sp_summon_construct'],
                9: ['sp_greater_restoration', 'sp_wall_of_force']
            },
            featuresByLevel: {
                1: [{ name: 'Restaurar Equilíbrio', actionType: 'reaction', max: 2, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Reação quando criatura a 60 ft. rolar d20 com vantagem ou desvantagem: cancela a vantagem/desvantagem (usos = prof.).' }],
                6: [{ name: 'Bastião da Lei', actionType: 'action', roll: '1d8', desc: 'Ação (1 a 5 Pontos de Feitiçaria): envolve criatura a 30 ft. em escudo de d8s que podem ser rolados para reduzir dano sofrido.' }],
                14: [{ name: 'Transe da Ordem', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus (1 min): ataques contra você não têm vantagem e qualquer d20 seu menor que 10 conta como 10.' }],
                18: [{ name: 'Cavalgada Mecânica', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação (cubo 30 ft.): distribui até 100 PV de cura, repara objetos e encerra todas as magias de até 6º círculo.' }]
            }
        }
    ],

    // ==========================================
    // MAGO (11 Subclasses — PHB / XGE / TCE)
    // ==========================================
    wizard: [
        {
            id: 'abjuration',
            name: 'Escola de Abjuração',
            source: 'PHB',
            desc: 'Especialista em barreiras arcanas (Arcane Ward), proteções e anulação de magias inimigas.',
            featuresByLevel: {
                2: [{ name: 'Proteção Arcana (Arcane Ward)', desc: 'Ao conjurar magia de Abjuração de 1º+, cria barreira com PV = 2 × nível de mago + mod. INT que absorve dano antes de você.' }],
                6: [{ name: 'Proteção Projetada', actionType: 'reaction', desc: 'Reação quando criatura a 30 ft. sofre dano: sua Proteção Arcana absorve esse dano.' }],
                10: [{ name: 'Abjuração Aprimorada', desc: 'Soma seu bônus de proficiência em testes de habilidade de magias de Abjuração (como Contra-Mágica e Dissipar Magia).' }],
                14: [{ name: 'Resistência à Magia', defenses: 'Vantagem em TR contra magias; Resistência ao dano de magias', desc: 'Vantagem em Testes de Resistência contra magias e resistência contra o dano de magias.' }]
            }
        },
        {
            id: 'conjuration',
            name: 'Escola de Conjuração',
            source: 'PHB',
            desc: 'Cria objetos do nada, teleporta trocando de lugar com aliados e protege concentração em invocações.',
            featuresByLevel: {
                2: [{ name: 'Conjuração Menor', actionType: 'action', desc: 'Ação: conjura 1 objeto inanimado não mágico (até 3 ft. e 10 lb.) em sua mão ou no chão por 1 hora.' }],
                6: [{ name: 'Transposição Benigna', actionType: 'action', max: 1, recovery: 'long', desc: 'Ação: teleporta até 30 ft. (ou troca de lugar com aliado voluntário). Recarrega ao conjurar Conjuração de 1º+.' }],
                10: [{ name: 'Conjuração Focada', desc: 'Sua concentração em magias da escola de Conjuração não pode ser quebrada ao sofrer dano.' }],
                14: [{ name: 'Invocações Duráveis', desc: 'Qualquer criatura que você invocar ou criar com magia de Conjuração ganha 30 PV temporários.' }]
            }
        },
        {
            id: 'divination',
            name: 'Escola de Adivinhação',
            source: 'PHB',
            desc: 'Prevê o futuro através de Presságios (Portent), substituindo rolagens críticas de aliados ou inimigos.',
            featuresByLevel: {
                2: [{ name: 'Presságio (Portent)', max: 2, recovery: 'long', desc: 'Após descanso longo, role 2d20 e anote. Substitui qualquer ataque, teste ou TR visível antes da rolagem (3d20 no Nvl 14).' }],
                6: [{ name: 'Adivinhação Especializada', desc: 'Ao conjurar magia de Adivinhação de 2º+, recupera 1 espaço gasto de círculo inferior (máx. 5º).' }],
                10: [{ name: 'O Terceiro Olho', actionType: 'action', max: 1, recovery: 'short', desc: 'Ação: ganha Visão no Escuro 60 ft., Visão Etérea 60 ft., ler qualquer idioma ou ver invisível a 10 ft.' }],
                14: [{ name: 'Presságio Maior', max: 3, recovery: 'long', desc: 'Você rola 3d20 (em vez de 2d20) para seu Presságio após cada descanso longo.' }]
            }
        },
        {
            id: 'enchantment',
            name: 'Escola de Encantamento',
            source: 'PHB',
            desc: 'Hipnotiza inimigos, redireciona ataques contra outros agressores e duplica magias de encantamento.',
            featuresByLevel: {
                2: [{ name: 'Olhar Hipnótico', actionType: 'action', desc: 'Ação: criatura a 5 ft. faz TR SAB ou fica enfeitiçada e incapacitada com deslocamento 0 enquanto você mantiver sua ação.' }],
                6: [{ name: 'Encanto Instintivo', actionType: 'reaction', desc: 'Reação quando atacado a 30 ft.: atacante faz TR SAB ou precisa redirecionar o ataque para outra criatura no alcance.' }],
                10: [{ name: 'Encantamento Dividido', desc: 'Quando conjura magia de Encantamento de 1º+ que mira apenas 1 criatura, você pode mirar uma segunda criatura no alcance.' }],
                14: [{ name: 'Alterar Memórias', desc: 'Criaturas enfeitiçadas por suas magias não percebem que foram encantadas e você pode apagar até 1 + CAR horas de memória.' }]
            }
        },
        {
            id: 'evocation',
            name: 'Escola de Evocação',
            source: 'PHB',
            desc: 'Mestre da magia elemental destrutiva, esculpindo explosões para poupar aliados e maximizando dano.',
            featuresByLevel: {
                2: [{ name: 'Esculpir Magias', desc: 'Em magias de Evocação de área, escolhe até 1 + círculo aliados que passam automaticamente no TR e não sofrem dano.' }],
                6: [{ name: 'Truque Potente', desc: 'Quando uma criatura passa no TR contra seu truque de dano, ainda sofre metade do dano.' }],
                10: [{ name: 'Evocação Potencializada', desc: 'Soma seu modificador de Inteligência a 1 rolagem de dano de qualquer magia de Evocação de mago.' }],
                14: [{ name: 'Sobrecarga (Overchannel)', max: 1, recovery: 'long', desc: 'Causa dano máximo em magia de 1º a 5º círculo (1º uso grátis/dia; usos extras causam 2d12 necrótico por círculo).' }]
            }
        },
        {
            id: 'illusion',
            name: 'Escola de Ilusão',
            source: 'PHB',
            desc: 'Manipula a percepção até tornar ilusões fisicamente reais e redirecionar ataques com clones.',
            spellsByLevel: {
                2: ['sp_minor_illusion']
            },
            featuresByLevel: {
                2: [{ name: 'Ilusão Menor Aprimorada', desc: 'Aprende Ilusão Menor e pode criar som e imagem simultaneamente com uma única conjuração.' }],
                6: [{ name: 'Ilusões Maleáveis', actionType: 'action', desc: 'Usa sua ação para alterar a natureza de uma ilusão sua ativa (com duração ≥ 1 min) dentro dos parâmetros da magia.' }],
                10: [{ name: 'Eu Ilusório', actionType: 'reaction', max: 1, recovery: 'short', desc: 'Reação ao ser atacado: cria duplicata ilusória no seu lugar fazendo o ataque errar automaticamente.' }],
                14: [{ name: 'Realidade Ilusória', actionType: 'bonus', desc: 'Ação bônus: torna real por 1 minuto 1 objeto inanimado não mágico que faça parte de uma ilusão sua de 1º+ círculo.' }]
            }
        },
        {
            id: 'necromancy',
            name: 'Escola de Necromancia',
            source: 'PHB',
            desc: 'Drena força vital ao abater inimigos, fortalece hordas de mortos-vivos e comanda mortos-vivos poderosos.',
            featuresByLevel: {
                2: [{ name: 'Colheita Sombria', desc: '1x/turno ao matar criatura com magia de 1º+, recupera PV = 2 × círculo da magia (3 × se for Necromancia).' }],
                6: [{ name: 'Servos Mortos-Vivos', desc: 'Aprende Animar Mortos (atinge +1 alvo); mortos-vivos criados somam seu nível de mago em PV máx. e sua proficiência no dano.' }],
                10: [{ name: 'Acostumado à Não-Vida', defenses: 'Resistência a dano Necrótico; Imune a redução de PV máximos', desc: 'Resistência a dano necrótico e seus PV máximos não podem ser reduzidos.' }],
                14: [{ name: 'Comandar Mortos-Vivos', actionType: 'action', desc: 'Ação: 1 morto-vivo a 60 ft. faz TR CAR ou fica sob seu controle (mortos-vivos com INT ≥ 12 repetem TR a cada hora).' }]
            }
        },
        {
            id: 'transmutation',
            name: 'Escola de Transmutação',
            source: 'PHB',
            desc: 'Altera a matéria, forja uma Pedra do Transmutador mágica e assume formas bestiais.',
            featuresByLevel: {
                2: [{ name: 'Alquimia Menor', desc: 'Transforma temporariamente 1 pé cúbico de madeira, pedra, ferro, cobre ou prata em outro desses materiais por até 1 hora.' }],
                6: [{ name: 'Pedra do Transmutador', desc: 'Cria pedra mágica que concede ao portador: Visão no Escuro 60 ft., +10 ft. desloc., proficiência em TR CON ou resistência a 1 elemento.' }],
                10: [{ name: 'Metamorfo', max: 1, recovery: 'short', desc: 'Aprende Metamorfose e pode conjurá-la em si mesmo (besta ND ≤ 1) sem gastar espaço 1x/descanso curto.' }],
                14: [{ name: 'Mestre Transmutador', actionType: 'action', desc: 'Consome sua Pedra do Transmutador para: Transmutação Maior, Panaceia (cura total/doenças), Restaurar Juventude ou Restaurar Vida (Reviver os Mortos).' }]
            }
        },
        {
            id: 'war_magic',
            name: 'Magia de Guerra (War Magic)',
            source: 'XGE',
            desc: 'Combina evocação e abjuração no campo de batalha: soma Inteligência na Iniciativa e defende com reação.',
            featuresByLevel: {
                2: [{ name: 'Deflexão Arcana & Sagacidade Tática', actionType: 'reaction', initiativeAbility: 'int', desc: 'Soma mod. INT na Iniciativa. Reação ao ser atingido ou falhar em TR: +2 CA ou +4 no TR (no próximo turno só conjura truques).' }],
                6: [{ name: 'Surto de Poder', desc: 'Armazena cargas (até mod. INT) ao usar Contra-Mágica/Dissipar Magia; gasta 1 carga ao causar dano mágico para +metade do nível em força.' }],
                10: [{ name: 'Magia Durável', desc: 'Enquanto mantiver concentração em uma magia, você ganha +2 de bônus na CA e em todos os Testes de Resistência.' }],
                14: [{ name: 'Manto Defletor', desc: 'Ao usar Deflexão Arcana, até 3 criaturas à escolha a até 60 ft. sofrem dano de força igual à metade do seu nível de mago.' }]
            }
        },
        {
            id: 'bladesinging',
            name: 'Cantores da Lâmina (Bladesinging)',
            source: 'TCE',
            desc: 'Esgrimista arcano élfico que ativa a Canção da Lâmina (+INT na CA e concentração) e mistura ataques com truques.',
            proficiencies: { armor: ['light'], weapons: ['rapieira'] },
            featuresByLevel: {
                2: [{ name: 'Canção da Lâmina (Bladesong)', actionType: 'bonus', max: 2, recovery: 'long', scaleRule: 'prof_bonus', desc: 'Ação bônus (1 min, usos = prof., sem armadura média/pesada/escudo): +mod. INT na CA e em concentração, +10 ft. desloc. e vant. Acrobacia.' }],
                6: [{ name: 'Ataque Extra (Cantor da Lâmina)', desc: 'Ataca duas vezes na ação de Ataque e pode substituir um dos ataques pela conjuração de um dos seus truques.' }],
                10: [{ name: 'Canção da Defesa', actionType: 'reaction', desc: 'Durante a Canção da Lâmina, reação ao sofrer dano: gasta 1 espaço de magia para reduzir o dano em 5 × círculo do espaço.' }],
                14: [{ name: 'Canção da Vitória', desc: 'Enquanto a Canção da Lâmina estiver ativa, adiciona seu modificador de Inteligência ao dano de ataques corpo a corpo com arma.' }]
            }
        },
        {
            id: 'scribes',
            name: 'Ordem dos Escribas',
            source: 'TCE',
            desc: 'Possui um Grimório Desperto capaz de trocar o tipo de dano elemental das magias e projetar uma mente espectral.',
            featuresByLevel: {
                2: [{ name: 'Pena de Mago & Grimório Desperto', desc: 'Copia magias em 2 min/círculo, conjura 1 ritual/dia sem +10 min e pode trocar o tipo de dano de uma magia pelo de outra do mesmo círculo no grimório.' }],
                6: [{ name: 'Manifestar Mente', actionType: 'bonus', max: 1, recovery: 'long', desc: 'Ação bônus manifesta mente espectral do grimório (voo 30 ft., 300 ft. alcance); pode conjurar magias a partir do espaço dela (prof. vezes/dia).' }],
                10: [{ name: 'Mestre Escriba', desc: 'Após descanso longo, cria 1 Pergaminho de Magia temporário (1º ou 2º círculo, conjurado 1 círculo acima) que dura até o próximo descanso.' }],
                14: [{ name: 'Um com a Palavra', actionType: 'reaction', max: 1, recovery: 'long', desc: 'Vantagem em Arcanismo. Com Mente Manifestada ativa, reação ao sofrer dano: dissipa a mente para anular todo o dano (perde temporariamente 3d6 círculos de magias).' }]
            }
        }
    ]
};