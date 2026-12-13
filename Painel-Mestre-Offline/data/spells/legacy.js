export const OFFICIAL_SPELLS = [
    // ==========================================
    // TRUQUES (0) — PHB / XGE / TCE
    // ==========================================
    {
        id: 'sp_acid_splash', name: 'Espirro Ácido', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Ácido', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Arremessa bolha de ácido em 1 criatura (ou 2 criaturas a até 5 ft. uma da outra). Falha no TR de DES causa 1d6 ácido.'
    },
    {
        id: 'sp_chill_touch', name: 'Toque Arrepiante', level: 0, school: 'Necromancia',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Necrótico', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico à distância; causa 1d8 necrótico e o alvo não pode recuperar PV até o início do seu próximo turno.'
    },
    {
        id: 'sp_dancing_lights', name: 'Globos de Luz', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Luz', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria até 4 luzes flutuantes (penumbra 10 ft. cada) que podem ser movidas até 60 ft. com ação bônus.'
    },
    {
        id: 'sp_druidcraft', name: 'Druidismo', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Prevê o clima (24h), faz flor desabrochar, cria efeito sensorial natural inofensivo ou acende/apaga chama pequena.'
    },
    {
        id: 'sp_eldritch_blast', name: 'Rajada Mística', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d10 Força', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Um feixe de energia crepitante atinge uma criatura à distância em um ataque mágico (mais feixes em níveis maiores).'
    },
    {
        id: 'sp_fire_bolt', name: 'Raio de Fogo', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d10 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico à distância; causa 1d10 de dano de fogo e incendeia objetos inflamáveis não carregados.'
    },
    {
        id: 'sp_guidance', name: 'Orientação', level: 0, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Uma criatura voluntária pode somar 1d4 em um teste de habilidade à escolha dela antes de a magia terminar.'
    },
    {
        id: 'sp_light', name: 'Luz', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Luz 20/40 ft.', notes: 'D: 1h • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Um objeto tocado emite luz plena em 20 ft. e penumbra por mais 20 ft. durante 1 hora.'
    },
    {
        id: 'sp_mage_hand', name: 'Mãos Mágicas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria uma mão espectral flutuante que manipula objetos de até 5 kg (10 lb.), abre portas destrancadas e carrega itens.'
    },
    {
        id: 'sp_mending', name: 'Consertar', level: 0, school: 'Transmutação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Reparo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Repara uma única quebra ou rasgo de até 30 cm em um objeto tocado, sem deixar marcas.'
    },
    {
        id: 'sp_message', name: 'Mensagem', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sussurra uma mensagem que apenas o alvo ouve; o alvo pode responder com um sussurro que só você ouve.'
    },
    {
        id: 'sp_minor_illusion', name: 'Ilusão Menor', level: 0, school: 'Ilusão',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão', notes: 'D: 1m • S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria um som ou a imagem estática de um objeto de até 5 ft. cúbicos por 1 minuto (Investigação contra sua CD revela).'
    },
    {
        id: 'sp_poison_spray', name: 'Rajada de Veneno', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '10 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d12 Veneno', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Nuvem de gás tóxico sobre uma criatura à vista; falha no TR de CON causa 1d12 de dano de veneno.'
    },
    {
        id: 'sp_prestidigitation', name: 'Prestidigitação', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: até 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Truque arcano menor: efeito sensorial, acender/apagar velas, limpar/sujar objeto, aquecer/temperar comida ou criar marca/bugiganga.'
    },
    {
        id: 'sp_produce_flame', name: 'Criar Chamas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '1d8 Fogo', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Chama na mão ilumina 10 ft. (+10 ft. penumbra) e pode ser arremessada até 30 ft. (ataque mágico: 1d8 fogo).'
    },
    {
        id: 'sp_ray_of_frost', name: 'Raio de Gelo', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Frio', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico à distância; causa 1d8 de dano de frio e reduz o deslocamento do alvo em 10 ft. até o início do seu próximo turno.'
    },
    {
        id: 'sp_resistance', name: 'Resistência', level: 0, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Uma criatura voluntária pode somar 1d4 em um teste de resistência à escolha dela antes de a magia terminar.'
    },
    {
        id: 'sp_sacred_flame', name: 'Chama Sagrada', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d8 Radiante', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Chama radiante desce sobre uma criatura à vista. Falha no TR de DES causa 1d8 radiante; ignora cobertura.'
    },
    {
        id: 'sp_shillelagh', name: 'Bordão Místico', level: 0, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d8 Conc. Mág.', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Clava ou bordão passa a usar seu atributo de conjuração para ataque/dano, causa 1d8 e conta como arma mágica.'
    },
    {
        id: 'sp_shocking_grasp', name: 'Toque Chocante', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '1d8 Elétrico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico corpo a corpo (vantagem contra armadura de metal); causa 1d8 elétrico e impede reações do alvo.'
    },
    {
        id: 'sp_spare_the_dying', name: 'Estabilizar', level: 0, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Estabiliza', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Toca uma criatura viva a 0 PV e a estabiliza automaticamente (sem efeito em mortos-vivos ou constructos).'
    },
    {
        id: 'sp_thaumaturgy', name: 'Taumaturgia', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: até 1m • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria pequeno prodígio sobrenatural: voz 3x mais alta, chamas tremeluzem, tremor inofensivo, som místico, abre portas destrancadas ou muda olhos.'
    },
    {
        id: 'sp_thorn_whip', name: 'Chicote de Espinhos', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '',
        effect: '1d6 Perf.', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico corpo a corpo a até 30 ft.; causa 1d6 perfurante e puxa criatura Grande ou menor até 10 ft. em sua direção.'
    },
    {
        id: 'sp_vicious_mockery', name: 'Zombaria Perversa', level: 0, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '1d4 Psíquico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo que possa ouvi-lo faz TR de SAB ou sofre 1d4 psíquico e tem desvantagem no próximo ataque.'
    },
    {
        id: 'sp_frostbite', name: 'Congelamento', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Frio', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Alvo à vista faz TR de CON ou sofre 1d6 de frio e tem desvantagem no próximo ataque com arma.'
    },
    {
        id: 'sp_toll_the_dead', name: 'Badalar dos Mortos', level: 0, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '1d8 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Alvo faz TR de SAB ou sofre 1d8 necrótico (ou 1d12 necrótico se já estiver abaixo dos PV máximos).'
    },
    {
        id: 'sp_booming_blade', name: 'Lâmina Estrondosa', level: 0, school: 'Evocação',
        castingTime: '1A', range: '5 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Trovão', notes: 'D: 1 rd • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Faz 1 ataque corpo a corpo com arma (valor mín. 1 pp). Se o alvo se mover voluntariamente antes do seu próximo turno, sofre 1d8 trovão.'
    },
    {
        id: 'sp_green_flame_blade', name: 'Lâmina da Chama Verde', level: 0, school: 'Evocação',
        castingTime: '1A', range: '5 ft.', hitType: 'attack', saveStat: '',
        effect: 'Fogo Extra', notes: 'Instantânea • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Faz 1 ataque corpo a corpo com arma (valor mín. 1 pp); fogo salta para segunda criatura a 5 ft. causando dano igual ao mod. de conjuração.'
    },
    {
        id: 'sp_mind_sliver', name: 'Estilhaço Mental', level: 0, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'INT',
        effect: '1d6 Psíquico', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Alvo faz TR de INT ou sofre 1d6 psíquico e subtrai 1d4 do próximo teste de resistência antes do fim do seu próximo turno.'
    },
    {
        id: 'sp_friends', name: 'Amizade', level: 0, school: 'Encantamento',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Vantagem CAR', notes: 'D: 1m • S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Vantagem em testes de Carisma contra 1 criatura não hostil; ao terminar, ela percebe que foi manipulada e fica hostil.'
    },
    {
        id: 'sp_true_strike', name: 'Ataque Certeiro', level: 0, school: 'Adivinhação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Vantagem Atq', notes: 'D: 1 rd • S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aponta para 1 alvo à vista; no seu próximo turno, você tem vantagem na primeira jogada de ataque contra ele.'
    },
    {
        id: 'sp_control_flames', name: 'Controlar Chamas', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Fogo', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Controla fogo não mágico em cubo de 5 ft.: expande, apaga, dobra/reduz luz ou molda formas simples por 1 hora.'
    },
    {
        id: 'sp_create_bonfire', name: 'Criar Fogueira', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d8 Fogo', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cria fogueira em cubo de 5 ft.; criaturas no espaço ao surgir, entrar ou terminar o turno fazem TR de DES ou sofrem 1d8 fogo.'
    },
    {
        id: 'sp_gust', name: 'Lufada', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Empurrão 5 ft.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Empurra 1 criatura Média ou menor 5 ft. (TR FOR), move objeto de até 5 lb. por 10 ft. ou cria efeito sensorial de vento.'
    },
    {
        id: 'sp_infestation', name: 'Infestação', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Veneno', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Nuvem de parasitas envolve 1 alvo; falha no TR de CON causa 1d6 veneno e move o alvo 5 ft. em direção aleatória (1d4).'
    },
    {
        id: 'sp_magic_stone', name: 'Pedra Mágica', level: 0, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '1d6 Conc. Mág.', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Encanta até 3 pedras; arremesso (60 ft.) ou funda usa seu ataque mágico e causa 1d6 + mod. de conjuração de concussão.'
    },
    {
        id: 'sp_mold_earth', name: 'Moldar Terra', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Terra', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Escava e move terra solta em cubo de 5 ft., cria formas/cores na pedra ou torna o terreno difícil/normal por 1 hora.'
    },
    {
        id: 'sp_primal_savagery', name: 'Selvageria Primordial', level: 0, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '1d10 Ácido', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Dentes ou unhas ficam afiados; ataque mágico corpo a corpo a até 5 ft. causa 1d10 de dano de ácido.'
    },
    {
        id: 'sp_shape_water', name: 'Moldar Água', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Água', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Move ou muda o fluxo de água em cubo de 5 ft., congela água (sem criaturas dentro) ou muda cor/forma por 1 hora.'
    },
    {
        id: 'sp_thunderclap', name: 'Estalo Trovejante', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Trovão', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Onda sonora audível a 100 ft.; todas as outras criaturas a até 5 ft. fazem TR de CON ou sofrem 1d6 de dano de trovão.'
    },
    {
        id: 'sp_word_of_radiance', name: 'Palavra de Radiância', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Radiante', notes: 'Instantânea • V/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Criaturas à escolha a até 5 ft. que você possa ver fazem TR de CON ou sofrem 1d6 de dano radiante.'
    },
    {
        id: 'sp_lightning_lure', name: 'Atração Elétrica', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: '1d8 Elétrico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Chicote elétrico puxa 1 criatura a até 15 ft. (TR de FOR): em falha, puxa até 10 ft. e causa 1d8 elétrico se terminar a 5 ft.'
    },
    {
        id: 'sp_sword_burst', name: 'Explosão de Espadas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Força', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Cria círculo momentâneo de lâminas espectrais; todas as outras criaturas a até 5 ft. fazem TR de DES ou sofrem 1d6 de força.'
    },

    // ==========================================
    // 1º CÍRCULO — PHB / XGE / TCE
    // ==========================================

    {
        id: 'sp_alarm', name: 'Alarme', level: 1, school: 'Abjuração',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Alerta', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Protege cubo de 20 ft.; alerta mental (1 milha) ou sonoro (60 ft.) quando criatura não autorizada entra.'
    },
    {
        id: 'sp_armor_of_agathys', name: 'Armadura de Agathys', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '5 PV Temp.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ganha 5 PV temporários (+5/círculo). Enquanto durarem, quem acertar você corpo a corpo sofre 5 de dano de frio (+5/círculo).'
    },
    {
        id: 'sp_bane', name: 'Perdição', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CAR',
        effect: '-1d4 Debuff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Até 3 criaturas fazem TR de CAR; em falha, subtraem 1d4 de jogadas de ataque e testes de resistência.'
    },
    {
        id: 'sp_bless', name: 'Bênção', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Até três criaturas à escolha somam 1d4 em jogadas de ataque e testes de resistência.'
    },
    {
        id: 'sp_burning_hands', name: 'Mãos Flamejantes', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cone de chamas de 15 ft.; criaturas fazem TR de DES (3d6 fogo, metade em sucesso; +1d6 por círculo superior).'
    },
    {
        id: 'sp_charm_person', name: 'Enfeitiçar Pessoa', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Humanoide faz TR de SAB (vantagem se estiver em combate com você) ou fica enfeitiçado por 1 hora.'
    },
    {
        id: 'sp_chromatic_orb', name: 'Orbe Cromática', level: 1, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'attack', saveStat: '',
        effect: '3d8 Elemental', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico à distância; escolhe ácido, frio, fogo, elétrico, veneno ou trovão (3d8, +1d8/círculo; requer diamante de 50 po).'
    },
    {
        id: 'sp_command', name: 'Comando', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Controle', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Você pronuncia uma ordem de uma palavra para uma criatura à vista; se falhar no TR de SAB, ela obedece no próximo turno.'
    },
    {
        id: 'sp_cure_wounds', name: 'Curar Ferimentos', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d8 Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cura 1d8 + seu modificador de atributo de conjuração (+1d8 por círculo acima do 1º).'
    },
    {
        id: 'sp_detect_magic', name: 'Detectar Magia', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção', notes: 'D: 10m • V/S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Sente a presença de magia a até 30 pés e pode usar uma ação para ver auras e identificar escolas.'
    },
    {
        id: 'sp_disguise_self', name: 'Disfarçar-se', level: 1, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Disfarce', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Altera sua aparência física e roupas por 1 hora (Investigação contra sua CD percebe a ilusão).'
    },
    {
        id: 'sp_dissonant_whispers', name: 'Sussurros Dissonantes', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '3d6 Psíquico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Alvo faz TR de SAB; falha causa 3d6 psíquico e força o alvo a usar a reação para fugir de você.'
    },
    {
        id: 'sp_ensnaring_strike', name: 'Golpe Constritor', level: 1, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'FOR',
        effect: '1d6 Perf.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'No próximo acerto de arma, vinhas prendem o alvo (TR de FOR ou fica impedido sofrendo 1d6 perfurante por turno).'
    },
    {
        id: 'sp_entangle', name: 'Constrição', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Impedido', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Vinhas brotam em quadrado de 20 ft. (terreno difícil); criaturas na área fazem TR de FOR ou ficam impedidas.'
    },
    {
        id: 'sp_faerie_fire', name: 'Fogo das Fadas', level: 1, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Vantagem', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cubo de 20 ft.; criaturas que falharem no TR de DES brilham, não ficam invisíveis e ataques contra elas têm vantagem.'
    },
    {
        id: 'sp_feather_fall', name: 'Queda Suave', level: 1, school: 'Transmutação',
        castingTime: '1R', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Evita Queda', notes: 'D: 1m • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Reação quando até 5 criaturas caem: reduz velocidade de queda para 60 ft./rodada e evita dano ao aterrissar.'
    },
    {
        id: 'sp_find_familiar', name: 'Convocar Familiar', level: 1, school: 'Conjuração',
        castingTime: '1h', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Familiar', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Invoca espírito na forma de animal (coruja, gato, falcão, etc.) que obedece e pode entregar magias de toque (10 po de incenso).'
    },
    {
        id: 'sp_goodberry', name: 'Bom Fruto', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '10× 1 PV', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria até 10 frutos mágicos (duram 24h); comer 1 fruto (ação) cura 1 PV e sustenta uma criatura por 1 dia.'
    },
    {
        id: 'sp_guiding_bolt', name: 'Raio Guiador', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '4d6 Radiante', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico à distância; causa 4d6 radiante e o próximo ataque contra o alvo até o fim do seu próximo turno tem vantagem.'
    },
    {
        id: 'sp_healing_word', name: 'Palavra Curativa', level: 1, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Cura', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cura à distância 1d4 + modificador de conjuração (+1d4 por círculo acima do 1º).'
    },
    {
        id: 'sp_hellish_rebuke', name: 'Repreensão Infernal', level: 1, school: 'Evocação',
        castingTime: '1R', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d10 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Reação ao sofrer dano de criatura a até 60 ft.: ela faz TR de DES sofrendo 2d10 fogo (metade em sucesso; +1d10/círculo).'
    },
    {
        id: 'sp_hex', name: 'Bruxaria', level: 1, school: 'Encantamento',
        castingTime: '1BA', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Necrótico', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Amaldiçoa 1 alvo: seus ataques causam +1d6 necrótico e o alvo tem desvantagem em testes de 1 atributo à escolha.'
    },
    {
        id: 'sp_hunters_mark', name: 'Marca do Caçador', level: 1, school: 'Adivinhação',
        castingTime: '1BA', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Extra', notes: 'D: 1h • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Marca 1 alvo: seus ataques com arma causam +1d6 extra e você tem vantagem em Percepção/Sobrevivência para encontrá-lo.'
    },
    {
        id: 'sp_identify', name: 'Identificação', level: 1, school: 'Adivinhação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Identificar', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Revela propriedades mágicas, cargas e sintonia de 1 objeto ou magias ativas em 1 criatura (requer pérola de 100 po).'
    },
    {
        id: 'sp_mage_armor', name: 'Armadura Arcana', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'CA 13 + DES', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criatura voluntária sem armadura passa a ter CA base igual a 13 + modificador de Destreza por 8 horas.'
    },
    {
        id: 'sp_magic_missile', name: 'Mísseis Mágicos', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: '3d4+3 Força', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria 3 dardos brilhantes que acertam automaticamente, causando 1d4+1 de força cada (+1 dardo por círculo superior).'
    },
    {
        id: 'sp_shield', name: 'Escudo Arcano', level: 1, school: 'Abjuração',
        castingTime: '1R', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+5 CA', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Reação ao ser atingido: recebe +5 na CA até o início do seu próximo turno e bloqueia Mísseis Mágicos.'
    },
    {
        id: 'sp_shield_of_faith', name: 'Escudo da Fé', level: 1, school: 'Abjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '+2 CA', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Um campo cintilante envolve uma criatura à escolha, concedendo +2 de bônus na CA.'
    },
    {
        id: 'sp_sleep', name: 'Sono', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '5d8 PV Sono', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Rola 5d8 (+2d8/círculo); criaturas em raio de 20 ft. (começando pela de menos PV) caem inconscientes sem TR.'
    },
    {
        id: 'sp_speak_with_animals', name: 'Falar com Animais', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 10m • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Você adquire a habilidade de compreender e se comunicar verbalmente com bestas pela duração.'
    },
    {
        id: 'sp_thunderwave', name: 'Onda Trovejante', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '2d8 Trovão', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cubo de 15 ft.; criaturas fazem TR de CON sofrendo 2d8 trovão e sendo empurradas 10 ft. (metade e sem empurrão em sucesso).'
    },
    {
        id: 'sp_absorb_elements', name: 'Absorver Elementos', level: 1, school: 'Abjuração',
        castingTime: '1R', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d6 Elemental', notes: 'D: 1 rd • S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Reação ao sofrer dano de ácido, frio, fogo, elétrico ou trovão: ganha resistência até o próximo turno e +1d6 no próximo ataque corpo a corpo.'
    },
    {
        id: 'sp_ice_knife', name: 'Faca de Gelo', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'DES',
        effect: '1d10 Perf. + 2d6 Frio', notes: 'Instantânea • S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Ataque mágico à distância (1d10 perfurante). Acertando ou errando, explode em 5 ft.: TR DES ou 2d6 frio (+1d6/círculo).'
    },
    {
        id: 'sp_tashas_caustic_brew', name: 'Fermentação Cáustica de Tasha', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '2d4 Ácido/rd', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Linha de 30×5 ft.; falha no TR de DES cobre o alvo em ácido causando 2d4 ácido no início de cada turno até gastar 1 ação limpando.'
    },
    {
        id: 'sp_animal_friendship', name: 'Amizade Animal', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Besta com INT ≤ 3 faz TR de SAB ou fica enfeitiçada por 24 horas (+1 besta por círculo acima do 1º).'
    },
    {
        id: 'sp_arms_of_hadar', name: 'Braços de Hadar', level: 1, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: '2d6 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Tentáculos irrompem a 10 ft.: TR de FOR ou 2d6 necrótico e sem reações até o próximo turno (metade em sucesso; +1d6/círculo).'
    },
    {
        id: 'sp_color_spray', name: 'Leque Cromático', level: 1, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'none', saveStat: '',
        effect: '6d10 PV Cego', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cone de 15 ft.: rola 6d10 (+2d10/círculo); criaturas com menos PV ficam cegas até o fim do seu próximo turno.'
    },
    {
        id: 'sp_compelled_duel', name: 'Duelo Compelido', level: 1, school: 'Encantamento',
        castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Duelo', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo faz TR de SAB: em falha, tem desvantagem em ataques contra outros e precisa passar em TR de SAB para se afastar além de 30 ft.'
    },
    {
        id: 'sp_comprehend_languages', name: 'Compreender Idiomas', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Idiomas', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Entende o significado literal de qualquer idioma falado que ouvir ou texto escrito que tocar (1 min por página).'
    },
    {
        id: 'sp_create_or_destroy_water', name: 'Criar ou Destruir Água', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '10 Galões', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria até 10 galões de água limpa (ou chuva em cubo de 30 ft.) ou destrói 10 galões de água / dissipa névoa em cubo de 30 ft.'
    },
    {
        id: 'sp_detect_evil_and_good', name: 'Detectar o Bem e o Mal', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção 30 ft.', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sente aberrações, celestiais, elementais, feéricos, corruptores, mortos-vivos e locais consagrados/profanados a até 30 ft.'
    },
    {
        id: 'sp_detect_poison_and_disease', name: 'Detectar Veneno e Doença', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção 30 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Sente a presença e localização de venenos, criaturas venenosas e doenças a até 30 ft., identificando o tipo de cada um.'
    },
    {
        id: 'sp_divine_favor', name: 'Favor Divino', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d4 Radiante', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Seus ataques com arma causam +1d4 de dano radiante extra enquanto a magia durar.'
    },
    {
        id: 'sp_expeditious_retreat', name: 'Recuo Acelerado', level: 1, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Disparada (BA)', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Permite usar a ação de Disparada (Dash) como ação bônus ao conjurar e em cada um dos seus turnos.'
    },
    {
        id: 'sp_false_life', name: 'Vitalidade Falsa', level: 1, school: 'Necromancia',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d4+4 PV Temp.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ganha 1d4+4 pontos de vida temporários por 1 hora (+5 PV temporários por círculo acima do 1º).'
    },
    {
        id: 'sp_fog_cloud', name: 'Névoa Obscurecente', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 20 ft.', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria esfera de névoa densa (escuridão pesada) de 20 ft. de raio (+20 ft. por círculo acima do 1º).'
    },
    {
        id: 'sp_grease', name: 'Área Escorregadia', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Caído', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Quadrado de 10 ft. vira terreno difícil; criaturas na área ao surgir, entrar ou terminar o turno fazem TR de DES ou caem no chão.'
    },
    {
        id: 'sp_hail_of_thorns', name: 'Saraivada de Espinhos', level: 1, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '1d10 Perf.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'No próximo acerto com arma à distância, espinhos explodem a 5 ft. do alvo: TR de DES ou 1d10 perfurante (metade em sucesso; +1d10/círculo, máx. 6d10).'
    },
    {
        id: 'sp_heroism', name: 'Heroísmo', level: 1, school: 'Encantamento',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Medo / PV Temp.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Alvo fica imune a amedrontado e ganha PV temporários iguais ao seu mod. de conjuração no início de cada turno (+1 alvo/círculo).'
    },
    {
        id: 'sp_illusory_script', name: 'Escrita Ilusória', level: 1, school: 'Ilusão',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Texto Oculto', notes: 'D: 10 dias • S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Escreve mensagem que só você e criaturas designadas conseguem ler; outros veem escrita desconhecida ou texto falso (tinta de 10 po).'
    },
    {
        id: 'sp_inflict_wounds', name: 'Infligir Ferimentos', level: 1, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '3d10 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico corpo a corpo; causa 3d10 de dano necrótico (+1d10 por círculo acima do 1º).'
    },
    {
        id: 'sp_jump', name: 'Salto', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Salto ×3', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Triplica a distância de salto da criatura tocada até o fim da magia.'
    },
    {
        id: 'sp_longstrider', name: 'Passos Longos', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+10 ft. Desloc.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Aumenta o deslocamento da criatura tocada em 10 ft. por 1 hora (+1 criatura por círculo acima do 1º).'
    },
    {
        id: 'sp_protection_from_evil_and_good', name: 'Proteção contra o Bem e o Mal', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Proteção', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aberrações, celestiais, elementais, feéricos, corruptores e mortos-vivos têm desvantagem contra o alvo, que não pode ser enfeitiçado, amedrontado ou possuído por eles.'
    },
    {
        id: 'sp_purify_food_and_drink', name: 'Purificar Alimentos', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Purificação', notes: 'Instantânea • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Toda comida e bebida não mágica em esfera de 5 ft. de raio fica purificada e livre de venenos e doenças.'
    },
    {
        id: 'sp_ray_of_sickness', name: 'Raio Adoecente', level: 1, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'CON',
        effect: '2d8 Veneno', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico à distância: causa 2d8 veneno (+1d8/círculo) e exige TR de CON ou o alvo fica envenenado até o fim do seu próximo turno.'
    },
    {
        id: 'sp_sanctuary', name: 'Santuário', level: 1, school: 'Abjuração',
        castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Proteção', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Quem tentar atacar ou mirar magia nociva no alvo faz TR de SAB ou precisa escolher outro alvo (encerra se o alvo atacar ou conjurar magia ofensiva).'
    },
    {
        id: 'sp_searing_smite', name: 'Destruição Lancinante', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'CON',
        effect: '+1d6 Fogo', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'No próximo acerto corpo a corpo, causa +1d6 fogo (+1d6/círculo) e incendeia o alvo (1d6 fogo no início de cada turno até passar em TR de CON).'
    },
    {
        id: 'sp_silent_image', name: 'Imagem Silenciosa', level: 1, school: 'Ilusão',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão 15 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria imagem visual puramente silenciosa em cubo de até 15 ft.; pode movê-la com sua ação (Investigação contra sua CD revela).'
    },
    {
        id: 'sp_tashas_hideous_laughter', name: 'Riso Histérico de Tasha', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Caído / Incap.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo (INT ≥ 5) faz TR de SAB ou cai no chão incapacitado de rir; repete o TR no fim de cada turno e ao sofrer dano (com vantagem).'
    },
    {
        id: 'sp_tensers_floating_disk', name: 'Disco Flutuante de Tenser', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Carga 500 lb.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Cria disco horizontal flutuante de 3 ft. que carrega até 500 lb. e segue você a 20 ft. de distância.'
    },
    {
        id: 'sp_thunderous_smite', name: 'Destruição Trovejante', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'FOR',
        effect: '+2d6 Trovão', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'No próximo acerto corpo a corpo, causa +2d6 trovão (audível a 300 ft.) e alvo faz TR de FOR ou é empurrado 10 ft. e cai no chão.'
    },
    {
        id: 'sp_unseen_servant', name: 'Servo Invisível', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Servo', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Cria força invisível sem mente (FOR 2, CA 10, 1 PV) que executa tarefas simples como buscar itens, limpar e abrir portas.'
    },
    {
        id: 'sp_witch_bolt', name: 'Raio de Bruxa', level: 1, school: 'Evocação',
        castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '',
        effect: '1d12 Elétrico', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico à distância: 1d12 elétrico (+1d12 inicial/círculo). Nos turnos seguintes, pode usar sua ação para causar 1d12 elétrico automático.'
    },
    {
        id: 'sp_wrathful_smite', name: 'Destruição Colérica', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: '+1d6 Psíquico', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'No próximo acerto corpo a corpo, causa +1d6 psíquico e o alvo faz TR de SAB ou fica amedrontado de você até o fim da magia.'
    },
    {
        id: 'sp_beast_bond', name: 'Vínculo com Besta', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Telepatia / Vant.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cria elo telepático com 1 besta amigável (INT ≤ 3); ela tem vantagem em ataques contra criaturas a até 5 ft. de você.'
    },
    {
        id: 'sp_catapult', name: 'Catapulta', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Concussão', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Arremessa objeto não carregado (1 a 5 lb.) em linha de 90 ft.; primeira criatura no caminho faz TR de DES ou sofre 3d8 concussão (+1d8/círculo).'
    },
    {
        id: 'sp_cause_fear', name: 'Causar Medo', level: 1, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Amedrontado', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Alvo à vista (exceto constructo/morto-vivo) faz TR de SAB ou fica amedrontado por 1 minuto (+1 criatura por círculo acima do 1º).'
    },
    {
        id: 'sp_ceremony', name: 'Cerimônia', level: 1, school: 'Abjuração',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Ritual Sagrado', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'XGE',
        desc: 'Realiza rito religioso: Expiação, Abençoar Água, Maioridade, Dedicação, Rito Fúnebre ou Casamento (consome pó de prata de 25 po).'
    },
    {
        id: 'sp_chaos_bolt', name: 'Raio do Caos', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '2d8+1d6 Caótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Ataque mágico à distância: 2d8+1d6 (+1d6/círculo) de tipo escolhido por um dos d8. Se os dois d8 derem o mesmo número, salta para outro alvo a 30 ft.'
    },
    {
        id: 'sp_earth_tremor', name: 'Tremor de Terra', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Concussão', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Criaturas a até 10 ft. fazem TR de DES ou sofrem 1d6 concussão (+1d6/círculo) e caem no chão; solo de terra/pedra vira terreno difícil.'
    },
    {
        id: 'sp_snare', name: 'Laço', level: 1, school: 'Abjuração',
        castingTime: '1m', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: 'Impedido', notes: 'D: 8h • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cria armadilha mágica quase invisível de 5 ft. de raio (consome 25 ft. de corda); criatura que pisar faz TR de DES ou fica içada e impedida.'
    },
    {
        id: 'sp_zephyr_strike', name: 'Golpe do Zéfiro', level: 1, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d8 Força / +30 ft.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Seu movimento não provoca ataques de oportunidade. 1x durante a magia, ganhe vantagem em 1 ataque com arma (+1d8 força se acertar) e +30 ft. de deslocamento.'
    },
// ==========================================
    // 2º CÍRCULO — PHB / XGE / TCE
    // ==========================================
    {
        id: 'sp_aid', name: 'Ajuda', level: 2, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '+5 PV Máx.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Até 3 criaturas ganham +5 em PV máximos e atuais por 8 horas (+5 por círculo acima do 2º).'
    },
    {
        id: 'sp_blur', name: 'Nublar', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Desv. Ataques', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Seu corpo fica borrado; qualquer criatura tem desvantagem nas jogadas de ataque contra você (exceto visão verdadeira/às cegas).'
    },
    {
        id: 'sp_darkness', name: 'Escuridão', level: 2, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 15 ft.', notes: 'D: 10m • V/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria escuridão mágica em esfera de 15 ft. de raio; visão no escuro comum não atravessa e luzes não mágicas não iluminam.'
    },
    {
        id: 'sp_enhance_ability', name: 'Aprimorar Habilidade', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Vantagem Atr.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Concede vantagem em testes de 1 atributo à escolha (e efeito extra como 2d6 PV temp. em CON ou dobro de carga em FOR).'
    },
    {
        id: 'sp_flaming_sphere', name: 'Esfera Flamejante', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Fogo', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Esfera de fogo de 5 ft. movida até 30 ft. como ação bônus; criaturas adjacentes fazem TR de DES (2d6 fogo, metade em sucesso).'
    },
    {
        id: 'sp_heat_metal', name: 'Esquentar Metal', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '2d8 Fogo', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Aquece objeto de metal: causa 2d8 fogo (ação bônus nos turnos seguintes) e exige TR de CON para não largar ou sofrer desvantagem.'
    },
    {
        id: 'sp_hold_person', name: 'Imobilizar Pessoa', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Paralisado', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Humanoide à vista faz TR de SAB ou fica paralisado (repete TR no fim de cada turno; +1 alvo por círculo superior).'
    },
    {
        id: 'sp_invisibility', name: 'Invisibilidade', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Invisível', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Criatura tocada fica invisível até atacar ou conjurar uma magia (+1 criatura por círculo acima do 2º).'
    },
    {
        id: 'sp_lesser_restoration', name: 'Restauração Menor', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Cura Condição', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Encerra uma doença ou uma condição afligindo o alvo (cego, surdo, paralisado ou envenenado).'
    },
    {
        id: 'sp_mirror_image', name: 'Reflexos', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '3 Duplicatas', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria 3 duplicatas ilusórias no seu espaço que absorvem ataques direcionados a você (CA das duplicatas = 10 + mod. DES).'
    },
    {
        id: 'sp_misty_step', name: 'Passo Nebuloso', level: 2, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Teleporte 30 ft.', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Teleporta-se até 30 pés para um espaço desocupado que você possa ver.'
    },
    {
        id: 'sp_moonbeam', name: 'Raio Lunar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON',
        effect: '2d10 Radiante', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cilindro de luz prateada (5 ft. de raio); criaturas que entram ou iniciam o turno fazem TR de CON ou sofrem 2d10 radiante.'
    },
    {
        id: 'sp_pass_without_trace', name: 'Passos sem Pegadas', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+10 Furtiv.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Você e aliados a até 30 ft. ganham +10 em testes de Furtividade e não deixam rastros não mágicos.'
    },
    {
        id: 'sp_scorching_ray', name: 'Raio Ardente', level: 2, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '2d6 Fogo (×3)', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Dispara 3 raios de fogo (+1 raio/círculo); cada raio exige 1 ataque mágico à distância e causa 2d6 de dano de fogo.'
    },
    {
        id: 'sp_shatter', name: 'Despedaçar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '3d8 Trovão', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Esfera de 10 ft. de raio; TR de CON ou sofre 3d8 trovão (metade em sucesso; criaturas de pedra/metal têm desvantagem).'
    },
    {
        id: 'sp_silence', name: 'Silêncio', level: 2, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 20 ft.', notes: 'D: 10m • V/S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Nenhum som atravessa esfera de 20 ft. de raio; criaturas dentro ficam surdas, imunes a trovão e não conjuram magias verbais.'
    },
    {
        id: 'sp_spiritual_weapon', name: 'Arma Espiritual', level: 2, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Força', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria uma arma espectral flutuante; ataque mágico corpo a corpo causa 1d8 + mod. de conjuração de dano de força.'
    },
    {
        id: 'sp_suggestion', name: 'Sugestão', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Controle', notes: 'D: 8h • V/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sugere curso de ação razoável a 1 criatura que o entenda; falha no TR de SAB a faz cumprir a sugestão por até 8 horas.'
    },
    {
        id: 'sp_web', name: 'Teia', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Impedido', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cubo de 20 ft. de teias (terreno difícil); TR de DES ou fica impedido. Teias inflamáveis causam 2d4 fogo ao queimar.'
    },
    {
        id: 'sp_dragons_breath', name: 'Sopro do Dragão', level: 2, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Elemental', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Criatura tocada pode usar ação para soprar cone de 15 ft. (ácido, frio, fogo, elétrico ou veneno): TR DES ou 3d6 (+1d6/círculo).'
    },
    {
        id: 'sp_healing_spirit', name: 'Espírito Curativo', level: 2, school: 'Conjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Cura', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Invoca espírito em cubo de 5 ft.; aliado que entra ou inicia turno ali pode curar 1d6 PV (máx. usos = 1 + mod. conjuração).'
    },
    {
        id: 'sp_shadow_blade', name: 'Lâmina Sombria', level: 2, school: 'Ilusão',
        castingTime: '1BA', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '2d8 Psíquico', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Cria espada simples de sombras (acuidade, leve, arremesso 20/60 ft.) causando 2d8 psíquico; vantagem em penumbra/escuridão.'
    },
    {
        id: 'sp_summon_beast', name: 'Invocar Besta', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Invoca espírito bestial (Ar, Terra ou Água) que age logo após seu turno e escala com o círculo gasto (requer foco de 200 po).'
    },
    {
        id: 'sp_tashas_mind_whip', name: 'Chicote Mental de Tasha', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'INT',
        effect: '3d6 Psíquico', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: true, source: 'TCE',
        desc: 'Alvo faz TR de INT: falha sofre 3d6 psíquico, perde reações e no próximo turno só pode escolher 1 entre mover, ação ou ação bônus.'
    },{
        id: 'sp_alter_self', name: 'Alterar-se', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Transformação', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Adapta seu corpo: Adaptação Aquática (respirar/nadar), Mudar Aparência ou Armas Naturais (1d6+1 mágico).'
    },
    {
        id: 'sp_animal_messenger', name: 'Mensageiro Animal', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Mensagem', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: true, upcast: true, source: 'PHB',
        desc: 'Besta Miúda leva uma mensagem de até 25 palavras para um local conhecido e a repete com sua voz (+48h por círculo).'
    },
    {
        id: 'sp_arcane_lock', name: 'Tranca Arcana', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Tranca (+10 CD)', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Tranca porta, janela ou baú magicamente (+10 na CD para arrombar/quebrar; consome pó de ouro de 25 po).'
    },
    {
        id: 'sp_augury', name: 'Augúrio', level: 2, school: 'Adivinhação',
        castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Presságio', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Recebe presságio (Bem-estar, Desgraça, Ambos ou Nada) sobre uma ação que planeja realizar nos próximos 30 min (foco de 25 po).'
    },
    {
        id: 'sp_barkskin', name: 'Pele de Árvore', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'CA mín. 16', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'A pele do alvo endurece como casca de árvore; sua CA não pode ser menor que 16, independente da armadura.'
    },
    {
        id: 'sp_beast_sense', name: 'Sentido Bestial', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Sentidos', notes: 'D: 1h • S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Você percebe o mundo através dos sentidos de uma besta voluntária tocada (enquanto isso, fica cego e surdo ao próprio redor).'
    },
    {
        id: 'sp_blindness_deafness', name: 'Cegueira/Surdez', level: 2, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Cego ou Surdo', notes: 'D: 1m • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Alvo faz TR de CON ou fica cego ou surdo por 1 minuto (repete TR no fim de cada turno; +1 alvo por círculo).'
    },
    {
        id: 'sp_branding_smite', name: 'Destruição Marcante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+2d6 Radiante', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'No próximo acerto com arma, causa +2d6 radiante (+1d6/círculo), revela o alvo se estiver invisível e o impede de ficar invisível.'
    },
    {
        id: 'sp_calm_emotions', name: 'Acalmar Emoções', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Esfera 20 ft.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Humanoides na esfera fazem TR de CAR: suprime efeitos de enfeitiçado/amedrontado ou torna criaturas hostis indiferentes.'
    },
    {
        id: 'sp_cloud_of_daggers', name: 'Nuvem de Adagas', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '4d4 Corte', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cubo de 5 ft. cheio de adagas giratórias; qualquer criatura que entrar ou iniciar o turno ali sofre 4d4 cortante sem TR (+2d4/círculo).'
    },
    {
        id: 'sp_continual_flame', name: 'Chama Contínua', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Luz Permanente', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria chama brilhante como tocha que não gera calor nem consome oxigênio (consome pó de rubi de 50 po).'
    },
    {
        id: 'sp_cordon_of_arrows', name: 'Cordão de Flechas', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '5 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Perf. (×4)', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Planta 4 flechas/virotes no solo; quando inimigo entra a 30 ft., uma munição dispara (TR DES ou 1d6 perfurante; +2 munições/círculo).'
    },
    {
        id: 'sp_crown_of_madness', name: 'Coroa da Loucura', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Humanoide faz TR de SAB ou fica enfeitiçado e deve usar sua ação para atacar corpo a corpo uma criatura que você escolher (usa sua ação para manter).'
    },
    {
        id: 'sp_darkvision', name: 'Visão no Escuro', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Visão 60 ft.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Concede Visão no Escuro de 60 ft. para uma criatura voluntária tocada por 8 horas.'
    },
    {
        id: 'sp_detect_thoughts', name: 'Detectar Pensamentos', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: 'Ler Mentes', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Lê pensamentos superficiais de criaturas a até 30 ft. (INT > 3); pode sondar mais fundo (TR de SAB ou alvo percebe).'
    },
    {
        id: 'sp_enlarge_reduce', name: 'Aumentar/Reduzir', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '±1d4 Dano / Tam.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aumenta tamanho (vant. FOR, +1d4 dano com armas) ou reduz tamanho (desv. FOR, -1d4 dano). Alvo involuntário faz TR de CON.'
    },
    {
        id: 'sp_enthrall', name: 'Cativar', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Distração', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criaturas à escolha que o ouçam fazem TR de SAB ou têm desvantagem em Percepção para notar qualquer criatura além de você.'
    },
    {
        id: 'sp_find_steed', name: 'Convocar Montaria', level: 2, school: 'Conjuração',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Invoca espírito leal (cavalo de guerra, pônei, camelo, alce ou mastim) com elo telepático; magias pessoais também afetam a montaria.'
    },
    {
        id: 'sp_find_traps', name: 'Encontrar Armadilhas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Detecção', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sente a presença e natureza geral de qualquer armadilha em linha de visão a até 120 ft. (não revela a localização exata).'
    },
    {
        id: 'sp_flame_blade', name: 'Lâmina Flamejante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '3d6 Fogo', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Invoca lâmina de fogo na mão livre (luz 10/20 ft.); ação faz ataque mágico corpo a corpo causando 3d6 fogo (+1d6 a cada 2 círculos).'
    },
    {
        id: 'sp_gentle_repose', name: 'Repouso Tranquilo', level: 2, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Preservar Corpo', notes: 'D: 10 dias • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Protege um cadáver contra decomposição e de virar morto-vivo; pausa a contagem de tempo para magias como Revivificar.'
    },
    {
        id: 'sp_gust_of_wind', name: 'Lufada de Vento', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: 'Empurrão 15 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Linha de 60×10 ft. de vento forte; criaturas na linha fazem TR de FOR ou são empurradas 15 ft. (mover contra o vento custa o dobro).'
    },
    {
        id: 'sp_knock', name: 'Arrombar', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Destranca', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Destranca 1 objeto fechado (ou suprime Tranca Arcana por 10 min), produzindo um estrondo audível a até 300 ft.'
    },
    {
        id: 'sp_levitate', name: 'Levitação', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Levitar 20 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ergue 1 criatura ou objeto (até 500 lb.) até 20 ft. no ar (TR de CON se involuntário); pode subir/descer até 20 ft. por turno.'
    },
    {
        id: 'sp_locate_animals_or_plants', name: 'Localizar Animais ou Plantas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 5 mi', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Informa a direção e distância da besta ou planta mais próxima de uma espécie específica a até 5 milhas.'
    },
    {
        id: 'sp_arcane_lock', name: 'Tranca Arcana', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Tranca (+10 CD)', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Tranca porta, janela ou baú magicamente (+10 na CD para arrombar/quebrar; consome pó de ouro de 25 po).'
    },
    {
        id: 'sp_augury', name: 'Augúrio', level: 2, school: 'Adivinhação',
        castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Presságio', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Recebe presságio (Bem-estar, Desgraça, Ambos ou Nada) sobre uma ação que planeja realizar nos próximos 30 min (foco de 25 po).'
    },
    {
        id: 'sp_barkskin', name: 'Pele de Árvore', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'CA mín. 16', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'A pele do alvo endurece como casca de árvore; sua CA não pode ser menor que 16, independente da armadura.'
    },
    {
        id: 'sp_beast_sense', name: 'Sentido Bestial', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Sentidos', notes: 'D: 1h • S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Você percebe o mundo através dos sentidos de uma besta voluntária tocada (enquanto isso, fica cego e surdo ao próprio redor).'
    },
    {
        id: 'sp_blindness_deafness', name: 'Cegueira/Surdez', level: 2, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Cego ou Surdo', notes: 'D: 1m • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Alvo faz TR de CON ou fica cego ou surdo por 1 minuto (repete TR no fim de cada turno; +1 alvo por círculo).'
    },
    {
        id: 'sp_branding_smite', name: 'Destruição Marcante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+2d6 Radiante', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'No próximo acerto com arma, causa +2d6 radiante (+1d6/círculo), revela o alvo se estiver invisível e o impede de ficar invisível.'
    },
    {
        id: 'sp_calm_emotions', name: 'Acalmar Emoções', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Esfera 20 ft.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Humanoides na esfera fazem TR de CAR: suprime efeitos de enfeitiçado/amedrontado ou torna criaturas hostis indiferentes.'
    },
    {
        id: 'sp_cloud_of_daggers', name: 'Nuvem de Adagas', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '4d4 Corte', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cubo de 5 ft. cheio de adagas giratórias; qualquer criatura que entrar ou iniciar o turno ali sofre 4d4 cortante sem TR (+2d4/círculo).'
    },
    {
        id: 'sp_continual_flame', name: 'Chama Contínua', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Luz Permanente', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria chama brilhante como tocha que não gera calor nem consome oxigênio (consome pó de rubi de 50 po).'
    },
    {
        id: 'sp_cordon_of_arrows', name: 'Cordão de Flechas', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '5 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Perf. (×4)', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Planta 4 flechas/virotes no solo; quando inimigo entra a 30 ft., uma munição dispara (TR DES ou 1d6 perfurante; +2 munições/círculo).'
    },
    {
        id: 'sp_crown_of_madness', name: 'Coroa da Loucura', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Humanoide faz TR de SAB ou fica enfeitiçado e deve usar sua ação para atacar corpo a corpo uma criatura que você escolher (usa sua ação para manter).'
    },
    {
        id: 'sp_darkvision', name: 'Visão no Escuro', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Visão 60 ft.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Concede Visão no Escuro de 60 ft. para uma criatura voluntária tocada por 8 horas.'
    },
    {
        id: 'sp_detect_thoughts', name: 'Detectar Pensamentos', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: 'Ler Mentes', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Lê pensamentos superficiais de criaturas a até 30 ft. (INT > 3); pode sondar mais fundo (TR de SAB ou alvo percebe).'
    },
    {
        id: 'sp_enlarge_reduce', name: 'Aumentar/Reduzir', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '±1d4 Dano / Tam.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aumenta tamanho (vant. FOR, +1d4 dano com armas) ou reduz tamanho (desv. FOR, -1d4 dano). Alvo involuntário faz TR de CON.'
    },
    {
        id: 'sp_enthrall', name: 'Cativar', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Distração', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criaturas à escolha que o ouçam fazem TR de SAB ou têm desvantagem em Percepção para notar qualquer criatura além de você.'
    },
    {
        id: 'sp_find_steed', name: 'Convocar Montaria', level: 2, school: 'Conjuração',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Invoca espírito leal (cavalo de guerra, pônei, camelo, alce ou mastim) com elo telepático; magias pessoais também afetam a montaria.'
    },
    {
        id: 'sp_find_traps', name: 'Encontrar Armadilhas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Detecção', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sente a presença e natureza geral de qualquer armadilha em linha de visão a até 120 ft. (não revela a localização exata).'
    },
    {
        id: 'sp_flame_blade', name: 'Lâmina Flamejante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '3d6 Fogo', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Invoca lâmina de fogo na mão livre (luz 10/20 ft.); ação faz ataque mágico corpo a corpo causando 3d6 fogo (+1d6 a cada 2 círculos).'
    },
    {
        id: 'sp_gentle_repose', name: 'Repouso Tranquilo', level: 2, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Preservar Corpo', notes: 'D: 10 dias • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Protege um cadáver contra decomposição e de virar morto-vivo; pausa a contagem de tempo para magias como Revivificar.'
    },
    {
        id: 'sp_gust_of_wind', name: 'Lufada de Vento', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: 'Empurrão 15 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Linha de 60×10 ft. de vento forte; criaturas na linha fazem TR de FOR ou são empurradas 15 ft. (mover contra o vento custa o dobro).'
    },
    {
        id: 'sp_knock', name: 'Arrombar', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Destranca', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Destranca 1 objeto fechado (ou suprime Tranca Arcana por 10 min), produzindo um estrondo audível a até 300 ft.'
    },
    {
        id: 'sp_levitate', name: 'Levitação', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Levitar 20 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ergue 1 criatura ou objeto (até 500 lb.) até 20 ft. no ar (TR de CON se involuntário); pode subir/descer até 20 ft. por turno.'
    },
    {
        id: 'sp_locate_animals_or_plants', name: 'Localizar Animais ou Plantas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 5 mi', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Informa a direção e distância da besta ou planta mais próxima de uma espécie específica a até 5 milhas.'
    },
    {
        id: 'sp_locate_object', name: 'Localizar Objeto', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 1.000 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Sente a direção de um objeto familiar ou do objeto mais próximo de um tipo específico a até 1.000 ft. (bloqueado por chumbo).'
    },
    {
        id: 'sp_magic_mouth', name: 'Boca Encantada', level: 2, school: 'Ilusão',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Mensagem', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Implanta mensagem de até 25 palavras em um objeto que é recitada por uma boca mágica quando um gatilho ocorre (pó de jade 10 po).'
    },
    {
        id: 'sp_magic_weapon', name: 'Arma Mágica', level: 2, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Arma +1', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Torna uma arma não mágica em arma mágica com +1 em ataque e dano (+2 no 4º círculo, +3 no 6º círculo).'
    },
    {
        id: 'sp_melfs_acid_arrow', name: 'Flecha Ácida de Melf', level: 2, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'attack', saveStat: '',
        effect: '4d4+2d4 Ácido', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico à distância: 4d4 ácido na hora e 2d4 no fim do próximo turno do alvo (metade do inicial se errar; +1d4 em ambos/círculo).'
    },
    {
        id: 'sp_nystuls_magic_aura', name: 'Aura Mágica de Nystul', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Falsa Aura', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Altera como magias de adivinhação detectam a aura mágica ou o tipo de criatura de um alvo (permanente se conjurada por 30 dias).'
    },
    {
        id: 'sp_phantasmal_force', name: 'Força Fantasmagórica', level: 2, school: 'Ilusão',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'INT',
        effect: '1d6 Psíquico/rd', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria ilusão (cubo de 10 ft.) só na mente do alvo (TR de INT); ele acredita que é real e pode sofrer 1d6 psíquico por turno.'
    },
    {
        id: 'sp_prayer_of_healing', name: 'Oração Curativa', level: 2, school: 'Evocação',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '2d8 Cura (×6)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Até 6 criaturas à vista recuperam 2d8 + modificador de conjuração em PV (+1d8 por círculo acima do 2º).'
    },
    {
        id: 'sp_protection_from_poison', name: 'Proteção contra Veneno', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Resist. Veneno', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Neutraliza 1 veneno ativo no alvo e concede vantagem em TR contra veneno e resistência a dano de veneno por 1 hora.'
    },
    {
        id: 'sp_ray_of_enfeeblement', name: 'Raio do Enfraquecimento', level: 2, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'CON',
        effect: 'Metade Dano FOR', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ataque mágico à distância: o alvo causa apenas metade do dano em ataques com armas baseadas em Força (TR de CON no fim de cada turno).'
    },
    {
        id: 'sp_rope_trick', name: 'Truque da Corda', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Abrigo Extra', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Ergue uma corda até um espaço extradimensional invisível que abriga até 8 criaturas Médias ou menores (ataques e magias não atravessam).'
    },
    {
        id: 'sp_see_invisibility', name: 'Ver o Invisível', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Vê Invisível', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Enxerga criaturas e objetos invisíveis como se fossem visíveis e também enxerga no Plano Etéreo.'
    },
    {
        id: 'sp_spider_climb', name: 'Patas de Aranha', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Escalada', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criatura voluntária tocada ganha deslocamento de escalada igual ao seu deslocamento normal e anda por paredes e tetos sem usar as mãos.'
    },
    {
        id: 'sp_spike_growth', name: 'Crescer Espinhos', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '150 ft.', hitType: 'none', saveStat: '',
        effect: '2d4 Perf. / 5 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Raio de 20 ft. vira terreno difícil camuflado; cada 5 ft. percorridos na área causam 2d4 de dano perfurante.'
    },
    {
        id: 'sp_warding_bond', name: 'Vínculo Protetor', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1 CA/TR / Resist.', notes: 'D: 1h • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aliado a até 60 ft. ganha +1 CA, +1 TR e resistência a todo dano; sempre que ele sofrer dano, você sofre a mesma quantia (anéis 100 po).'
    },
    {
        id: 'sp_zone_of_truth', name: 'Zona da Verdade', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Esfera 15 ft.', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criaturas na esfera fazem TR de CAR; em falha, não podem falar mentiras deliberadas (você sabe quem passou ou falhou).'
    },
    {
        id: 'sp_aganazzars_scorcher', name: 'Incinerador de Aganazzar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Fogo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Linha de fogo de 30×5 ft.; criaturas na área fazem TR de DES ou sofrem 3d8 de dano de fogo (metade em sucesso; +1d8/círculo).'
    },
    {
        id: 'sp_dust_devil', name: 'Demônio de Poeira', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '1d8 Concussão', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Redemoinho de 5 ft. movido até 30 ft. como ação bônus; criaturas a 5 ft. fazem TR de FOR ou sofrem 1d8 concussão e são empurradas 10 ft.'
    },
    {
        id: 'sp_earthbind', name: 'Amarrar à Terra', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Voo = 0', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Alvo à vista faz TR de FOR ou tem deslocamento de voo reduzido a 0, descendo suavemente a 60 ft./rodada até tocar o chão.'
    },
    {
        id: 'sp_maximilians_earthen_grasp', name: 'Agarrão Terrestre de Maximilian', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '2d6 Conc. / Impedido', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Mão de terra agarra alvo a 5 ft. (TR de FOR ou 2d6 concussão e impedido); pode usar sua ação para esmagar novamente ou trocar de alvo.'
    },
    {
        id: 'sp_mind_spike', name: 'Espinho Mental', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '3d8 Psíquico', notes: 'D: 1h • S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Alvo faz TR de SAB ou sofre 3d8 psíquico (metade em sucesso; +1d8/círculo); em falha, você sabe sua localização exata e ele não pode se esconder de você.'
    },
    {
        id: 'sp_pyrotechnics', name: 'Pirotecnia', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Cego ou Fumaça', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Apaga fogo não mágico de 5 ft. criando fogos (TR CON a 10 ft. ou cego por 1 rodada) ou fumaça densa em raio de 20 ft. por 1 minuto.'
    },
    {
        id: 'sp_skywrite', name: 'Escrita Celeste', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Visão', hitType: 'none', saveStat: '',
        effect: 'Mensagem Céu', notes: 'D: 1h • V/S',
        concentration: true, ritual: true, upcast: false, source: 'XGE',
        desc: 'Forma até 10 palavras com nuvens no céu visíveis a grande distância; vento forte pode dispersar as nuvens.'
    },
    {
        id: 'sp_snillocs_snowball_swarm', name: 'Enxame de Bolas de Neve de Snilloc', level: 2, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Frio', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Esfera de 5 ft. de raio; criaturas na área fazem TR de DES ou sofrem 3d6 de frio (metade em sucesso; +1d6 por círculo).'
    },
    {
        id: 'sp_warding_wind', name: 'Vento Protetor', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Aura Vento', notes: 'D: 10m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Vento forte de 10 ft. ao redor: ensurdece, apaga chamas pequenas, dispersa gases/névoa, torna área terreno difícil e impõe desvantagem em ataques à distância.'
    },
    // ==========================================
    // 3º CÍRCULO — PHB / XGE / TCE
    // ==========================================
    {
        id: 'sp_call_lightning', name: 'Convocar Relâmpagos', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d10 Elétrico', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria nuvem de tempestade; ação dispara raio em 5 ft. de raio (TR DES ou 3d10 elétrico; 4d10 sob tempestade natural).'
    },
    {
        id: 'sp_conjure_animals', name: 'Conjurar Animais', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Invoca espíritos feéricos na forma de bestas (1 de ND 2, 2 de ND 1, 4 de ND 1/2 ou 8 de ND 1/4) que obedecem comandos verbais.'
    },
    {
        id: 'sp_counterspell', name: 'Contra-Mágica', level: 3, school: 'Abjuração',
        castingTime: '1R', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Anular Magia', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Interrompe uma criatura conjurando magia de até 3º círculo (ou teste de atributo de conjuração CD 10 + círculo).'
    },
    {
        id: 'sp_dispel_magic', name: 'Dissipar Magia', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Dissipar', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Encerra automaticamente magias de 3º círculo ou inferior no alvo; círculos superiores exigem teste de conjuração.'
    },
    {
        id: 'sp_fireball', name: 'Bola de Fogo', level: 3, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '8d6 Fogo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Esfera flamejante de 20 pés de raio; criaturas na área fazem TR de DES (metade do dano em sucesso).'
    },
    {
        id: 'sp_fly', name: 'Voo', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Voo 60 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Concede deslocamento de voo de 60 ft. a 1 criatura voluntária (+1 alvo por círculo acima do 3º).'
    },
    {
        id: 'sp_haste', name: 'Velocidade', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '+2 CA / Ação Extra', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Dobra deslocamento, +2 CA, vantagem em TR de DES e 1 ação extra por turno (1 ataque, Disparada, Desengajar, Esconder ou Usar Objeto).'
    },
    {
        id: 'sp_hypnotic_pattern', name: 'Padrão Hipnótico', level: 3, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Incapacitado', notes: 'D: 1m • S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cubo de 30 ft.; criaturas que virem o padrão fazem TR de SAB ou ficam enfeitiçadas, incapacitadas e com deslocamento 0.'
    },
    {
        id: 'sp_leomunds_tiny_hut', name: 'Cabana de Leomund', level: 3, school: 'Evocação',
        castingTime: '1m', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Abrigo Seguro', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Domo imóvel de 10 ft. de raio que protege até 9 criaturas médias contra clima, ataques e magias externas.'
    },
    {
        id: 'sp_lightning_bolt', name: 'Relâmpago', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (100 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '8d6 Elétrico', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Linha de 100×5 ft.; criaturas fazem TR de DES sofrendo 8d6 elétrico (metade em sucesso; +1d6/círculo).'
    },
    {
        id: 'sp_mass_healing_word', name: 'Palavra Curativa em Massa', level: 3, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Cura (×6)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Até 6 criaturas à vista recuperam 1d4 + modificador de conjuração em PV (+1d4 por círculo acima do 3º).'
    },
    {
        id: 'sp_revivify', name: 'Revivificar', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Reviver (1 PV)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Devolve à vida com 1 PV uma criatura que morreu há no máximo 1 minuto (consome diamantes de 300 po).'
    },
    {
        id: 'sp_slow', name: 'Lentidão', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '-2 CA / Lento', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Até 6 criaturas em cubo de 40 ft. fazem TR de SAB: metade do deslocamento, -2 CA/TR DES, sem reações e só 1 ataque por turno.'
    },
    {
        id: 'sp_spirit_guardians', name: 'Espíritos Guardiões', level: 3, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'SAB',
        effect: '3d8 Radiante/Necr.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Aura de 15 ft.: deslocamento inimigo cai pela metade; entrar ou iniciar turno exige TR de SAB ou sofre 3d8 radiante/necrótico.'
    },
    {
        id: 'sp_enemies_abound', name: 'Inimigos Abundam', level: 3, school: 'Encantamento',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'INT',
        effect: 'Confusão', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Alvo faz TR de INT ou passa a ver todas as criaturas ao redor como inimigas, atacando alvos aleatórios.'
    },
    {
        id: 'sp_life_transference', name: 'Transferência de Vida', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '4d8 Necr. → 2× Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Você sofre 4d8 de dano necrótico (não reduzível) e 1 criatura à vista recupera PV iguais ao dobro do dano sofrido.'
    },
    {
        id: 'sp_intellect_fortress', name: 'Fortaleza do Intelecto', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Resist. Psíquico', notes: 'D: 1h • V',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Concede resistência a dano psíquico e vantagem em TR de INT, SAB e CAR (+1 criatura por círculo acima do 3º).'
    },
    {
        id: 'sp_spirit_shroud', name: 'Manto Espiritual', level: 3, school: 'Necromancia',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d8 Dano', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Seus ataques a até 10 ft. causam +1d8 radiante, necrótico ou frio e impedem o alvo de curar até seu próximo turno.'
    },
    {
        id: 'sp_summon_fey', name: 'Invocar Feérico', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Invoca espírito feérico (Furioso, Alegre ou Traiçoeiro) que teleporta e ataca após seu turno (requer flor dourada de 300 po).'
    },
    {
        id: 'sp_summon_undead', name: 'Invocar Morto-Vivo', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Invoca espírito morto-vivo (Fantasmagórico, Pútrido ou Esquelético) que age após seu turno (requer crânio dourado de 300 po).'
    },
    {
        id: 'sp_animate_dead', name: 'Animar Mortos', level: 3, school: 'Necromancia',
        castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Morto-Vivo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ergue 1 esqueleto ou zumbi sob seu controle por 24h (ação bônus para comandar; +2 mortos-vivos por círculo acima do 3º).'
    },
    {
        id: 'sp_aura_of_vitality', name: 'Aura de Vitalidade', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: '2d6 Cura (BA)', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aura de 30 ft.; você pode usar sua ação bônus em cada turno para curar 2d6 PV em uma criatura dentro da aura.'
    },
    {
        id: 'sp_beacon_of_hope', name: 'Sinal de Esperança', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Cura Máx. / Vant.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aliados à escolha têm vantagem em TR de SAB e contra a morte, e recuperam o valor máximo possível de qualquer cura.'
    },
    {
        id: 'sp_bestow_curse', name: 'Rogar Maldição', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'save', saveStat: 'SAB',
        effect: 'Maldição', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Alvo faz TR de SAB ou sofre maldição: desv. em 1 atributo, desv. ataques contra você, perde ação em TR SAB ou +1d8 necrótico dos seus ataques.'
    },
    {
        id: 'sp_blink', name: 'Piscar', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Plano Etéreo', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'No fim de cada turno, rola 1d20: em 11+, você desaparece para o Plano Etéreo e retorna a até 10 ft. no início do seu próximo turno.'
    },
    {
        id: 'sp_clairvoyance', name: 'Clarividência', level: 3, school: 'Adivinhação',
        castingTime: '10m', range: '1 milha', hitType: 'none', saveStat: '',
        effect: 'Sensor Remoto', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria sensor invisível em local familiar ou óbvio a até 1 milha para ver ou ouvir à distância (requer foco de 100 po).'
    },
    {
        id: 'sp_conjure_barrage', name: 'Conjurar Saraivada', level: 3, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Arma', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Arremessa 1 munição ou arma de arremesso que se multiplica em cone de 60 ft.: TR de DES ou 3d8 do tipo da arma (metade em sucesso).'
    },
    {
        id: 'sp_create_food_and_water', name: 'Criar Alimentos', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '15 Humanoides', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria 45 lb. de comida nutritiva e 30 galões de água limpa, suficientes para sustentar até 15 humanoides ou 5 montarias por 24 horas.'
    },
    {
        id: 'sp_crusaders_mantle', name: 'Manto do Cruzado', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: '+1d4 Radiante', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aura de 30 ft.; todas as criaturas não hostis dentro da aura causam +1d4 de dano radiante extra ao acertar com armas.'
    },
    {
        id: 'sp_daylight', name: 'Luz do Dia', level: 3, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Luz 60/120 ft.', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera de luz plena de 60 ft. (+60 ft. penumbra) que dissipa qualquer escuridão mágica criada por magia de 3º círculo ou inferior.'
    },
    {
        id: 'sp_elemental_weapon', name: 'Arma Elemental', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1 Atq / +1d4 Elem.', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Arma não mágica vira mágica (+1 ataque e +1d4 ácido, frio, fogo, elétrico ou trovão; escala no 5º e 7º círculos).'
    },
    {
        id: 'sp_fear', name: 'Medo', level: 3, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'SAB',
        effect: 'Amedrontado', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cone de 30 ft.; criaturas fazem TR de SAB ou largam o que seguram, ficam amedrontadas e precisam usar Disparada para fugir.'
    },
    {
        id: 'sp_feign_death', name: 'Fingir Morte', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Estado Catatônico', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Criatura voluntária parece morta a qualquer exame; fica cega e incapacitada, mas ganha resistência a todo dano (exceto psíquico) e pausa venenos/doenças.'
    },
    {
        id: 'sp_gaseous_form', name: 'Forma Gasosa', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Nuvem (Voo 10 ft.)', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo vira nuvem: voo 10 ft., resistência a dano não mágico, vantagem em TR FOR/DES/CON e passa por frestas, mas não pode atacar nem conjurar.'
    },
    {
        id: 'sp_glyph_of_warding', name: 'Glifo de Vigilância', level: 3, school: 'Abjuração',
        castingTime: '1h', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: '5d8 Elemental / Magia', notes: 'Até disparar • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Inscreve runa quase invisível que explode em 20 ft. (TR DES ou 5d8 elemental) ou dispara 1 magia armazenada de até 3º círculo (200 po de diamante).'
    },
    {
        id: 'sp_hunger_of_hadar', name: 'Fome de Hadar', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Frio + 2d6 Ácido', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera de 20 ft. de escuridão total (terreno difícil): 2d6 frio ao iniciar turno na área e TR de DES ou 2d6 ácido ao terminar o turno ali.'
    },
    {
        id: 'sp_lightning_arrow', name: 'Flecha Relampejante', level: 3, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '4d8 Elétrico + 2d8', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Próximo ataque à distância causa 4d8 elétrico (metade se errar) e criaturas a 10 ft. do alvo fazem TR de DES ou sofrem 2d8 elétrico (+1d8/círculo).'
    },
    {
        id: 'sp_magic_circle', name: 'Círculo Mágico', level: 3, school: 'Abjuração',
        castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Cilindro 10 ft.', notes: 'D: 1h • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria barreira contra celestiais, elementais, feéricos, corruptores ou mortos-vivos (pode ser invertida para aprisionar; consome 100 po).'
    },
    {
        id: 'sp_major_image', name: 'Imagem Maior', level: 3, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão 20 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Cria ilusão completa (visual, som, cheiro e temperatura) em cubo de 20 ft.; no 6º círculo ou superior dura até ser dissipada sem concentração.'
    },
    {
        id: 'sp_meld_into_stone', name: 'Mesclar-se às Rochas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Fusão em Pedra', notes: 'D: 8h • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Você e seu equipamento entram em um bloco de pedra grande o bastante para caber seu corpo, ficando oculto e protegido por até 8 horas.'
    },
    {
        id: 'sp_nondetection', name: 'Indetectabilidade', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Adivinhação', notes: 'D: 8h • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Oculta 1 criatura ou objeto de qualquer magia de adivinhação ou sensor mágico de vidência (consome pó de diamante de 25 po).'
    },
    {
        id: 'sp_phantom_steed', name: 'Montaria Fantasmagórica', level: 3, school: 'Ilusão',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria 100 ft.', notes: 'D: 1h • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Invoca montaria espectral quase real com deslocamento de 100 ft. (10 milhas/hora); desaparece gradualmente se sofrer qualquer dano.'
    },
    {
        id: 'sp_plant_growth', name: 'Ampliar Plantas', level: 3, school: 'Transmutação',
        castingTime: '1A / 8h', range: '150 ft.', hitType: 'none', saveStat: '',
        effect: 'Raio 100 ft. / 0,5 mi', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: '1 Ação: vegetação em raio de 100 ft. cresce densamente (custa 4 ft. para mover 1 ft.). 8 Horas: dobra a colheita em raio de meia milha por 1 ano.'
    },
    {
        id: 'sp_protection_from_energy', name: 'Proteção contra Energia', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Resist. Elemental', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Criatura voluntária tocada recebe resistência a um tipo de dano à escolha: ácido, frio, fogo, elétrico ou trovão.'
    },
    {
        id: 'sp_remove_curse', name: 'Remover Maldição', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Remove Maldição', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Encerra todas as maldições afetando uma criatura ou objeto tocado (se for item amaldiçoado, quebra a sintonia permitindo removê-lo).'
    },
    {
        id: 'sp_sending', name: 'Enviar Mensagem', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Ilimitado', hitType: 'none', saveStat: '',
        effect: 'Mensagem (25 pal.)', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Envia mensagem mental de até 25 palavras para uma criatura familiar em qualquer distância (5% de falha entre planos); ela pode responder na hora.'
    },
    {
        id: 'sp_sleet_storm', name: 'Nevasca', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Cilindro 40 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Área de escuridão pesada e terreno difícil; apaga chamas, exige TR de DES para não cair no chão e teste de concentração contra sua CD.'
    },
    {
        id: 'sp_speak_with_dead', name: 'Falar com os Mortos', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: '5 Perguntas', notes: 'D: 10m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Permite fazer até 5 perguntas a um cadáver com boca (que não seja morto-vivo); ele responde brevemente com o que sabia em vida.'
    },
    {
        id: 'sp_speak_with_plants', name: 'Falar com Plantas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Comunica-se com plantas a até 30 ft., obtendo informações do último dia e podendo pedir que abram passagem ou dificultem o terreno.'
    },
    {
        id: 'sp_stinking_cloud', name: 'Névoa Fétida', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Esfera 20 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Nuvem de gás amarelo (escuridão pesada); criaturas que iniciarem o turno na área fazem TR de CON ou gastam sua ação passando mal.'
    },
    {
        id: 'sp_tongues', name: 'Idiomas', level: 3, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Todos Idiomas', notes: 'D: 1h • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'A criatura tocada entende qualquer idioma falado e qualquer criatura que conheça ao menos um idioma entende o que ela fala.'
    },
    {
        id: 'sp_vampiric_touch', name: 'Toque Vampírico', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '3d6 Necr. + Cura', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Ataque mágico corpo a corpo: causa 3d6 necrótico (+1d6/círculo) e você recupera PV iguais à metade do dano causado (repetível com sua ação).'
    },
    {
        id: 'sp_water_breathing', name: 'Respirar na Água', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Até 10 Criaturas', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Até 10 criaturas voluntárias à vista ganham a capacidade de respirar debaixo d\'água por 24 horas.'
    },
    {
        id: 'sp_water_walk', name: 'Caminhar sobre as Águas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Até 10 Criaturas', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Até 10 criaturas voluntárias podem caminhar sobre qualquer superfície líquida (água, ácido, lama, lava) como se fosse solo firme.'
    },
    {
        id: 'sp_wind_wall', name: 'Muralha de Vento', level: 3, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '3d8 Concussão', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Muralha de vento (50×15 ft.): TR de FOR ou 3d8 concussão ao surgir; desvia flechas/virotes comuns, dispersa gases e bloqueia criaturas Pequenas voadoras.'
    },
    {
        id: 'sp_catnap', name: 'Cochilo', level: 3, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Desc. Curto (10m)', notes: 'D: 10m • S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Até 3 criaturas voluntárias dormem por 10 minutos e recebem todos os benefícios de um Descanso Curto (+1 criatura/círculo; 1x por descanso longo).'
    },
    {
        id: 'sp_erupting_earth', name: 'Erupção Terrestre', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d12 Concussão', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Cubo de 20 ft. no solo explode em pedras: TR de DES ou 3d12 concussão (metade em sucesso; +1d12/círculo) e a área vira terreno difícil.'
    },
    {
        id: 'sp_flame_arrows', name: 'Flechas Flamejantes', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1d6 Fogo (×12)', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Encanta até 12 flechas ou virotes em uma aljava (+2 munições/círculo); cada acerto causa +1d6 de dano de fogo extra.'
    },
    {
        id: 'sp_melfs_minute_meteors', name: 'Meteoros Minúsculos de Melf', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Fogo (×6)', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Cria 6 meteoros flutuantes (+2/círculo); ação bônus dispara 1 ou 2 até 120 ft., explodindo em 5 ft. de raio (TR DES ou 2d6 fogo, metade em sucesso).'
    },
    {
        id: 'sp_summon_lesser_demons', name: 'Invocar Demônios Menores', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Invoca demônios hostis a todos (2 de ND 1, 4 de ND 1/2 ou 8 de ND 1/4, determinado por 1d6); pode traçar círculo de sangue para se proteger.'
    },
    {
        id: 'sp_thunder_step', name: 'Passo Trovejante', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON',
        effect: '3d10 Trovão + TP', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Teleporta você (e até 1 criatura voluntária adjacente) até 90 ft.; explosão no ponto de origem exige TR de CON a 10 ft. ou 3d10 trovão (+1d10/círculo).'
    },
    {
        id: 'sp_tidal_wave', name: 'Maremoto', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '4d8 Conc. + Caído', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Onda de 30×10×10 ft.: TR de DES ou 4d8 concussão e cai no chão (metade e não cai em sucesso); apaga chamas desprotegidas na área.'
    },
    {
        id: 'sp_tiny_servant', name: 'Servo Minúsculo', level: 3, school: 'Transmutação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Constructo Miúdo', notes: 'D: 8h • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Anima 1 objeto Miúdo não mágico (+2 objetos/círculo) como constructo com pernas e braços que obedece comandos com sua ação bônus.'
    },
    {
        id: 'sp_wall_of_sand', name: 'Muralha de Areia', level: 3, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Muralha 30×10×10 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cria muralha de areia rodopiante que bloqueia visão, impõe cegueira dentro dela e custa 3 ft. de movimento para cada 1 ft. atravessado.'
    },
    {
        id: 'sp_wall_of_water', name: 'Muralha de Água', level: 3, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Muralha 30×10 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Muralha de água (ou anel de 20 ft.): impõe desvantagem em ataques à distância, reduz dano de fogo à metade e congela se atingir dano de frio.'
    },
    {
        id: 'sp_summon_shadowspawn', name: 'Invocar Cria das Sombras', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Invoca espírito sombrio (Fúria, Desespero ou Medo) que age após seu turno e escala com o círculo gasto (requer lágrimas em cristal de 300 po).'
    },
    // ==========================================
    // 4º CÍRCULO COMPLETO (48 MAGIAS) — PHB / XGE / TCE
    // ==========================================
    { 
        id: 'sp_arcane_eye', name: 'Olho Arcano', level: 4, school: 'Adivinhação', 
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Sensor Móvel', notes: 'D: 1h • V/S/M', concentration: true, ritual: false,
        upcast: false, source: 'PHB', 
        desc: 'Cria olho invisível (visão no escuro 30 ft.) que se move 30 ft./turno com sua ação e passa por frestas de 1 pol.' 
    },
    { 
        id: 'sp_aura_of_life', name: 'Aura de Vida', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: 'Resist. Necr. / 1 PV', notes: 'D: 10m • V', concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aliados na aura têm resistência a necrótico, não perdem PV máx. e recuperam 1 PV se iniciarem o turno com 0 PV.'
     },
    {
         id: 'sp_aura_of_purity', name: 'Aura de Pureza', level: 4, school: 'Abjuração', 
         castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '', 
         effect: 'Resist. Veneno / Vant.', notes: 'D: 10m • V', concentration: true, 
         ritual: false, upcast: false, source: 'PHB', 
         desc: 'Aliados na aura ficam imunes a doenças, têm resistência a veneno e vantagem em TR contra cego, enfeitiçado, surdo, amedrontado, paralisado, envenenado e atordoado.'
     },
    {
         id: 'sp_banishment', name: 'Banimento', level: 4, school: 'Abjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR', 
        effect: 'Banir', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, 
        upcast: true, source: 'PHB', 
        desc: 'Alvo faz TR de CAR ou é banido para outro plano (+1 alvo/círculo; se extraplanar e durar 1 min, não retorna).' 
    },
    {
         id: 'sp_blight', name: 'Malogro', level: 4, school: 'Necromancia', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON', effect: '8d8 Necrótico', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'TR de CON ou 8d8 necrótico (metade em sucesso; +1d8/círculo; plantas têm desvantagem e sofrem dano máximo).' },
    { id: 'sp_compulsion', name: 'Compulsão', level: 4, school: 'Encantamento', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Mover Forçado', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Criaturas à escolha fazem TR de SAB; em falha, usam seu movimento para ir na direção que você escolher com ação bônus.' },
    { id: 'sp_confusion', name: 'Confusão', level: 4, school: 'Encantamento', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Esfera 10 ft.', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Criaturas na esfera fazem TR de SAB ou agem aleatoriamente (tabela 1d10) a cada turno e perdem reações.' },
    { id: 'sp_conjure_minor_elementals', name: 'Conjurar Elementais Menores', level: 4, school: 'Conjuração', castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Invoca elementais sob seu comando: 1 de ND 2, 2 de ND 1, 4 de ND 1/2 ou 8 de ND 1/4.' },
    { id: 'sp_conjure_woodland_beings', name: 'Conjurar Seres da Floresta', level: 4, school: 'Conjuração', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Invoca criaturas feéricas sob seu comando: 1 de ND 2, 2 de ND 1, 4 de ND 1/2 ou 8 de ND 1/4.' },
    { id: 'sp_control_water', name: 'Controlar a Água', level: 4, school: 'Transmutação', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'FOR', effect: 'Cubo 100 ft.', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Controla água em cubo de 100 ft.: Inundação, Abrir Águas, Redirecionar Fluxo ou Redemoinho (2d8 concussão).' },
    { id: 'sp_death_ward', name: 'Proteção contra a Morte', level: 4, school: 'Abjuração', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Evita 0 PV', notes: 'D: 8h • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Na primeira vez que o alvo cairia a 0 PV, fica com 1 PV em vez disso (também anula 1 efeito de morte instantânea).' },
    { id: 'sp_dimension_door', name: 'Porta Dimensional', level: 4, school: 'Conjuração', castingTime: '1A', range: '500 ft.', hitType: 'none', saveStat: '', effect: 'Teleporte 500 ft.', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Teleporta você e até 1 criatura voluntária adjacente para qualquer local a até 500 ft. que possa ver, visualizar ou descrever.' },
    { id: 'sp_divination', name: 'Adivinhação', level: 4, school: 'Adivinhação', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '1 Pergunta', notes: 'Instantânea • V/S/M*', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Faz 1 pergunta sobre um evento nos próximos 7 dias e recebe resposta verdadeira (frase curta ou rima; consome 25 po).' },
    { id: 'sp_dominate_beast', name: 'Dominar Besta', level: 4, school: 'Encantamento', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Dominado', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Besta faz TR de SAB (vantagem em combate) ou fica sob seu controle telepático; repete TR ao sofrer dano.' },
    { id: 'sp_evards_black_tentacles', name: 'Tentáculos Negros de Evard', level: 4, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES', effect: '3d6 Conc. / Impedido', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Quadrado de 20 ft. (terreno difícil): TR de DES ou 3d6 concussão e impedido (repete dano no início do turno).' },
    { id: 'sp_fabricate', name: 'Fabricar', level: 4, school: 'Transmutação', castingTime: '10m', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Criar Objeto', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Converte matéria-prima em produtos acabados do mesmo material (até cubo de 10 ft.; 5 ft. se mineral/metal).' },
    { id: 'sp_fire_shield', name: 'Escudo de Fogo', level: 4, school: 'Evocação', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '2d8 Fogo/Frio', notes: 'D: 10m • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Resistência a frio (quente) ou fogo (frio); quem acertar você a 5 ft. sofre 2d8 do dano oposto.' },
    { id: 'sp_freedom_of_movement', name: 'Movimentação Livre', level: 4, school: 'Abjuração', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Imune Restrição', notes: 'D: 1h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Ignora terreno difícil e efeitos que reduzem deslocamento, paralisam ou impedem; gasta 5 ft. para escapar de agarrões.' },
    { id: 'sp_giant_insect', name: 'Inseto Gigante', level: 4, school: 'Transmutação', castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Transforma insetos comuns em versões gigantes sob seu controle (10 centopeias, 3 aranhas, 5 vespas ou 1 escorpião).' },
    { id: 'sp_grasping_vine', name: 'Vinha Esmagadora', level: 4, school: 'Conjuração', castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'DES', effect: 'Puxar 20 ft.', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Invoca vinha que chicoteia criatura a até 30 ft.: TR de DES ou é puxada 20 ft. em direção à vinha (repetível com ação bônus).' },
    { id: 'sp_greater_invisibility', name: 'Invisibilidade Maior', level: 4, school: 'Ilusão', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Invisível', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Você ou 1 criatura tocada fica invisível por 1 minuto, permanecendo invisível mesmo ao atacar ou conjurar.' },
    { id: 'sp_guardian_of_faith', name: 'Guardião da Fé', level: 4, school: 'Conjuração', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES', effect: '20 Radiante (60 máx.)', notes: 'D: 8h • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Invoca guardião espectral Grande; inimigo que se mover a até 10 ft. faz TR de DES ou sofre 20 radiante (metade em sucesso; some após causar 60).' },
    { id: 'sp_hallucinatory_terrain', name: 'Terreno Alucinógeno', level: 4, school: 'Ilusão', castingTime: '10m', range: '300 ft.', hitType: 'none', saveStat: '', effect: 'Cubo 150 ft.', notes: 'D: 24h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Faz terreno natural em cubo de 150 ft. parecer, soar e cheirar como outro tipo de terreno natural.' },
    { id: 'sp_ice_storm', name: 'Tempestade de Gelo', level: 4, school: 'Evocação', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'DES', effect: '2d8 Conc. + 4d6 Frio', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Cilindro de 20 ft. de raio (terreno difícil por 1 rodada); TR de DES ou 2d8 concussão + 4d6 frio (metade em sucesso; +1d8 conc./círculo).' },
    { id: 'sp_leomunds_secret_chest', name: 'Arca Secreta de Leomund', level: 4, school: 'Conjuração', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Baú Etéreo', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Esconde um baú no Plano Etéreo e permite invocá-lo com 1 ação usando uma miniatura (requer baú de 5.000 po + réplica de 50 po).' },
    { id: 'sp_locate_creature', name: 'Localizar Criatura', level: 4, school: 'Adivinhação', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Localizar 1.000 ft.', notes: 'D: 1h • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Sente a direção de uma criatura conhecida ou da mais próxima de uma espécie a até 1.000 ft. (bloqueado por água corrente).' },
    { id: 'sp_mordenkainens_faithful_hound', name: 'Cão Fiel de Mordenkainen', level: 4, school: 'Conjuração', castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '', effect: '4d8 Perf.', notes: 'D: 8h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Invoca cão invisível que late se criatura Pequena+ chegar a 30 ft. (vê invisível) e morde inimigos a 5 ft. (4d8 perfurante).' },
    { id: 'sp_mordenkainens_private_sanctum', name: 'Santuário Particular de Mordenkainen', level: 4, school: 'Abjuração', castingTime: '10m', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Cubo 100 ft.', notes: 'D: 24h • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Protege área contra som, visão externa, sensores de adivinhação, teleporte e viagem planar.' },
    { id: 'sp_otilukes_resilient_sphere', name: 'Esfera Resiliente de Otiluke', level: 4, school: 'Evocação', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES', effect: 'Esfera Imune', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Envolve criatura Grande ou menor (TR DES se involuntária) em esfera impenetrável; nada físico ou mágico entra ou sai.' },
    { id: 'sp_phantasmal_killer', name: 'Assassino Fantasmagórico', level: 4, school: 'Ilusão', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB', effect: '4d10 Psíquico', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Alvo faz TR de SAB ou fica amedrontado e sofre 4d10 psíquico (+1d10/círculo) no fim de cada turno até passar no TR.' },
    { id: 'sp_polymorph', name: 'Metamorfose', level: 4, school: 'Transmutação', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Transformação', notes: 'D: 1h • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Transforma 1 criatura (TR de SAB se involuntária) em qualquer besta de ND igual ou inferior ao nível/ND dela.' },
    { id: 'sp_staggering_smite', name: 'Destruição Estonteante', level: 4, school: 'Evocação', castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'SAB', effect: '+4d6 Psíquico', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'No próximo acerto corpo a corpo, causa +4d6 psíquico; alvo faz TR de SAB ou tem desvantagem em ataques/testes e perde reações até o fim do próximo turno.' },
    { id: 'sp_stone_shape', name: 'Moldar Rochas', level: 4, school: 'Transmutação', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Moldar 5 ft.', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Molda objeto ou seção de pedra de até 5 ft. em qualquer forma simples (como porta, passagem ou baú).' },
    { id: 'sp_stoneskin', name: 'Pele de Pedra', level: 4, school: 'Abjuração', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Resist. Físico', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Concede resistência a dano de concussão, cortante e perfurante não mágico (consome pó de diamante de 100 po).' },
    { id: 'sp_wall_of_fire', name: 'Muralha de Fogo', level: 4, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES', effect: '5d8 Fogo', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Muralha de 60×20 ft. ou anel de 20 ft.; TR de DES ou 5d8 fogo (+1d8/círculo) ao surgir, atravessar ou terminar turno a 10 ft. do lado quente.' },
    { id: 'sp_charm_monster', name: 'Enfeitiçar Monstro', level: 4, school: 'Encantamento', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Enfeitiçado', notes: 'D: 1h • V/S', concentration: false, ritual: false, upcast: true, source: 'XGE', desc: 'Qualquer criatura à vista faz TR de SAB (vantagem em combate) ou fica enfeitiçada por 1 hora (+1 alvo/círculo).' },
    { id: 'sp_elemental_bane', name: 'Perdição Elemental', level: 4, school: 'Transmutação', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON', effect: '+2d6 Elemental', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Alvo faz TR de CON ou perde resistência a 1 elemento escolhido e sofre +2d6 extra na primeira vez por turno que levar esse dano.' },
    { id: 'sp_find_greater_steed', name: 'Convocar Montaria Maior', level: 4, school: 'Conjuração', castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Montaria', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Invoca espírito leal (grifo, pégaso, peryton, lobo atroz, rinoceronte ou tigre dentes-de-sabre) com vínculo telepático.' },
    { id: 'sp_guardian_of_nature', name: 'Guardião da Natureza', level: 4, school: 'Transmutação', castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Forma Bestial/Árvore', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Besta Primordial (+10 ft., visão no escuro, vant. ataques FOR, +1d6 força) ou Grande Árvore (+10 PV temp., vant. CON/ataques DES/SAB, terreno difícil).' },
    { id: 'sp_shadow_of_moil', name: 'Sombra de Moil', level: 4, school: 'Necromancia', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '2d8 Necrótico', notes: 'D: 1m • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Escuridão pesada ao redor, resistência a radiante e quem o acertar a até 10 ft. sofre 2d8 necrótico (olho morto-vivo 150 po).' },
    { id: 'sp_sickening_radiance', name: 'Radiância Adoecedora', level: 4, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON', effect: '4d10 Radiante', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Esfera de 30 ft.; entrar ou iniciar turno exige TR de CON ou sofre 4d10 radiante, 1 nível de exaustão e emite luz.' },
    { id: 'sp_storm_sphere', name: 'Esfera de Tempestade', level: 4, school: 'Evocação', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'FOR', effect: '2d6 Conc. / 4d6 Elét.', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Esfera de 20 ft. (terreno difícil): TR FOR ou 2d6 concussão; ação bônus dispara raio (60 ft., ataque mágico: 4d6 elétrico).' },
    { id: 'sp_summon_greater_demon', name: 'Invocar Demônio Maior', level: 4, school: 'Conjuração', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: 'Invocação (ND 5)', notes: 'D: 1h • V/S/M', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Invoca 1 demônio de ND até 5 (+1 ND/círculo); ele faz TR de CAR no fim de cada turno para se libertar do seu controle.' },
    { id: 'sp_vitriolic_sphere', name: 'Esfera Vitriólica', level: 4, school: 'Evocação', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES', effect: '10d4+5d4 Ácido', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'XGE', desc: 'Esfera de 20 ft.: TR de DES ou 10d4 ácido na hora (+2d4/círculo) e 5d4 ácido no fim do próximo turno (metade do inicial em sucesso).' },
    { id: 'sp_watery_sphere', name: 'Esfera Aquosa', level: 4, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'FOR', effect: 'Impedido (4 Méd.)', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Esfera de água de 5 ft. de raio (move 30 ft. com ação); criaturas no espaço fazem TR de FOR ou ficam impedidas dentro dela.' },
    { id: 'sp_summon_aberration', name: 'Invocar Aberração', level: 4, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'TCE', desc: 'Invoca espírito aberrante (Observador, Slaad ou Cria Estelar) que age após seu turno (tentáculo em conserva de 400 po).' },
    { id: 'sp_summon_construct', name: 'Invocar Constructo', level: 4, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'TCE', desc: 'Invoca espírito constructo (Argila, Metal ou Pedra) que age após seu turno (cofre ornamentado de 400 po).' },
    { id: 'sp_summon_elemental', name: 'Invocar Elemental', level: 4, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'TCE', desc: 'Invoca espírito elemental (Ar, Terra, Fogo ou Água) que age após seu turno (frasco com elementos de 400 po).' },
    
    // ==========================================
    // 5º CÍRCULO COMPLETO (59 MAGIAS) — PHB / XGE / TCE
    // ==========================================

    { id: 'sp_animate_objects', name: 'Animar Objetos', level: 5, school: 'Transmutação', castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Até 10 Objetos', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Anima até 10 objetos não mágicos (Miúdos/Pequenos contam como 1) que atacam sob seu comando com ação bônus.' },
    { id: 'sp_antilife_shell', name: 'Cúpula Antivida', level: 5, school: 'Abjuração', castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '', effect: 'Barreira 10 ft.', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Barreira de 10 ft. impede criaturas vivas (exceto constructos e mortos-vivos) de entrar ou alcançar o interior.' },
    { id: 'sp_awaken', name: 'Despertar', level: 5, school: 'Transmutação', castingTime: '8h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'INT 10 / Idioma', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Concede INT 10 e fala a 1 besta ou planta (Enorme ou menor), ficando enfeitiçada por 30 dias (consome ágata de 1.000 po).' },
    { id: 'sp_banishing_smite', name: 'Destruição Banidora', level: 5, school: 'Abjuração', castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '+5d10 Força + Banir', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Próximo acerto com arma causa +5d10 de força; se o alvo ficar com 50 PV ou menos, é banido automaticamente sem TR.' },
    { id: 'sp_bigbys_hand', name: 'Mão de Bigby', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '', effect: '4d8 Força / Controle', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Cria mão Grande (FOR 26) movida com ação bônus: Punho (4d8 força), Empurrar, Agarrar (2d6+mod.) ou Interpor (+meia cobertura).' },
    { id: 'sp_circle_of_power', name: 'Círculo de Poder', level: 5, school: 'Abjuração', castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '', effect: 'Vant. TR Magia', notes: 'D: 10m • V', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Aliados na aura têm vantagem em TR contra magias/efeitos mágicos e não sofrem dano ao passar em TR que normalmente causaria metade.' },
    { id: 'sp_cloudkill', name: 'Névoa Mortal', level: 5, school: 'Conjuração', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON', effect: '5d8 Veneno', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Esfera de 20 ft. de gás letal (afasta-se 10 ft./turno); entrar ou iniciar turno exige TR de CON ou 5d8 veneno (+1d8/círculo).' },
    { id: 'sp_commune', name: 'Comunhão', level: 5, school: 'Adivinhação', castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '3 Perguntas (S/N)', notes: 'D: 1m • V/S/M', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Contata sua divindade e faz até 3 perguntas de sim ou não, recebendo respostas verdadeiras.' },
    { id: 'sp_commune_with_nature', name: 'Comunhão com a Natureza', level: 5, school: 'Adivinhação', castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '3 Fatos (3 mi)', notes: 'Instantânea • V/S', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Conhece até 3 fatos sobre o território natural em raio de 3 milhas (ou 300 ft. no subterrâneo): terreno, água, criaturas ou portais.' },
    { id: 'sp_cone_of_cold', name: 'Cone de Frio', level: 5, school: 'Evocação', castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'CON', effect: '8d8 Frio', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Cone congelante de 60 ft.; criaturas na área fazem TR de CON ou sofrem 8d8 de frio (metade em sucesso; +1d8/círculo).' },
    { id: 'sp_conjure_elemental', name: 'Conjurar Elemental', level: 5, school: 'Conjuração', castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação (ND 5)', notes: 'D: 1h • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Invoca 1 elemental de ND até 5 (+1 ND/círculo) que obedece seus comandos; se perder concentração, ele fica hostil.' },
    { id: 'sp_conjure_volley', name: 'Conjurar Rajada', level: 5, school: 'Conjuração', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES', effect: '8d8 Arma', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Dispara 1 munição para o alto que chove em cilindro de 40 ft. de raio: TR de DES ou 8d8 do tipo da arma (metade em sucesso).' },
    { id: 'sp_contact_other_plane', name: 'Contatar Outro Plano', level: 5, school: 'Adivinhação', castingTime: '1m', range: 'Pessoal', hitType: 'save', saveStat: 'INT', effect: '5 Perguntas', notes: 'D: 1m • V', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'TR de INT CD 15 (falha: 6d6 psíquico e loucura até descanso longo). Em sucesso, faz até 5 perguntas de 1 palavra a uma entidade extraplanar.' },
    { id: 'sp_contagion', name: 'Praga', level: 5, school: 'Necromancia', castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: 'CON', effect: 'Envenenado / Doença', notes: 'D: 7 dias • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Ataque mágico corpo a corpo: alvo fica envenenado e faz TR de CON a cada turno; 3 falhas infligem doença grave por 7 dias.' },
    { id: 'sp_creation', name: 'Criação', level: 5, school: 'Ilusão', castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Objeto 5 ft.', notes: 'D: Especial • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Cria objeto não vivo de matéria vegetal (1 dia) ou mineral (12h a 1 min conforme raridade) em cubo de 5 ft. (+5 ft./círculo).' },
    { id: 'sp_destructive_wave', name: 'Onda Destrutiva', level: 5, school: 'Evocação', castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'CON', effect: '5d6 Trov. + 5d6 Rad./Nec.', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Alvos à escolha a até 30 ft. fazem TR de CON ou sofrem 5d6 trovão + 5d6 radiante/necrótico e caem no chão (metade em sucesso).' },
    { id: 'sp_dispel_evil_and_good', name: 'Dissipar o Bem e o Mal', level: 5, school: 'Abjuração', castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: 'CAR', effect: 'Desv. / Banir', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Celestiais, elementais, feéricos, corruptores e mortos-vivos têm desvantagem contra você; pode encerrar a magia para quebrar encantamento ou banir (TR CAR).' },
    { id: 'sp_dominate_person', name: 'Dominar Pessoa', level: 5, school: 'Encantamento', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Dominado', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Humanoide faz TR de SAB (vantagem em combate) ou fica sob seu controle telepático; repete TR ao sofrer dano.' },
    { id: 'sp_dream', name: 'Sonho', level: 5, school: 'Ilusão', castingTime: '1m', range: 'Especial', hitType: 'save', saveStat: 'SAB', effect: '3d6 Psíquico / Msg', notes: 'D: 8h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Entra no sonho de criatura conhecida no mesmo plano para conversar ou causar pesadelo (TR SAB ou 3d6 psíquico e sem descanso).' },
    { id: 'sp_flame_strike', name: 'Coluna de Chamas', level: 5, school: 'Evocação', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES', effect: '4d6 Fogo + 4d6 Rad.', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Cilindro de 10 ft. de raio × 40 ft. de altura: TR de DES ou 4d6 fogo + 4d6 radiante (metade em sucesso; +1d6 de um tipo/círculo).' },
    { id: 'sp_geas', name: 'Missão', level: 5, school: 'Encantamento', castingTime: '1m', range: '60 ft.', hitType: 'save', saveStat: 'SAB', effect: '5d10 Psíquico', notes: 'D: 30 dias • V', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Alvo faz TR de SAB ou fica enfeitiçado por 30 dias para cumprir uma ordem; desobedecer causa 5d10 psíquico (1x/dia).' },
    { id: 'sp_greater_restoration', name: 'Restauração Maior', level: 5, school: 'Abjuração', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Cura Maior', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Remove 1 nível de exaustão, enfeitiçado, petrificado, maldição, redução de atributo ou redução de PV máx. (pó de diamante 100 po).' },
    { id: 'sp_hallow', name: 'Consagrar', level: 5, school: 'Evocação', castingTime: '24h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Área 60 ft. Perm.', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Impede celestiais, elementais, feéricos, corruptores e mortos-vivos de entrar em raio de 60 ft. e aplica 1 efeito extra (consome 1.000 po).' },
    { id: 'sp_hold_monster', name: 'Imobilizar Monstro', level: 5, school: 'Encantamento', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Paralisado', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Qualquer criatura (exceto morto-vivo) faz TR de SAB ou fica paralisada (repete TR no fim de cada turno; +1 alvo/círculo).' },
    { id: 'sp_insect_plague', name: 'Praga de Insetos', level: 5, school: 'Conjuração', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'CON', effect: '4d10 Perf.', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Esfera de 20 ft. de gafanhotos (terreno difícil): TR de CON ou 4d10 perfurante ao surgir, entrar ou terminar o turno (+1d10/círculo).' },
    { id: 'sp_legend_lore', name: 'Conhecimento Lendário', level: 5, school: 'Adivinhação', castingTime: '10m', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'História Lendária', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Revela informações lendárias sobre uma pessoa, lugar ou objeto famoso (consome incenso de 250 po + 4 tiras de marfim de 50 po).' },
    { id: 'sp_mass_cure_wounds', name: 'Curar Ferimentos em Massa', level: 5, school: 'Evocação', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: '3d8 Cura (×6)', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Até 6 criaturas em esfera de 30 ft. recuperam 3d8 + modificador de conjuração em PV (+1d8 por círculo acima do 5º).' },
    { id: 'sp_mislead', name: 'Despistar', level: 5, school: 'Ilusão', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Invisível + Clone', notes: 'D: 1h • S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Você fica invisível e deixa uma duplicata ilusória no seu lugar; pode movê-la com sua ação e usar os sentidos dela.' },
    { id: 'sp_modify_memory', name: 'Modificar Memória', level: 5, school: 'Encantamento', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Alterar Memória', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Alvo faz TR de SAB ou fica enfeitiçado/incapacitado enquanto você apaga ou reescreve até 10 min de memória das últimas 24h.' },
    { id: 'sp_passwall', name: 'Criar Passagem', level: 5, school: 'Transmutação', castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Túnel 5×8×20 ft.', notes: 'D: 1h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Abre passagem temporária em parede de madeira, gesso ou pedra sem causar instabilidade estrutural.' },
    { id: 'sp_planar_binding', name: 'Âncora Planar', level: 5, school: 'Abjuração', castingTime: '1h', range: '60 ft.', hitType: 'save', saveStat: 'CAR', effect: 'Servidão 24h', notes: 'D: 24h • V/S/M*', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Celestial, elemental, feérico ou corruptor faz TR de CAR ou serve você por 24h (escala até 1 ano; consome joia de 1.000 po).' },
    { id: 'sp_raise_dead', name: 'Reviver os Mortos', level: 5, school: 'Necromancia', castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Ressurreição', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Devolve à vida com 1 PV criatura morta há até 10 dias; aplica -4 em d20 reduzido em 1 por descanso longo (diamante de 500 po).' },
    { id: 'sp_rarys_telepathic_bond', name: 'Vínculo Telepático de Rary', level: 5, school: 'Adivinhação', castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Telepatia (×8)', notes: 'D: 1h • V/S/M', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Liga telepaticamente até 8 criaturas voluntárias (INT ≥ 3) a qualquer distância no mesmo plano, mesmo sem idioma em comum.' },
    { id: 'sp_reincarnate', name: 'Reencarnação', level: 5, school: 'Transmutação', castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Novo Corpo', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria novo corpo adulto de raça aleatória para humanoide morto há até 10 dias (consome óleos e unguentos de 1.000 po).' },
    { id: 'sp_scrying', name: 'Vidência', level: 5, school: 'Adivinhação', castingTime: '10m', range: 'Pessoal', hitType: 'save', saveStat: 'SAB', effect: 'Espionagem', notes: 'D: 10m • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Vê e ouve criatura no mesmo plano (TR de SAB modificado por familiaridade/objeto; requer foco de 1.000 po).' },
    { id: 'sp_seeming', name: 'Similaridade', level: 5, school: 'Ilusão', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CAR', effect: 'Disfarce em Massa', notes: 'D: 8h • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Altera a aparência de qualquer número de criaturas a até 30 ft. por 8 horas (TR de CAR se involuntária).' },
    { id: 'sp_swift_quiver', name: 'Aljava Veloz', level: 5, school: 'Transmutação', castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '', effect: '2 Atqs Dist. (BA)', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Aljava gera munição infinita não mágica e permite fazer 2 ataques com arma à distância usando sua ação bônus a cada turno.' },
    { id: 'sp_telekinesis', name: 'Telecinésia', level: 5, school: 'Transmutação', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: 'Mover 1.000 lb.', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Move objeto (até 1.000 lb.) ou criatura Enorme ou menor (teste resistido de Conjuração vs FOR) até 30 ft. e a mantém impedida.' },
    { id: 'sp_teleportation_circle', name: 'Círculo de Teletransporte', level: 5, school: 'Conjuração', castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '', effect: 'Portal', notes: 'D: 1 rd • V/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Abre portal por 1 rodada para círculo permanente conhecido no mesmo plano (consome giz e tintas raras de 50 po).' },
    { id: 'sp_tree_stride', name: 'Caminhar em Árvores', level: 5, school: 'Conjuração', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'TP Árvore 500 ft.', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: '1x por turno, gasta 5 ft. de movimento para entrar em uma árvore e sair por outra da mesma espécie a até 500 ft.' },
    { id: 'sp_wall_of_force', name: 'Muralha de Energia', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Barreira Imune', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Cria uma muralha invisível e indestrutível de energia pura em painéis ou domo.' },
    { id: 'sp_wall_of_stone', name: 'Muralha de Pedra', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '', effect: '10 Painéis Pedra', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Cria 10 painéis de pedra (10×10 ft., CA 15, 30 PV/pol); se mantiver concentração pelos 10 min completos, torna-se permanente.' },
    { id: 'sp_control_winds', name: 'Controlar os Ventos', level: 5, school: 'Transmutação', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'FOR', effect: 'Cubo 100 ft.', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Controla ventos em cubo de 100 ft.: Rajadas (desv. ataques à distância), Corrente Descendente (derruba voadores) ou Corrente Ascendente.' },
    { id: 'sp_danse_macabre', name: 'Dança Macabra', level: 5, school: 'Necromancia', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: '5 Mortos-Vivos', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Anima até 5 cadáveres (+2/círculo) como esqueletos ou zumbis com bônus de ataque e dano igual ao seu mod. de conjuração.' },
    { id: 'sp_dawn', name: 'Alvorada', level: 5, school: 'Evocação', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: '4d10 Radiante', notes: 'D: 1m • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Cilindro de luz solar verdadeira (30 ft. de raio, move 60 ft. com ação bônus): TR de CON ou 4d10 radiante (pingente solar 100 po).' },
    { id: 'sp_enervation', name: 'Enervação', level: 5, school: 'Necromancia', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES', effect: '4d8 Necr. + Cura', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'TR de DES (sucesso: 2d8 e encerra; falha: 4d8 necrótico por turno usando sua ação, curando você em metade do dano; +1d8/círculo).' },
    { id: 'sp_far_step', name: 'Passo Distante', level: 5, school: 'Conjuração', castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'TP 60 ft. (BA)', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Teleporta até 60 ft. ao conjurar e pode repetir o teleporte de 60 ft. como ação bônus em cada um dos seus turnos.' },
    { id: 'sp_holy_weapon', name: 'Arma Sagrada', level: 5, school: 'Evocação', castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '', effect: '+2d8 Radiante', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Arma tocada brilha e causa +2d8 radiante; ação bônus encerra a magia em explosão de 30 ft. (TR CON ou 4d8 radiante e cego).' },
    { id: 'sp_immolation', name: 'Imolação', level: 5, school: 'Evocação', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES', effect: '8d6 + 4d6 Fogo', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'TR de DES ou 8d6 fogo e fica em chamas (4d6 fogo no fim de cada turno até passar no TR; se reduzir a 0 PV, vira cinzas).' },
    { id: 'sp_infernal_calling', name: 'Chamado Infernal', level: 5, school: 'Conjuração', castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Diabo (ND 6)', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Invoca 1 diabo de ND até 6 (+1 ND/círculo); exige testes de Carisma para comandá-lo (requer rubi de 999 po).' },
    { id: 'sp_maelstrom', name: 'Voragem', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'FOR', effect: '6d6 Concussão', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Redemoinho de 30 ft. de raio (terreno difícil): iniciar turno na área exige TR de FOR ou 6d6 concussão e puxado 10 ft. ao centro.' },
    { id: 'sp_negative_energy_flood', name: 'Inundação de Energia Negativa', level: 5, school: 'Necromancia', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: '5d12 Necrótico', notes: 'Instantânea • V/M', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'TR de CON ou 5d12 necrótico (se matar, ergue como zumbi). Em morto-vivo, concede metade de 5d12 em PV temporários.' },
    { id: 'sp_skill_empowerment', name: 'Aprimorar Perícia', level: 5, school: 'Transmutação', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Especialização', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Concede Especialização (dobro do bônus de proficiência) em 1 perícia na qual o alvo já seja proficiente.' },
    { id: 'sp_steel_wind_strike', name: 'Golpe do Vento de Aço', level: 5, school: 'Conjuração', castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '', effect: '6d10 Força (×5)', notes: 'Instantânea • S/M*', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Faz até 5 ataques mágicos corpo a corpo contra alvos a até 30 ft. (6d10 força cada) e teleporta para até 5 ft. de um deles.' },
    { id: 'sp_synaptic_static', name: 'Estática Sináptica', level: 5, school: 'Encantamento', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'INT', effect: '8d6 Psíquico', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Esfera de 20 ft.; TR de INT ou 8d6 psíquico e -1d6 em ataques, testes de habilidade e concentração por 1 min (repete TR).' },
    { id: 'sp_transmute_rock', name: 'Transmutar Rocha', level: 5, school: 'Transmutação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'FOR', effect: 'Cubo 40 ft.', notes: 'Até dissipar • V/S/M', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Transforma rocha em lama (terreno difícil, TR FOR ou impedido) ou lama em rocha (TR DES ou preso; 4d8 se cair do teto).' },
    { id: 'sp_wall_of_light', name: 'Muralha de Luz', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON', effect: '4d8 Radiante + Cego', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'XGE', desc: 'Muralha de 60×10×5 ft.: TR CON ou 4d8 radiante e cego; ação dispara raio de 60 ft. (ataque mágico: 4d8 radiante).' },
    { id: 'sp_wrath_of_nature', name: 'Ira da Natureza', level: 5, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES', effect: 'Cubo 60 ft.', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Anima natureza em cubo de 60 ft.: gramíneas (terreno difícil), árvores (4d6 corte), raízes (TR FOR impedido) e pedras (ação bônus: 3d8 concussão).' },
    { id: 'sp_summon_celestial', name: 'Invocar Celestial', level: 5, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'TCE', desc: 'Invoca espírito celestial (Vingador à distância ou Defensor corpo a corpo) que age após seu turno (relicário de 500 po).' },

    // ==========================================
    // 6º CÍRCULO COMPLETO (46 MAGIAS) — PHB / XGE / TCE
    // ==========================================

    { id: 'sp_arcane_gate', name: 'Portal Arcano', level: 6, school: 'Conjuração', castingTime: '1A', range: '500 ft.', hitType: 'none', saveStat: '', effect: '2 Portais (500 ft.)', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Cria 2 portais interligados de 10 ft. de diâmetro; qualquer criatura ou objeto que entrar em um sai pelo outro.' },
    { id: 'sp_blade_barrier', name: 'Barreira de Lâminas', level: 6, school: 'Evocação', castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES', effect: '6d10 Corte', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Muralha de lâminas (100×20×5 ft. ou anel de 60 ft., terreno difícil, 3/4 cobertura): TR de DES ou 6d10 cortante (metade em sucesso).' },
    { id: 'sp_chain_lightning', name: 'Corrente de Relâmpagos', level: 6, school: 'Evocação', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES', effect: '10d8 Elétrico (×4)', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Atinge 1 alvo e salta para até 3 outros a 30 ft. (+1 alvo/círculo): TR de DES ou 10d8 elétrico (metade em sucesso).' },
    { id: 'sp_circle_of_death', name: 'Círculo da Morte', level: 6, school: 'Necromancia', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'CON', effect: '8d6 Necrótico', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Esfera de 60 ft. de raio: TR de CON ou 8d6 necrótico (metade em sucesso; +2d6/círculo; requer pó de pérola negra de 500 po).' },
    { id: 'sp_conjure_fey', name: 'Conjurar Feérico', level: 6, school: 'Conjuração', castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação (ND 6)', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Invoca 1 criatura feérica (ou espírito em forma de besta) de ND até 6 (+1 ND/círculo); fica hostil se perder concentração.' },
    { id: 'sp_contingency', name: 'Contingência', level: 6, school: 'Evocação', castingTime: '10m', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Magia Gatilho', notes: 'D: 10 dias • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Armazena 1 magia de até 5º círculo (1A, alvo pessoal) que dispara automaticamente sob uma condição definida (estátua 1.500 po).' },
    { id: 'sp_create_undead', name: 'Criar Mortos-Vivos', level: 6, school: 'Necromancia', castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '', effect: '3 Carniçais', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Conjura à noite: ergue até 3 carniçais sob seu controle por 24h (escala para lívidos, inumanos ou múmias; 150 po/corpo).' },
    { id: 'sp_disintegrate', name: 'Desintegrar', level: 6, school: 'Transmutação', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES', effect: '10d6+40 Força', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'TR de DES ou 10d6+40 força (+3d6/círculo; 0 em sucesso). Se reduzir a 0 PV, desintegra em pó; destrói Muralha de Energia.' },
    { id: 'sp_drawmijs_instant_summons', name: 'Invocação Instantânea de Drawmij', level: 6, school: 'Conjuração', castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Invocar Objeto', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Marca 1 objeto (até 10 lb.) em uma safira de 1.000 po; esmagar a safira (1A) traz o objeto à sua mão de qualquer plano.' },
    { id: 'sp_eyebite', name: 'Mau-Olhado', level: 6, school: 'Necromancia', castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'SAB', effect: 'Sono / Pânico / Doença', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'A cada turno (1A), mira 1 criatura a 60 ft. (TR SAB): Adormecido (inconsciente), Em Pânico (amedrontado) ou Adoecido (desvantagem).' },
    { id: 'sp_find_the_path', name: 'Encontrar o Caminho', level: 6, school: 'Adivinhação', castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Rota Exata', notes: 'D: 24h • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Indica o caminho físico mais curto e direto até um local fixo familiar no mesmo plano (requer foco de 100 po + objeto do local).' },
    { id: 'sp_flesh_to_stone', name: 'Carne para Pedra', level: 6, school: 'Transmutação', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: 'Impedido → Petrificado', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Alvo faz TR de CON ou fica impedido; 3 falhas no TR de CON o petrificam (permanente se mantiver concentração por 1 min).' },
    { id: 'sp_forbiddance', name: 'Proibição', level: 6, school: 'Abjuração', castingTime: '10m', range: 'Toque', hitType: 'none', saveStat: '', effect: '40.000 ft² / 5d10', notes: 'D: 24h • V/S/M*', concentration: false, ritual: true, upcast: false, source: 'PHB', desc: 'Bloqueia teleporte/viagem planar na área e causa 5d10 radiante/necrótico a tipos escolhidos (celestiais, corruptores, mortos-vivos, etc.; 1.000 po).' },
    { id: 'sp_globe_of_invulnerability', name: 'Globo de Invulnerabilidade', level: 6, school: 'Abjuração', castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '', effect: 'Imune Magias ≤ 5º', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Barreira imóvel de 10 ft. de raio; qualquer magia de 5º círculo ou inferior (+1/círculo) conjurada de fora não afeta nada dentro.' },
    { id: 'sp_guards_and_wards', name: 'Proteger Fortaleza', level: 6, school: 'Abjuração', castingTime: '10m', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Fortaleza 2.500 ft²', notes: 'D: 24h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Protege estrutura com névoa, portas trancadas, teias nas escadas e 1 efeito extra (Luzes, Boca, Névoa Fétida, Lufada ou Sugestão).' },
    { id: 'sp_harm', name: 'Doença Plena', level: 6, school: 'Necromancia', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: '14d6 Necrótico', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'TR de CON ou 14d6 necrótico (metade em sucesso; não reduz abaixo de 1 PV). Em falha, reduz PV máximos pelo dano por 1 hora.' },
    { id: 'sp_heal', name: 'Cura Completa', level: 6, school: 'Evocação', castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '', effect: '70 PV Cura', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Alvo à vista recupera 70 PV (+10 PV/círculo) e encerra cegueira, surdez e quaisquer doenças que o afetem.' },
    { id: 'sp_heroes_feast', name: 'Banquete dos Heróis', level: 6, school: 'Conjuração', castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '', effect: '+2d10 PV Máx. / Imun.', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Para até 12 criaturas (24h): cura doenças/venenos, imune a veneno e medo, vantagem em TR SAB e +2d10 PV máx. (consome 1.000 po).' },
    { id: 'sp_magic_jar', name: 'Recipiente Arcano', level: 6, school: 'Necromancia', castingTime: '1m', range: 'Pessoal', hitType: 'save', saveStat: 'CAR', effect: 'Possessão', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Transfere sua alma para um recipiente (500 po) e permite tentar possuir o corpo de humanoides a até 100 ft. (TR de CAR).' },
    { id: 'sp_mass_suggestion', name: 'Sugestão em Massa', level: 6, school: 'Encantamento', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Até 12 Criaturas', notes: 'D: 24h • V/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Até 12 criaturas que o entendam fazem TR de SAB ou seguem um curso de ação razoável por até 24h (escala até 1 ano).' },
    { id: 'sp_move_earth', name: 'Mover Terra', level: 6, school: 'Transmutação', castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Moldar 40 ft.', notes: 'D: 2h • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Remodela terra, areia ou argila em quadrado de 40 ft. (elevação, trincheiras, pilares) a cada 10 minutos sem causar dano direto.' },
    { id: 'sp_otilukes_freezing_sphere', name: 'Esfera Congelante de Otiluke', level: 6, school: 'Evocação', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'CON', effect: '10d6 Frio', notes: 'Instantânea • V/S/M', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Esfera de 60 ft. de raio: TR de CON ou 10d6 frio (metade em sucesso; +1d6/círculo); congela água em 30 ft. e pode ser guardada por 1 min.' },
    { id: 'sp_ottos_irresistible_dance', name: 'Dança Irresistível de Otto', level: 6, school: 'Encantamento', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB', effect: 'Dança (Sem TR ini.)', notes: 'D: 1m • V', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Alvo dança no lugar sem TR inicial: deslocamento 0, desvantagem em ataques e TR DES, ataques contra ele têm vantagem (usa ação para TR SAB).' },
    { id: 'sp_planar_ally', name: 'Aliado Planar', level: 6, school: 'Conjuração', castingTime: '10m', range: '60 ft.', hitType: 'none', saveStat: '', effect: 'Aliado Extraplanar', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Roga a uma entidade extraplanar que envie um celestial, elemental ou corruptor para auxiliá-lo mediante pagamento ou barganha.' },
    { id: 'sp_programmed_illusion', name: 'Ilusão Programada', level: 6, school: 'Ilusão', castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Ilusão 30 ft.', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria ilusão (cubo de 30 ft., som e imagem) que ativa por até 5 min quando um gatilho ocorre (requer pó de jade de 25 po).' },
    { id: 'sp_sunbeam', name: 'Raio Solar', level: 6, school: 'Evocação', castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'CON', effect: '6d8 Radiante + Cego', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Linha de 60×5 ft. repetível com sua ação: TR de CON ou 6d8 radiante e cego (metade em sucesso; mortos-vivos/limos têm desvantagem).' },
    { id: 'sp_transport_via_plants', name: 'Teletransporte por Árvores', level: 6, school: 'Conjuração', castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '', effect: 'Portal Vegetal', notes: 'D: 1 rd • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Liga 1 planta Grande+ a outra planta vista/tocada no mesmo plano; qualquer criatura pode atravessar gastando 5 ft. de movimento.' },
    { id: 'sp_true_seeing', name: 'Visão da Verdade', level: 6, school: 'Adivinhação', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Visão Verd. 120 ft.', notes: 'D: 1h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Concede Visão Verdadeira 120 ft.: enxerga na escuridão mágica, vê invisível, portas secretas, formas reais e o Plano Etéreo (25 po).' },
    { id: 'sp_wall_of_ice', name: 'Muralha de Gelo', level: 6, school: 'Evocação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES', effect: '10d6 Frio / 5d6', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Cria 10 painéis de gelo (CA 12, 30 PV): TR DES ou 10d6 frio ao surgir; atravessar seção quebrada exige TR CON ou 5d6 frio (+2d6/círculo).' },
    { id: 'sp_wall_of_thorns', name: 'Muralha de Espinhos', level: 6, school: 'Conjuração', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES', effect: '7d8 Perf. / Corte', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Muralha de 60×10×5 ft. (4 ft. mov./1 ft.): TR DES ou 7d8 perfurante ao surgir; atravessar exige TR DES ou 7d8 corte (+1d8/círculo).' },
    { id: 'sp_wind_walk', name: 'Caminhar no Vento', level: 6, school: 'Transmutação', castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '', effect: 'Voo 300 ft. (×10)', notes: 'D: 8h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Você e até 10 criaturas viram nuvens com voo de 300 ft. e resistência a dano não mágico (só podem usar Disparada enquanto nuvem).' },
    { id: 'sp_word_of_recall', name: 'Palavra de Recordação', level: 6, school: 'Conjuração', castingTime: '1A', range: '5 ft.', hitType: 'none', saveStat: '', effect: 'TP Santuário (×5)', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Teleporta instantaneamente você e até 5 criaturas voluntárias a 5 ft. para um santuário previamente consagrado.' },
    { id: 'sp_bones_of_the_earth', name: 'Ossos da Terra', level: 6, school: 'Transmutação', castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES', effect: '6 Pilares / 6d6 Conc.', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: true, source: 'XGE', desc: 'Ergue até 6 pilares de pedra (5×30 ft., CA 5, 30 PV; +2 pilares/círculo); esmagar criatura contra teto causa 6d6 concussão (TR DES).' },
    { id: 'sp_create_homunculus', name: 'Criar Homúnculo', level: 6, school: 'Transmutação', castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Homúnculo', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Cria homúnculo leal com vínculo telepático (você sofre 2d4 perfurante; requer adaga com joias de 1.000 po).' },
    { id: 'sp_druid_grove', name: 'Bosque Druídico', level: 6, school: 'Abjuração', castingTime: '10m', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Cubo 90 ft.', notes: 'D: 24h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Protege área natural com névoa densa, vegetação restritiva, 4 árvores guardiãs animadas e 1 efeito extra (Lufada, Crescer Espinhos ou Muralha de Vento).' },
    { id: 'sp_investiture_of_flame', name: 'Investidura das Chamas', level: 6, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'DES', effect: 'Imune Fogo / 4d8', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Imune a fogo, resist. frio, aura 5 ft. (1d10 fogo) e ação para linha de 15×5 ft. (TR DES ou 4d8 fogo, metade em sucesso).' },
    { id: 'sp_investiture_of_ice', name: 'Investidura do Gelo', level: 6, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'CON', effect: 'Imune Frio / 4d6', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Imune a frio, resist. fogo, ignora terreno difícil de gelo e ação para cone de 15 ft. (TR CON ou 4d6 frio e metade do deslocamento).' },
    { id: 'sp_investiture_of_stone', name: 'Investidura da Pedra', level: 6, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'DES', effect: 'Resist. Físico / Queda', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Resistência a dano físico não mágico, atravessa pedra/terra sólida e ação para tremor de 15 ft. (TR DES ou cai no chão).' },
    { id: 'sp_investiture_of_wind', name: 'Investidura do Vento', level: 6, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'CON', effect: 'Voo 60 ft. / 2d10', notes: 'D: 10m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Voo 60 ft., ataques à distância contra você têm desvantagem e ação para cubo de 15 ft. a 60 ft. (TR CON ou 2d10 concussão e empurra 10 ft.).' },
    { id: 'sp_mental_prison', name: 'Prisão Mental', level: 6, school: 'Ilusão', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'INT', effect: '5d10 + 10d10 Psíquico', notes: 'D: 1m • S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'TR de INT ou 5d10 psíquico e fica preso em ilusão (impedido); se sair ou atravessar a cela, sofre 10d10 psíquico e a magia acaba.' },
    { id: 'sp_primordial_ward', name: 'Proteção Primordial', level: 6, school: 'Abjuração', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Resist. Elemental', notes: 'D: 1m • V/S', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Resistência a ácido, frio, fogo, elétrico e trovão; reação ao sofrer um desses danos troca a magia por imunidade a ele até o fim do próximo turno.' },
    { id: 'sp_scatter', name: 'Dispersar', level: 6, school: 'Conjuração', castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB', effect: 'TP 5 Criaturas (120 ft.)', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Teleporta até 5 criaturas à vista (TR SAB se involuntária) para espaços desocupados visíveis no solo a até 120 ft.' },
    { id: 'sp_soul_cage', name: 'Jaula da Alma', level: 6, school: 'Necromancia', castingTime: '1R', range: '60 ft.', hitType: 'none', saveStat: '', effect: '6 Usos de Alma', notes: 'D: 8h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Reação quando humanoide morre a 60 ft.: prende alma em gaiola de prata (100 po) para até 6 usos (curar 2d8, perguntar, vantagem ou ver local).' },
    { id: 'sp_tensers_transformation', name: 'Transformação de Tenser', level: 6, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '50 PV Temp. / +2d12', notes: 'D: 10m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Ganha 50 PV temp., vantagem em ataques com arma (+2d12 força), Ataque Extra e proficiência em armas/armaduras/TR FOR e CON (não conjura).' },
    { id: 'sp_summon_fiend', name: 'Invocar Corruptor', level: 6, school: 'Conjuração', castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação', notes: 'D: 1h • V/S/M*', concentration: true, ritual: false, upcast: true, source: 'TCE', desc: 'Invoca espírito corruptor (Demônio, Diabo ou Yugoloth) que age após seu turno e escala com o círculo gasto (frasco de sangue 600 po).' },
    { id: 'sp_tashas_otherworldly_guise', name: 'Disfarce Extraplanar de Tasha', level: 6, school: 'Transmutação', castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '', effect: '+2 CA / Voo 40 ft. / 2 Atq', notes: 'D: 1m • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'TCE', desc: 'Forma Celestial ou Infernal: imunidade a 2 danos + 1 condição, voo 40 ft., +2 CA, usa mod. conjuração em armas e Ataque Extra (objeto 500 po).' },

    // ==========================================
    // 7º CÍRCULO COMPLETO (25 MAGIAS) — PHB / XGE / TCE
    // ==========================================

    { id: 'sp_conjure_celestial', name: 'Conjurar Celestial', level: 7, school: 'Conjuração', castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '', effect: 'Invocação (ND 4)', notes: 'D: 1h • V/S', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Invoca 1 celestial de ND até 4 (ND 5 no 9º círculo) que obedece seus comandos verbais e age no próprio turno.' },
    { id: 'sp_delayed_blast_fireball', name: 'Bola de Fogo Controlável', level: 7, school: 'Evocação', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES', effect: '12d6+ Fogo', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: true, source: 'PHB', desc: 'Esfera de 20 ft. acumula +1d6 fogo por turno mantido (base 12d6, +1d6/círculo); TR de DES (metade em sucesso).' },
    { id: 'sp_divine_word', name: 'Palavra Divina', level: 7, school: 'Evocação', castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'CAR', effect: 'Efeito por PV / Banir', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Criaturas à escolha fazem TR de CAR: ≤50 PV surdo, ≤40 cego, ≤30 atordoado, ≤20 morre instantaneamente; extraplanares são banidos.' },
    { id: 'sp_etherealness', name: 'Forma Etérea', level: 7, school: 'Transmutação', castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '', effect: 'Plano Etéreo', notes: 'D: 8h • V/S', concentration: false, ritual: false, upcast: true, source: 'PHB', desc: 'Entra no Plano Etéreo por 8h, movendo-se em qualquer direção e atravessando objetos sólidos (+3 criaturas voluntárias/círculo).' },
    { id: 'sp_finger_of_death', name: 'Dedo da Morte', level: 7, school: 'Necromancia', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: '7d8+30 Necrótico', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'TR de CON ou 7d8+30 necrótico (metade em sucesso); humanoide morto por esta magia ergue-se como zumbi sob seu controle permanente.' },
    { id: 'sp_fire_storm', name: 'Tempestade de Fogo', level: 7, school: 'Evocação', castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES', effect: '7d10 Fogo', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria até 10 cubos contíguos de 10 ft. de chamas: TR de DES ou 7d10 fogo (metade em sucesso); pode poupar plantas.' },
    { id: 'sp_forcecage', name: 'Prisão de Energia', level: 7, school: 'Evocação', castingTime: '1A', range: '100 ft.', hitType: 'none', saveStat: '', effect: 'Jaula / Caixa Imune', notes: 'D: 1h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria prisão invisível indestrutível (jaula 20 ft. ou caixa 10 ft.) sem TR; teleporte para fora exige TR de CAR (pó de rubi 1.500 po).' },
    { id: 'sp_mirage_arcane', name: 'Miragem Arcana', level: 7, school: 'Ilusão', castingTime: '10m', range: 'Visão', hitType: 'none', saveStat: '', effect: 'Terreno 1 mi²', notes: 'D: 10 dias • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Altera aparência, som, cheiro e sensação tátil de terreno em até 1 milha quadrada (inclui estruturas e terreno difícil reais ao toque).' },
    { id: 'sp_mordenkainens_magnificent_mansion', name: 'Mansão Magnífica de Mordenkainen', level: 7, school: 'Conjuração', castingTime: '1m', range: '300 ft.', hitType: 'none', saveStat: '', effect: 'Mansão Extra', notes: 'D: 24h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria portal para mansão extradimensional luxuosa com 100 servos invisíveis e banquete para 100 pessoas (foco de 15 po).' },
    { id: 'sp_mordenkainens_sword', name: 'Espada de Mordenkainen', level: 7, school: 'Evocação', castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: '', effect: '3d10 Força', notes: 'D: 1m • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Invoca espada espectral (ataque mágico corpo a corpo: 3d10 força); ação bônus move 20 ft. e ataca novamente (miniatura 250 po).' },
    { id: 'sp_plane_shift', name: 'Viagem Planar', level: 7, school: 'Conjuração', castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: 'CAR', effect: 'Outro Plano (×8)', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Transporta você e até 8 criaturas voluntárias a outro plano, ou bane 1 alvo (ataque mágico + TR CAR; diapasão de 250 po).' },
    { id: 'sp_prismatic_spray', name: 'Rajada Prismática', level: 7, school: 'Evocação', castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'DES', effect: '10d6 Aleatório (1d8)', notes: 'Instantânea • V/S', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cone de 60 ft. com 8 raios coloridos aleatórios (1d8): fogo, ácido, elétrico, veneno, frio, impedido/petrificado, cego/banido ou 2 raios.' },
    { id: 'sp_project_image', name: 'Projetar Imagem', level: 7, school: 'Ilusão', castingTime: '1A', range: '500 mi', hitType: 'none', saveStat: '', effect: 'Cópia Ilusória', notes: 'D: 1 dia • V/S/M*', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Cria cópia ilusória sua em local visto a até 500 milhas; pode ver, ouvir e falar através dela (requer réplica sua de 5 po).' },
    { id: 'sp_regenerate', name: 'Regeneração', level: 7, school: 'Transmutação', castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '', effect: '4d8+15 + 1 PV/rd', notes: 'D: 1h • V/S/M', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Alvo recupera 4d8+15 PV na hora, +1 PV no início de cada turno por 1 hora, e regenera membros decepados em 2 minutos.' },
    { id: 'sp_resurrection', name: 'Ressurreição', level: 7, school: 'Necromancia', castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Ressurreição (100 anos)', notes: 'Instantânea • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Revive com PV máximos criatura morta há até 1 século (exceto velhice), restaurando membros e curando doenças/venenos (diamante 1.000 po).' },
    { id: 'sp_reverse_gravity', name: 'Inverter a Gravidade', level: 7, school: 'Transmutação', castingTime: '1A', range: '100 ft.', hitType: 'save', saveStat: 'DES', effect: 'Cilindro 50×100 ft.', notes: 'D: 1m • V/S/M', concentration: true, ritual: false, upcast: false, source: 'PHB', desc: 'Inverte a gravidade no cilindro: criaturas e objetos soltos caem 100 ft. para cima (TR de DES para se agarrar a algo fixo).' },
    { id: 'sp_sequester', name: 'Isolamento', level: 7, school: 'Transmutação', castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Estase / Invisível', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Torna criatura voluntária ou objeto invisível, imune a adivinhação e em animação suspensa até condição definida (consome 5.000 po).' },
    { id: 'sp_simulacrum', name: 'Simulacro', level: 7, school: 'Ilusão', castingTime: '12h', range: 'Toque', hitType: 'none', saveStat: '', effect: 'Clone (½ PV)', notes: 'Até dissipar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Cria duplicata de neve/gelo de 1 besta ou humanoide com metade dos PV máximos e todas as habilidades, mas sem recuperar espaços (rubi 1.500 po).' },
    { id: 'sp_symbol', name: 'Símbolo', level: 7, school: 'Abjuração', castingTime: '1m', range: 'Toque', hitType: 'save', saveStat: 'CON', effect: 'Glifo 60 ft.', notes: 'Até disparar • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Inscreve glifo que dispara em esfera de 60 ft.: Morte (10d10 necr.), Discórdia, Medo, Desesperança, Insanidade, Dor, Sono ou Atordoar (1.000 po).' },
    { id: 'sp_teleport', name: 'Teletransporte', level: 7, school: 'Conjuração', castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '', effect: 'TP Global (×8)', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'PHB', desc: 'Teleporta você e até 8 criaturas voluntárias para qualquer destino no mesmo plano (precisão depende da familiaridade na tabela d100).' },
    { id: 'sp_crown_of_stars', name: 'Coroa de Estrelas', level: 7, school: 'Evocação', castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '', effect: '4d12 Radiante (×7)', notes: 'D: 1h • V/S', concentration: false, ritual: false, upcast: true, source: 'XGE', desc: 'Cria 7 motes estelares (+2/círculo) que iluminam; ação bônus dispara 1 mote a até 120 ft. (ataque mágico: 4d12 radiante).' },
    { id: 'sp_power_word_pain', name: 'Palavra de Poder: Dor', level: 7, school: 'Encantamento', castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON', effect: 'Dor (≤100 PV)', notes: 'Instantânea • V', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Se o alvo tiver 100 PV ou menos (sem TR inicial): deslocamento 10 ft., desv. em ataques/testes/TR (exceto CON) e TR CON para conjurar.' },
    { id: 'sp_temple_of_the_gods', name: 'Templo dos Deuses', level: 7, school: 'Conjuração', castingTime: '1h', range: '120 ft.', hitType: 'none', saveStat: '', effect: 'Templo 120 ft.', notes: 'D: 24h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'XGE', desc: 'Conjura templo sagrado com proteção contra adivinhação, bônus de cura (+mod. SAB) e bloqueio a tipos escolhidos (permanente em 1 ano; 5 po).' },
    { id: 'sp_whirlwind', name: 'Turbilhão', level: 7, school: 'Evocação', castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'DES', effect: '10d6 Conc. / Impedido', notes: 'D: 1m • V/M', concentration: true, ritual: false, upcast: false, source: 'XGE', desc: 'Cilindro de 10×30 ft. (move 30 ft. com ação): TR DES ou 10d6 concussão e TR FOR ou fica impedido e erguido no ar.' },
    { id: 'sp_dream_of_the_blue_veil', name: 'Sonho do Véu Azul', level: 7, school: 'Conjuração', castingTime: '10m', range: '20 ft.', hitType: 'none', saveStat: '', effect: 'Viagem Multiverso', notes: 'D: 6h • V/S/M*', concentration: false, ritual: false, upcast: false, source: 'TCE', desc: 'Você e até 8 criaturas voluntárias adormecem por 6h e acordam em outro mundo do Plano Material (requer item ou criatura daquele mundo).' },
    
    // ==========================================
    // 8º CÍRCULO COMPLETO (22 MAGIAS) — PHB / XGE
    // ==========================================

    {
        id: 'sp_animal_shapes', name: 'Formas Animais', level: 8, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Transformação (×N)', notes: 'D: 24h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Transforma qualquer número de criaturas voluntárias à vista em bestas de ND ≤ 4 (Grande ou menor); ação nos turnos seguintes permite mudar as formas.'
    },
    {
        id: 'sp_antimagic_field', name: 'Campo Antimagia', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Esfera Antimagia', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera invisível de 10 ft. de raio ao seu redor onde toda magia e itens mágicos são suprimidos e invocações desaparecem temporariamente.'
    },
    {
        id: 'sp_antipathy_sympathy', name: 'Antipatia/Simpatia', level: 8, school: 'Encantamento',
        castingTime: '1h', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Atrair ou Repelir', notes: 'D: 10 dias • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Encanta objeto/local (até 200 ft.) para repelir (amedrontado) ou atrair um tipo de criatura escolhido a até 60 ft. (TR de SAB).'
    },
    {
        id: 'sp_clone', name: 'Clone', level: 8, school: 'Necromancia',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Corpo Reserva', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cultiva cópia inerte de 1 criatura viva (matura em 120 dias); ao morrer, a alma transfere para o clone (diamante 1.000 po + recipiente 2.000 po).'
    },
    {
        id: 'sp_control_weather', name: 'Controlar o Clima', level: 8, school: 'Transmutação',
        castingTime: '10m', range: 'Pessoal (5 mi)', hitType: 'none', saveStat: '',
        effect: 'Clima (5 milhas)', notes: 'D: 8h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Altera gradualmente precipitação, temperatura e vento em raio de 5 milhas ao ar livre (muda 1 estágio a cada 1d4×10 minutos).'
    },
    {
        id: 'sp_demiplane', name: 'Semiplano', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Sala 30 ft. Extra', notes: 'D: 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria porta sombria para um semiplano vazio de 30×30×30 ft. (novo ou já conhecido); quando a magia acaba, a porta desaparece.'
    },
    {
        id: 'sp_dominate_monster', name: 'Dominar Monstro', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Dominado', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Qualquer criatura à vista faz TR de SAB (vantagem em combate) ou fica sob seu controle telepático; repete TR ao sofrer dano (8h no 9º círculo).'
    },
    {
        id: 'sp_earthquake', name: 'Terremoto', level: 8, school: 'Evocação',
        castingTime: '1A', range: '500 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Raio 100 ft. / 50 Estr.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Tremor intenso em 100 ft.: terreno difícil, TR DES ou cai no chão, TR CON para concentração, abre fissuras e causa 50 de dano/turno em estruturas.'
    },
    {
        id: 'sp_feeblemind', name: 'Enfraquecer Intelecto', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'INT',
        effect: '4d6 Psíquico / INT 1', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Causa 4d6 psíquico e exige TR de INT: em falha, INT e CAR do alvo viram 1 (não conjura, não usa itens mágicos nem fala; repete TR a cada 30 dias).'
    },
    {
        id: 'sp_glibness', name: 'Loquacidade', level: 8, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Mín. 15 em CAR', notes: 'D: 1h • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Pode substituir qualquer rolagem de d20 em testes de Carisma por 15; magias que detectam mentiras indicam que você diz a verdade.'
    },
    {
        id: 'sp_holy_aura', name: 'Aura Sagrada', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'CON',
        effect: 'Vant. TR / Desv. Atq', notes: 'D: 1m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Aliados a 30 ft. têm vantagem em todos os TR e ataques contra eles têm desvantagem; corruptor/morto-vivo que acertar faz TR CON ou fica cego (relicário 1.000 po).'
    },
    {
        id: 'sp_incendiary_cloud', name: 'Nuvem Incendiária', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '10d8 Fogo', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera de 20 ft. de fumaça e brasas (escuridão pesada, afasta-se 10 ft./turno): TR de DES ou 10d8 fogo (metade em sucesso).'
    },
    {
        id: 'sp_maze', name: 'Labirinto', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Banir (Sem TR)', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Bane 1 criatura à vista para um labirinto extradimensional sem TR; ela precisa usar sua ação para passar em teste de INT CD 20 para escapar.'
    },
    {
        id: 'sp_mind_blank', name: 'Limpar a Mente', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Psíquico/Adiv.', notes: 'D: 24h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo fica imune a dano psíquico, leitura de mentes/emoções, magias de adivinhação e condição enfeitiçado por 24 horas (bloqueia até Desejo).'
    },
    {
        id: 'sp_power_word_stun', name: 'Palavra de Poder: Atordoar', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Atordoado (≤150 PV)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Se o alvo tiver 150 PV ou menos, fica atordoado sem TR inicial; repete TR de CON no fim de cada turno para encerrar o efeito.'
    },
    {
        id: 'sp_sunburst', name: 'Explosão Solar', level: 8, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'CON',
        effect: '12d6 Radiante + Cego', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera de 60 ft. de luz solar brilhante: TR de CON ou 12d6 radiante e cego por 1 min (metade em sucesso; mortos-vivos/limos têm desv.; dissipa escuridão).'
    },
    {
        id: 'sp_telepathy', name: 'Telepatia', level: 8, school: 'Evocação',
        castingTime: '1A', range: 'Ilimitado', hitType: 'none', saveStat: '',
        effect: 'Elo Mental 24h', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Cria vínculo telepático com 1 criatura voluntária familiar no mesmo plano, permitindo trocar palavras, imagens e sensações instantaneamente.'
    },
    {
        id: 'sp_tsunami', name: 'Tsunami', level: 8, school: 'Conjuração',
        castingTime: '1m', range: 'Visão', hitType: 'save', saveStat: 'FOR',
        effect: '6d10 Concussão', notes: 'D: 6 rd • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Muralha de água (300×300×50 ft.) avança 50 ft./turno: TR de FOR ou 6d10 concussão (reduz 1d10/rodada) e arrasta criaturas dentro dela.'
    },
    {
        id: 'sp_abi_dalzims_horrid_wilting', name: 'Murchar Horrível de Abi-Dalzim', level: 8, school: 'Necromancia',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'CON',
        effect: '12d8 Necrótico', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cubo de 30 ft.: TR de CON ou 12d8 necrótico (metade em sucesso; sem efeito em constructos/mortos-vivos; plantas e elementais de água têm desvantagem).'
    },
    {
        id: 'sp_illusory_dragon', name: 'Dragão Ilusório', level: 8, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'INT',
        effect: '7d6 Elem. / Medo', notes: 'D: 1m • S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Cria dragão Enorme tangível (voo 60 ft., aura de medo TR SAB); ação bônus move e dispara sopro de 60 ft. (TR INT ou 7d6 do elemento escolhido).'
    },
    {
        id: 'sp_maddening_darkness', name: 'Escuridão Enlouquecedora', level: 8, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '8d8 Psíquico', notes: 'D: 10m • V/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Esfera de 60 ft. de escuridão mágica cheia de sussurros; criaturas que iniciam o turno na área fazem TR de SAB ou sofrem 8d8 psíquico (metade em sucesso).'
    },
    {
        id: 'sp_mighty_fortress', name: 'Fortaleza Poderosa', level: 8, school: 'Conjuração',
        castingTime: '1m', range: '1 milha', hitType: 'none', saveStat: '',
        effect: 'Forte 120 ft. (7 dias)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Ergue fortaleza de pedra (120×120 ft.) com 4 torres, 100 servos invisíveis e comida para 100 pessoas (permanente se conjurada toda semana por 1 ano; 500 po).'
    },

    // ==========================================
    // 9º CÍRCULO COMPLETO (20 MAGIAS) — PHB / XGE / TCE
    // ==========================================
    
    {
        id: 'sp_astral_projection', name: 'Projeção Astral', level: 9, school: 'Necromancia',
        castingTime: '1h', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Plano Astral (×8)', notes: 'Especial • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Projeta sua alma e a de até 8 criaturas voluntárias no Plano Astral, deixando os corpos em animação suspensa (consome 1.100 po por criatura).'
    },
    {
        id: 'sp_foresight', name: 'Sexto Sentido', level: 9, school: 'Adivinhação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Vant. Geral / Desv. Inim.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo não pode ser surpreendido, tem vantagem em ataques, testes de habilidade e TR, e todos os ataques contra ele têm desvantagem por 8 horas.'
    },
    {
        id: 'sp_gate', name: 'Portal', level: 9, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Portal Planar', notes: 'D: 1m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Abre portal de 5 a 20 ft. para outro plano de existência; pode pronunciar o nome de uma criatura específica para puxá-la pelo portal (diamante 5.000 po).'
    },
    {
        id: 'sp_imprisonment', name: 'Aprisionamento', level: 9, school: 'Abjuração',
        castingTime: '1m', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Prisão Eterna', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'TR de SAB ou aprisiona o alvo indefinidamente (Enterramento, Acorrentamento, Prisão Protegida, Cárcere Miniatura ou Sono; 500 po por DV).'
    },
    {
        id: 'sp_mass_heal', name: 'Cura Completa em Massa', level: 9, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '700 PV Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Distribui até 700 pontos de vida de cura entre quaisquer criaturas à vista no alcance, curando também doenças, cegueira e surdez.'
    },
    {
        id: 'sp_meteor_swarm', name: 'Chuva de Meteoros', level: 9, school: 'Evocação',
        castingTime: '1A', range: '1 milha', hitType: 'save', saveStat: 'DES',
        effect: '20d6 Fogo + 20d6 Conc.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: '4 meteoros atingem pontos distintos (esferas de 40 ft. de raio): TR de DES ou 20d6 fogo + 20d6 concussão (metade em sucesso; não acumula sobreposição).'
    },
    {
        id: 'sp_power_word_heal', name: 'Palavra de Poder: Curar', level: 9, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Cura Total + Cond.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Alvo recupera todos os PV máximos, encerra enfeitiçado, amedrontado, paralisado e atordoado, e pode usar reação para se levantar se estiver caído.'
    },
    {
        id: 'sp_power_word_kill', name: 'Palavra de Poder: Matar', level: 9, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Morte (≤100 PV)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Se a criatura escolhida tiver 100 pontos de vida atuais ou menos, ela morre instantaneamente sem teste de resistência.'
    },
    {
        id: 'sp_prismatic_wall', name: 'Muralha Prismática', level: 9, school: 'Abjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '7 Camadas (10d6+)', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Muralha de 90×30 ft. (ou esfera de 30 ft.) com 7 camadas coloridas; atravessar sofre 10d6 de cada cor (fogo, ácido, elétrico, veneno, frio), impedido/petrificado e banimento.'
    },
    {
        id: 'sp_shapechange', name: 'Alterar Forma', level: 9, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Qualquer Criatura', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Assume a forma de qualquer criatura vista (exceto constructo/morto-vivo) de ND igual ou inferior ao seu nível, mantendo seus traços de classe (diadema 1.500 po).'
    },
    {
        id: 'sp_storm_of_vengeance', name: 'Tempestade da Vingança', level: 9, school: 'Conjuração',
        castingTime: '1A', range: 'Visão', hitType: 'save', saveStat: 'CON',
        effect: 'Raio 360 ft. (10 rd)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Tempestade colossal com efeitos crescentes por rodada: 2d6 trovão e surdo (rd 1), 1d6 ácido (rd 2), 6 raios de 10d6 elétrico (rd 3), 2d6 concussão (rd 4) e 1d6 frio (rd 5-10).'
    },
    {
        id: 'sp_time_stop', name: 'Parar o Tempo', level: 9, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d4+1 Turnos Extras', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'O tempo para para todos exceto você: realiza 1d4+1 turnos seguidos (encerra imediatamente se uma ação afetar outra criatura ou objeto carregado por ela).'
    },
    {
        id: 'sp_true_polymorph', name: 'Metamorfose Verdadeira', level: 9, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Transformação Perm.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Transforma criatura em criatura (ND ≤ nível/ND), criatura em objeto ou objeto em criatura (ND ≤ 9). Se mantiver concentração por 1 hora, dura até ser dissipada.'
    },
    {
        id: 'sp_true_resurrection', name: 'Ressurreição Verdadeira', level: 9, school: 'Necromancia',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Ressurreição (200 anos)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Revive com PV máximos criatura morta há até 200 anos (exceto velhice), criando até um novo corpo se não houver restos mortais (diamantes de 25.000 po).'
    },
    {
        id: 'sp_weird', name: 'Encarnação Fantasmagórica', level: 9, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '4d10 Psíquico (Esf. 30 ft.)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Esfera de 30 ft.: criaturas fazem TR de SAB ou ficam amedrontadas sofrendo 4d10 psíquico no fim de cada turno até passar no TR.'
    },
    {
        id: 'sp_wish', name: 'Desejo', level: 9, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Alterar Realidade', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Duplica qualquer magia de 8º círculo ou inferior sem componentes, ou altera a realidade (efeitos além de duplicar causam estresse e 33% de chance de perder Desejo).'
    },
    {
        id: 'sp_invulnerability', name: 'Invulnerabilidade', level: 9, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Imune a Todo Dano', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Você fica completamente imune a todos os tipos de dano até o fim da magia (consome peça de adamante de 500 po).'
    },
    {
        id: 'sp_mass_polymorph', name: 'Metamorfose em Massa', level: 9, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Transformar (×10)', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Transforma até 10 criaturas à vista (TR SAB se involuntária) em bestas de ND igual ou inferior à metade do nível/ND de cada alvo.'
    },
    {
        id: 'sp_psychic_scream', name: 'Grito Psíquico', level: 9, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'INT',
        effect: '14d6 Psíquico + Atord.', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Até 10 criaturas (INT > 2) fazem TR de INT ou sofrem 14d6 psíquico e ficam atordoadas (repetem TR no fim do turno; se zerar PV, a cabeça explode).'
    },
    {
        id: 'sp_blade_of_disaster', name: 'Lâmina do Desastre', level: 9, school: 'Conjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '4d12 Força (Crit 18-20)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'TCE',
        desc: 'Cria fenda planar que faz 2 ataques mágicos corpo a corpo ao conjurar e com ação bônus (4d12 força; crítico em 18–20 causando 12d12 força; atravessa barreiras).'
    },
];