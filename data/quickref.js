// Referência Rápida D&D 5e (PT-BR) — Regras de Jogador e Regras do Mestre
export const QUICKREF_RULES = [
    // ==========================================
    // REGRAS DE JOGADOR
    // ==========================================
    {
        id: 'qr_move_basic',
        role: 'player',
        category: 'Movimento',
        name: 'Mover-se e Terreno Difícil',
        desc: 'Você pode se mover a qualquer momento durante seu turno (antes, depois ou entre ações), dividindo o deslocamento como quiser.\n• Terreno difícil: cada 1,5m (5 ft.) custa +1,5m de deslocamento.\n• Mover criatura agarrada: custa o dobro do movimento, salvo se ela for pelo menos dois tamanhos menor.'
    },
    {
        id: 'qr_move_climb_swim_crawl',
        role: 'player',
        category: 'Movimento',
        name: 'Escalar, Nadar, Rastejar e Levantar-se',
        desc: '• Escalar, nadar ou rastejar: custa +1,5m extra para cada 1,5m percorridos (salvo se possuir deslocamento específico).\n• Levantar-se (de Caído): custa metade do seu deslocamento total.\n• Cair no chão: custa 0m.'
    },
    {
        id: 'qr_move_jump',
        role: 'player',
        category: 'Movimento',
        name: 'Salto em Distância e Salto em Altura',
        desc: '• Salto em distância (com 3m de corrida): distância em pés igual ao valor de Força (metade sem corrida).\n• Salto em altura (com 3m de corrida): 3 + modificador de Força em pés (metade sem corrida). Com os braços estendidos, alcança metade da altura adicional.'
    },
    {
        id: 'qr_act_attack_grapple',
        role: 'player',
        category: 'Ações',
        name: 'Ataque, Agarrão e Encontrão',
        desc: '• Ataque: golpe corpo a corpo, à distância ou especial.\n• Agarrar (alvo até 1 tamanho maior, mão livre): Atletismo contra Atletismo ou Acrobacia do alvo. Sucesso aplica Agarrado.\n• Encontrão (Shove): Atletismo contra Atletismo ou Acrobacia do alvo para derrubar (Caído) ou empurrar 1,5m.'
    },
    {
        id: 'qr_act_cast_dash_disengage_dodge',
        role: 'player',
        category: 'Ações',
        name: 'Conjurar, Disparada, Desengajar e Esquivar',
        desc: '• Disparada: ganha deslocamento extra igual ao deslocamento atual.\n• Desengajar: seu movimento não provoca ataques de oportunidade até o fim do turno.\n• Esquivar: ataques contra você têm desvantagem (se vir o atacante) e você tem vantagem em TR de Destreza até o próximo turno.'
    },
    {
        id: 'qr_act_help_hide_ready_search',
        role: 'player',
        category: 'Ações',
        name: 'Ajudar, Esconder, Preparar, Procurar e Usar Objeto',
        desc: '• Ajudar: concede vantagem no próximo teste de habilidade do aliado ou no próximo ataque contra inimigo a até 1,5m de você.\n• Esconder: teste de Furtividade contra a Percepção passiva dos inimigos.\n• Preparar: define gatilho e ação para disparar com sua Reação (magia preparada exige concentração).\n• Procurar: teste de Percepção ou Investigação.'
    },
    {
        id: 'qr_bonus_two_weapon',
        role: 'player',
        category: 'Ação Bônus e Reação',
        name: 'Combater com Duas Armas (Ação Bônus)',
        desc: 'Ao usar a ação Ataque com uma arma corpo a corpo leve, pode usar a ação bônus para atacar com outra arma corpo a corpo leve na outra mão.\n• Não soma o modificador de atributo no dano do ataque secundário (exceto se negativo ou com Estilo de Luta específico).'
    },
    {
        id: 'qr_reaction_opp',
        role: 'player',
        category: 'Ação Bônus e Reação',
        name: 'Ataque de Oportunidade e Reações',
        desc: 'Você tem no máximo 1 reação por rodada (recupera no início do seu turno).\n• Ataque de Oportunidade: quando uma criatura hostil visível sai do seu alcance sem usar Desengajar, faça 1 ataque corpo a corpo contra ela.'
    },
    {
        id: 'qr_rolls_adv_prof',
        role: 'player',
        category: 'Jogadas e Modificadores',
        name: 'Vantagem, Desvantagem, Resistência e Vulnerabilidade',
        desc: '• Vantagem / Desvantagem: role 2d20 e fique com o maior ou menor. Se houver ambas simultaneamente, cancelam-se independentemente da quantidade.\n• Resistência: metade do dano. Vulnerabilidade: dobro do dano (aplicadas após modificadores fixos).'
    },
    {
        id: 'qr_env_light_vision',
        role: 'player',
        category: 'Ambiente e Visão',
        name: 'Iluminação, Escuridão e Sentidos',
        desc: '• Luz plena: visão normal.\n• Penumbra (escuridão leve): desvantagem em Percepção baseada em visão.\n• Escuridão total (escuridão densa): trata-se como Cego para enxergar na área.\n• Visão no Escuro: vê penumbra como luz plena e escuro como penumbra (tons de cinza).\n• Visão Verdadeira: enxerga em escuridão normal/mágica, invisíveis, ilusões e formas originais.'
    },
    {
        id: 'qr_env_cover_fall',
        role: 'player',
        category: 'Ambiente e Visão',
        name: 'Cobertura, Queda e Asfixia',
        desc: '• Meia cobertura: +2 na CA e em TR de Destreza.\n• Três-quartos de cobertura: +5 na CA e em TR de Destreza.\n• Cobertura total: não pode ser alvo direto de ataques ou magias.\n• Queda: 1d6 de concussão a cada 3m (10 ft.), máx. 20d6; fica Caído se sofrer dano.\n• Asfixia: prende o ar por 1 + mod. CON minutos (mín. 30s); ao acabar, sobrevive mod. CON rodadas (mín. 1) antes de cair a 0 PV.'
    },

    // ==========================================
    // REGRAS DO MESTRE — 1. ARBITRAGEM & TESTES
    // ==========================================
    {
        id: 'dm_dc_table',
        role: 'dm',
        category: '1. Arbitragem e Testes',
        name: 'CDs Padrão (Tabela de Dificuldade)',
        desc: '• Muito Fácil: CD 5\n• Fácil: CD 10\n• Média: CD 15\n• Difícil: CD 20\n• Muito Difícil: CD 25\n• Quase Impossível: CD 30'
    },
    {
        id: 'dm_passive_group_checks',
        role: 'dm',
        category: '1. Arbitragem e Testes',
        name: 'Testes Passivos e Testes em Grupo',
        desc: '• Teste Passivo: 10 + todos os modificadores (+5 se tiver vantagem, -5 se tiver desvantagem). Use para ações repetidas sem rolagem ou quando não quiser alertar os jogadores (ex.: Percepção contra emboscada).\n• Teste em Grupo: todos os envolvidos rolam. Se pelo menos metade tiver sucesso, o grupo inteiro passa (ideal para Furtividade coletiva, escalada em corda ou travessia).'
    },
    {
        id: 'dm_adv_disadv',
        role: 'dm',
        category: '1. Arbitragem e Testes',
        name: 'Vantagem, Desvantagem e Sucesso com Custo',
        desc: '• Vantagem / Desvantagem: role 2d20 e use o maior ou menor. Fontes não acumulam; qualquer combinação de vantagem e desvantagem se anula.\n  Fontes comuns de Vantagem: ação Ajudar, alvo Caído (corpo a corpo), atacante Invisível/Escondido, alvo Paralisado/Atordoado/Contido.\n  Fontes comuns de Desvantagem: distância longa, alvo Esquivando, atacante Cego/Envenenado/Assustado, ataque à distância com inimigo a 1,5m.\n• Sucesso com Custo (DMG): se a falha for por 1 ou 2 pontos, conceda o sucesso junto de uma complicação (barulho, perda de tempo, dano leve, ferramenta quebrada ou atenção indesejada).'
    },

    // ==========================================
    // REGRAS DO MESTRE — 2. COMBATE & CONSEQUÊNCIAS
    // ==========================================
    {
        id: 'dm_combat_actions',
        role: 'dm',
        category: '2. Combate e Consequências',
        name: 'Ações Comuns em Combate (Referência)',
        desc: '• Disparada: dobra o deslocamento no turno.\n• Desengajar: movimento não provoca ataques de oportunidade.\n• Esquivar: ataques contra si têm desvantagem; vantagem em TR de DES.\n• Ajudar: dá vantagem no próximo teste de habilidade do aliado ou próximo ataque contra alvo a 1,5m.\n• Esconder: Furtividade vs. Percepção Passiva.\n• Preparar: define gatilho + ação (gasta Reação; magia preparada exige Concentração).\n• Agarrar / Encontrão: Atletismo vs. Atletismo ou Acrobacia (agarra, derruba ou empurra 1,5m).'
    },
    {
        id: 'dm_cover_fall',
        role: 'dm',
        category: '2. Combate e Consequências',
        name: 'Cobertura e Queda',
        desc: 'Cobertura:\n• Meia cobertura (mureta, outra criatura): +2 na CA e em TR de Destreza.\n• Três-quartos de cobertura (seteira, tronco grosso): +5 na CA e em TR de Destreza.\n• Cobertura total: não pode ser alvo direto de ataques ou magias.\n\nQueda:\n• 1d6 de dano de concussão para cada 3m (10 pés) de queda, máximo de 20d6.\n• Se sofrer qualquer dano da queda, aterrissa na condição Caído.'
    },
    {
        id: 'dm_massive_damage',
        role: 'dm',
        category: '2. Combate e Consequências',
        name: 'Morte Instantânea e Dano Maciço (Opcional)',
        desc: '• Morte Instantânea (PHB): se o dano restante após cair a 0 PV for igual ou maior que os PV máximos do alvo, ele morre instantaneamente.\n• Choque de Sistema / Dano Maciço (DMG): ao sofrer dano de uma única fonte >= metade dos PV máximos, faz TR de CON CD 15. Em falha, role 1d10:\n  1: cai a 0 PV\n  2–3: cai a 0 PV, mas fica estável\n  4–5: Atordoado até o fim do próximo turno\n  6–7: sem reações e desvantagem em ataques/testes até o fim do próximo turno\n  8–10: sem reações até o fim do próximo turno.'
    },
    {
        id: 'dm_lingering_injuries',
        role: 'dm',
        category: '2. Combate e Consequências',
        name: 'Ferimentos Persistentes e Sangramento (Opcional)',
        desc: 'Gatilhos: acerto crítico, cair a 0 PV sem morrer ou falhar por 5+ em TR contra a morte. Role 1d20:\n• 1: Perde um olho (desv. Percepção visual e ataques à distância).\n• 2: Perde braço ou mão.\n• 3: Perde pé ou perna (metade do deslocamento; cai ao usar Disparada).\n• 4: Manco (-1,5m deslocamento; TR DES CD 10 ao usar Disparada ou cai).\n• 5–7: Ferimento Interno (TR CON CD 15 para agir em combate ou perde ação).\n• 8–10: Costelas Quebradas (igual acima, CD 10).\n• 11–13: Cicatriz Horrível (desv. Persuasão, vant. Intimidação).\n• 14–16: Ferimento Supurado / Sangramento (PV máx. reduz 1 a cada 24h até cura mágica ou Medicina CD 15).\n• 17–20: Cicatriz menor (sem penalidade).'
    },

    // ==========================================
    // REGRAS DO MESTRE — 3. EXPLORAÇÃO & VIAGEM
    // ==========================================
    {
        id: 'dm_travel_pace',
        role: 'dm',
        category: '3. Exploração e Viagem',
        name: 'Ritmo de Viagem, Marcha Forçada e Forrageio',
        desc: 'Ritmo de Viagem:\n• Rápido: 6 km/h | 48 km/dia (-5 na Percepção Passiva).\n• Normal: 4,5 km/h | 36 km/dia.\n• Lento: 3 km/h | 24 km/dia (permite usar Furtividade).\n\nMarcha Forçada (> 8h/dia):\n• Ao fim de cada hora extra, TR de CON CD 10 + horas além de 8; em falha, ganha 1 nível de Exaustão.\n\nForragear (Sobrevivência): CD 10 (abundante), CD 15 (limitado), CD 20 (escasso).'
    },
    {
        id: 'dm_extreme_weather',
        role: 'dm',
        category: '3. Exploração e Viagem',
        name: 'Clima Extremo (Frio, Calor e Tempestades)',
        desc: '• Frio Extremo (< -18°C): TR CON CD 10 por hora ou +1 Exaustão (imune com roupas de inverno ou resistência a frio).\n• Calor Extremo (> 38°C): TR CON CD 5 (+1/hora) sem água; desvantagem com armadura média/pesada ou roupas pesadas.\n• Chuva Pesada / Precipitação Forte: área levemente obscurecida (desv. Percepção visual), desv. em Percepção auditiva e apaga chamas abertas.\n• Vento Forte / Tempestade: desv. em ataques à distância com armas e Percepção auditiva, dispersa névoas, apaga chamas e derruba voadores no fim do turno se não pousarem.'
    },
    {
        id: 'dm_visibility_survival',
        role: 'dm',
        category: '3. Exploração e Viagem',
        name: 'Visibilidade, Fome, Sede e Sufocamento',
        desc: 'Visibilidade:\n• Luz Forte: visão normal.\n• Penumbra (levemente obscurecido): desvantagem em Percepção baseada em visão.\n• Escuridão (densamente obscurecido): trata-se como Cego.\n\nSobrevivência:\n• Água: 4L/dia (8L no calor). Sem água: TR CON CD 15 ou +1 Exaustão (automático se já tiver Exaustão).\n• Comida: 500g/dia. Aguenta 3 + mod. CON dias (mín. 1) sem comer; depois ganha +1 Exaustão por dia.\n• Sufocamento: segura o fôlego por 1 + mod. CON minutos (mín. 30s). Ao acabar, sobrevive mod. CON rodadas (mín. 1) antes de cair a 0 PV.'
    },

    // ==========================================
    // REGRAS DO MESTRE — 4. PERIGOS & ARMADILHAS
    // ==========================================
    {
        id: 'dm_traps_severity',
        role: 'dm',
        category: '4. Perigos e Armadilhas',
        name: 'Armadilhas: Detectar, Desarmar e Severidade',
        desc: 'Detectar e Desarmar:\n• Notar: Percepção (ativa ou passiva) | Entender: Investigação | Desarmar: Ferramentas de Ladrão (DES), Arcanismo ou Dissipar Magia.\n\nSeveridade (CD | Bônus de Ataque):\n• Contratempo: CD 10–11 | Ataque +3 a +5\n• Perigosa: CD 12–15 | Ataque +6 a +8\n• Mortal: CD 16–20 | Ataque +9 a +12\n\nDano por Patamar (Contratempo / Perigosa / Mortal):\n• Nível 1–4: 1d10 / 2d10 / 4d10\n• Nível 5–10: 2d10 / 4d10 / 10d10\n• Nível 11–16: 4d10 / 10d10 / 18d10\n• Nível 17–20: 10d10 / 18d10 / 24d10'
    },
    {
        id: 'dm_poisons',
        role: 'dm',
        category: '4. Perigos e Armadilhas',
        name: 'Venenos: 4 Tipos e Exemplos de CD/Dano',
        desc: 'Tipos:\n• Contato: ativa ao tocar pele exposta.\n• Ingerido: precisa ser engolido em comida/bebida.\n• Inalado: nuvem em cubo de 1,5m ao abrir o frasco.\n• Ferimento: aplicado em arma/munição (ativa ao causar dano cortante ou perfurante).\n\nExemplos (DMG):\n• Veneno Básico (Ferimento, 100 po): TR CON CD 10 ou 1d4 veneno.\n• Veneno de Serpente (Ferimento, 200 po): TR CON CD 11 ou 3d6 veneno (metade se passar).\n• Sangue de Assassino (Ingerido, 150 po): TR CON CD 10 ou 1d12 veneno + Envenenado 24h.\n• Mucosa de Verme (Contato, 200 po): TR CON CD 13 ou Envenenado e Paralisado 1 min.\n• Essência de Éter (Inalado, 300 po): TR CON CD 15 ou Envenenado 8h e Inconsciente.'
    },
    {
        id: 'dm_diseases',
        role: 'dm',
        category: '4. Perigos e Armadilhas',
        name: 'Doenças Comuns e Testes de Resistência',
        desc: 'Ao ser exposto, o personagem faz um TR de CON; se falhar, contrai a doença após o período de incubação:\n• Febre do Esgoto (TR CON CD 11, incub. 1d4 dias): ganha 1 nível de Exaustão e não recupera PV por Dados de Vida ou descanso. TR CON CD 11 após cada Descanso Longo (falha = +1 Exaustão; sucesso = -1 Exaustão até curar).\n• Febre Gargalhante (TR CON CD 13, incub. 1d4 horas): +1 Exaustão; ao sofrer dano ou estresse, TR CON CD 13 ou cai Caído e Incapacitado rindo por 1 min.\n• Podridão Visível (TR CON CD 12, incub. 1d4 dias): desvantagem em testes/TR de Carisma e alucinações; ganha +1 Exaustão por dia até ser curado por magia ou 3 sucessos em TR CON CD 12.'
    },
    {
        id: 'dm_madness',
        role: 'dm',
        category: '4. Perigos e Armadilhas',
        name: 'Loucura: Curto, Longo Prazo e Indefinida (Opcional)',
        desc: 'Desencadeada por horrores planares, traumas extremos ou magias (geralmente TR de SAB ou CAR).\n• Curto Prazo (1d10 minutos): paralisia de pânico, incapacitado rindo/chorando, foge da fonte do terror, fica atordoado ou desmaia. (Curável por Acalmar Emoções / Restauração Menor).\n• Longo Prazo (1d10 × 10 horas): paranoia severa, compulsão, amnésia parcial, delírios, incapacidade de falar ou desvantagem em testes de atributo. (Curável por Restauração Maior).\n• Indefinida (permanente até curar): o personagem ganha um novo defeito de personalidade grave (obsessão, desconfiança total, apatia). Só removida por Restauração Maior ou Desejo.'
    },

    // ==========================================
    // REGRAS DO MESTRE — 5. DESCANSO & RECUPERAÇÃO
    // ==========================================
    {
        id: 'dm_rest_armor_sleep',
        role: 'dm',
        category: '5. Descanso e Recuperação',
        name: 'Descanso Curto, Longo, Armadura e Privação de Sono',
        desc: '• Descanso Curto: mín. 1 hora de atividade leve; permite gastar Dados de Vida (+ mod. CON por dado) e recuperar habilidades de descanso curto.\n• Descanso Longo: mín. 8 horas (máx. 1 a cada 24h); recupera todos os PV, espaços de magia e metade dos Dados de Vida gastos. Interrompido só se houver 1h+ de combate, marcha ou conjuração.\n• Dormir com Armadura Média ou Pesada (XGE): recupera apenas 1/4 dos Dados de Vida gastos (mín. 1) e NÃO reduz níveis de Exaustão.\n• Ficar 24h sem dormir (XGE): TR CON CD 10 (+5 por dia extra sem dormir) ou +1 Exaustão.'
    },
    {
        id: 'dm_exhaustion_levels',
        role: 'dm',
        category: '5. Descanso e Recuperação',
        name: 'Tabela de Exaustão (Níveis 1 a 6)',
        desc: 'Os efeitos são cumulativos:\n• Nível 1: Desvantagem em testes de habilidade.\n• Nível 2: Deslocamento reduzido à metade.\n• Nível 3: Desvantagem em jogadas de ataque e Testes de Resistência.\n• Nível 4: Pontos de Vida máximos reduzidos à metade.\n• Nível 5: Deslocamento reduzido a 0.\n• Nível 6: Morte.\nUm Descanso Longo com comida e água reduz a Exaustão em 1 nível.'
    },

    // ==========================================
    // REGRAS DO MESTRE — 6. OBJETOS & SERVIÇOS
    // ==========================================
    {
        id: 'dm_objects_ac_hp',
        role: 'dm',
        category: '6. Objetos e Serviços',
        name: 'CA e PV de Objetos (Material e Tamanho)',
        desc: 'CA por Material:\n• Pano, papel, corda: CA 11 | Cristal, vidro, gelo: CA 13\n• Madeira, osso: CA 15 | Pedra: CA 17\n• Ferro, aço: CA 19 | Mithral: CA 21 | Adamante: CA 23\n\nPV por Tamanho (Frágil / Resistente):\n• Miúdo (garrafa, fechadura): 2 (1d4) / 5 (2d4)\n• Pequeno (baú, alaúde): 3 (1d6) / 10 (3d6)\n• Médio (barril, candelabro): 4 (1d8) / 18 (4d8)\n• Grande (carroça, porta reforçada): 5 (1d10) / 27 (5d10)\n*Objetos são imunes a dano psíquico e veneno.'
    },
    {
        id: 'dm_lifestyle',
        role: 'dm',
        category: '6. Objetos e Serviços',
        name: 'Estilo de Vida (Custos Diários e Efeitos)',
        desc: '• Miserável (0): sem abrigo, exposto a crime, clima e doenças.\n• Esquálido (1 pp/dia): abrigo precário, comida ruim, risco constante de roubo.\n• Pobre (2 pp/dia): simples e sem segurança; acesso limitado a contatos influentes.\n• Modesto (1 po/dia): pousada simples, equipamento conservado, sem chamar atenção.\n• Confortável (2 po/dia): quarto privado, boas refeições, convivência com mercadores e artesãos.\n• Rico (4 po/dia): luxo, servos, acesso a guildas e autoridades locais.\n• Aristocrático (10+ po/dia): mansões, banquetes, influência política (e alvo de intrigas).'
    },
    {
        id: 'dm_services',
        role: 'dm',
        category: '6. Objetos e Serviços',
        name: 'Serviços Comuns (Contratados, Transporte e Magia)',
        desc: '• Contratado não-treinado (carregador, guia local): 2 pp/dia.\n• Contratado treinado (ferreiro, mercenário, escriba): 2 po/dia.\n• Mensageiro: 2 pc por milha (1,6 km).\n• Carruagem entre cidades: 3 pc/milha | Dentro da cidade: 1 pc.\n• Passagem de navio: 1 pp/milha | Pedágio de estrada/portão: 1 pc.\n• Serviços de Conjuração (referência PHB): magias comuns de 1º–2º círculo em templos/guildas custam 10 a 50 po (+ custo de componentes materiais consumidos); magias raras exigem favor ou missão.'
    },

    // ==========================================
    // REGRAS DO MESTRE — 7. ENCONTROS & NPCS
    // ==========================================
    {
        id: 'dm_xp_budget',
        role: 'dm',
        category: '7. Encontros e NPCs',
        name: 'Orçamento de XP por Jogador e Multiplicadores',
        desc: 'Limiares por Jogador (Fácil / Médio / Difícil / Mortal):\n• Nv 1: 25 / 50 / 75 / 100 | Nv 2: 50 / 100 / 150 / 200\n• Nv 3: 75 / 150 / 225 / 400 | Nv 4: 125 / 250 / 375 / 500\n• Nv 5: 250 / 500 / 750 / 1.100 | Nv 6: 300 / 600 / 900 / 1.400\n• Nv 7: 350 / 750 / 1.100 / 1.700 | Nv 8: 450 / 900 / 1.400 / 2.100\n• Nv 9: 550 / 1.100 / 1.600 / 2.400 | Nv 10: 600 / 1.200 / 1.900 / 2.800\n• Nv 11–14: Médio 1.600–2.500 | Mortal 3.600–5.700\n• Nv 15–20: Médio 2.800–5.700 | Mortal 6.400–12.700\n\nMultiplicador por Nº de Monstros (para grupo de 3–5 PJs):\n• 1 monstro: ×1 | 2: ×1,5 | 3–6: ×2 | 7–10: ×2,5 | 11–14: ×3 | 15+: ×4\n*(Some o orçamento dos PJs e compare com o XP ajustado dos monstros.)'
    },
    {
        id: 'dm_npc_attitudes',
        role: 'dm',
        category: '7. Encontros e NPCs',
        name: 'Atitudes de NPC e CDs de Interação Social',
        desc: 'Teste de Carisma (Persuasão, Enganação ou Intimidação) conforme a atitude inicial:\n\n• Amigável:\n  CD 0: ajuda sem risco/sacrifício.\n  CD 10: aceita risco ou sacrifício menor.\n  CD 20: aceita risco ou sacrifício significativo.\n\n• Indiferente:\n  CD 0: não ajuda nem atrapalha.\n  CD 10: faz favor sem risco/sacrifício.\n  CD 20: aceita risco ou sacrifício menor.\n\n• Hostil:\n  CD 0: opõe-se ao grupo se não correr risco.\n  CD 10: não atrapalha (mas não ajuda).\n  CD 20: faz um favor sem risco/sacrifício.'
    },
    {
        id: 'dm_random_encounters',
        role: 'dm',
        category: '7. Encontros e NPCs',
        name: 'Encontros Aleatórios (Frequência e Tabelas Rápidas 1d6)',
        desc: 'Frequência (DMG): role 1d20 a cada hora (masmorra) ou 4–8h de viagem; encontro ocorre em 18–20 (ou 16–20 em área perigosa).\n\n• Floresta (1d6): 1. Lobos/bandidos emboscando | 2. Mercador com carroça quebrada | 3. Ruína coberta de musgo com trilha recente | 4. Patrulha de guardas/patrulheiros | 5. Besta territorial (urso-coruja/javali) | 6. Clima súbito ou névoa sobrenatural.\n• Masmorra (1d6): 1. Patrulha de monstros errantes | 2. Armadilha antiga já disparada (com corpo) | 3. Criatura saqueando/comendo distraída | 4. Corrente de ar, som distante ou tremor | 5. Prisioneiro ou explorador perdido | 6. Fogo-fátuo, limo ou enxame.\n• Cidade (1d6): 1. Batedor de carteiras em multidão | 2. Briga de taverna ou beco | 3. Patrulha da guarda cobrando taxa/busca | 4. Pregador, arauto ou boato urgente | 5. Nobre em carruagem bloqueando a rua | 6. Contato suspeito oferecendo serviço rápido.'
    }
];