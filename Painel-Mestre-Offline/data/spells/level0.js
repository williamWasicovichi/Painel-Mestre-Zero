// ==========================================
// 0º CÍRCULO (TRUQUES) — 44 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_0 = [
    {
        id: 'sp_friends', name: 'Amizade', level: 0, school: 'Encantamento',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Vantagem CAR', notes: 'D: 1m • S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: S, M (uma pequena quantidade de maquiagem aplicada no rosto durante a conjuração).\n\nPela duração, você tem vantagem em todos os testes de Carisma direcionados a uma criatura à sua escolha que não seja hostil a você. Quando a magia termina, a criatura percebe que você usou magia para influenciar o humor dela e torna-se hostil a você. Uma criatura propensa à violência pode atacá-lo; outras podem buscar retribuição de outras maneiras (a critério do Mestre), dependendo da natureza da interação.'
    },
    {
        id: 'sp_true_strike', name: 'Ataque Certeiro', level: 0, school: 'Adivinhação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Vantagem Atq', notes: 'D: 1 rd • S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: S.\n\nVocê estende a mão e aponta o dedo para um alvo dentro do alcance. Sua magia lhe concede uma breve percepção das defesas do alvo. No seu próximo turno, você ganha vantagem na sua primeira jogada de ataque contra o alvo, desde que esta magia não tenha terminado.'
    },
    {
        id: 'sp_lightning_lure', name: 'Atração Elétrica', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: '1d8 Elétrico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: V.\n\nVocê cria um chicote de energia elétrica que açoita uma criatura à sua escolha que você possa ver a até 15 ft. de você. O alvo deve ser bem-sucedido em um teste de resistência de Força ou será puxado até 10 ft. em linha reta em sua direção e, então, sofrerá 1d8 de dano elétrico se terminar a até 5 ft. de você.\n\nEm Níveis Superiores: O dano desta magia aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_toll_the_dead', name: 'Badalar dos Mortos', level: 0, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '1d8 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê aponta para uma criatura que possa ver dentro do alcance e o som de um sino dolente ecoa ao redor dela por um instante. O alvo deve ser bem-sucedido em um teste de resistência de Sabedoria ou sofrerá 1d8 de dano necrótico. Se o alvo estiver abaixo do seu máximo de pontos de vida, ele sofre 1d12 de dano necrótico em vez disso.\n\nEm Níveis Superiores: O dano aumenta em um dado quando você alcança o 5º nível (2d8 ou 2d12), 11º nível (3d8 ou 3d12) e 17º nível (4d8 ou 4d12).'
    },
    {
        id: 'sp_shillelagh', name: 'Bordão Místico', level: 0, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d8 Conc. Mág.', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (visco, uma folha de trevo e uma clava ou bordão).\n\nA madeira de uma clava ou bordão que você esteja segurando é imbuída com o poder da natureza. Pela duração, você pode usar seu atributo de conjuração em vez de Força para as jogadas de ataque e dano de ataques corpo a corpo usando essa arma, e o dado de dano da arma torna-se um d8. A arma também passa a contar como mágica, caso já não seja. A magia termina se você conjurá-la novamente ou se soltar a arma.'
    },
    {
        id: 'sp_sacred_flame', name: 'Chama Sagrada', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d8 Radiante', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma radiância semelhante a chamas desce sobre uma criatura que você possa ver dentro do alcance. O alvo deve ser bem-sucedido em um teste de resistência de Destreza ou sofrerá 1d8 de dano radiante. O alvo não recebe nenhum benefício de cobertura para este teste de resistência.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_thorn_whip', name: 'Chicote de Espinhos', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '',
        effect: '1d6 Perf.', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (o caule de uma planta com espinhos).\n\nVocê cria um longo chicote de vinhas coberto de espinhos que açoita uma criatura dentro do alcance ao seu comando. Faça um ataque mágico corpo a corpo contra o alvo. Se acertar, a criatura sofre 1d6 de dano perfurante e, se for de tamanho Grande ou menor, você pode puxá-la até 10 ft. mais perto de você.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_frostbite', name: 'Congelamento', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Frio', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê faz com que uma geada entorpecente se forme sobre uma criatura que você possa ver dentro do alcance. O alvo deve fazer um teste de resistência de Constituição. Se falhar, sofre 1d6 de dano de frio e tem desvantagem na próxima jogada de ataque com arma que fizer antes do fim do próximo turno dele.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_mending', name: 'Consertar', level: 0, school: 'Transmutação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Reparo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (duas pedras-ímã).\n\nEsta magia repara uma única quebra ou rasgo em um objeto que você tocar, como um elo partido de corrente, duas metades de uma chave quebrada, uma capa rasgada ou um odre furado. Desde que a quebra ou rasgo não seja maior que 30 cm (1 ft.) em qualquer dimensão, você o conserta sem deixar vestígios do dano anterior.\n\nEsta magia pode reparar fisicamente um item mágico ou constructo, mas não pode restaurar a magia de tal objeto.'
    },
    {
        id: 'sp_control_flames', name: 'Controlar Chamas', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Fogo', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê escolhe uma chama não mágica que possa ver dentro do alcance e que caiba em um cubo de 5 ft. Você pode afetá-la de uma das seguintes maneiras:\n• Expande instantaneamente a chama em 5 ft. em uma direção, desde que haja madeira ou outro combustível no novo local.\n• Extingue instantaneamente as chamas dentro do cubo.\n• Dobra ou reduz pela metade a área de luz plena e penumbra emitida pela chama, muda sua cor, ou ambos (dura 1 hora).\n• Faz com que formas simples — como a silhueta vaga de uma criatura, objeto ou local — apareçam nas chamas e se animem conforme você dirigir (dura 1 hora).\n\nSe conjurar esta magia várias vezes, você pode manter até três efeitos não instantâneos ativos simultaneamente e pode encerrar qualquer um deles com uma ação.'
    },
    {
        id: 'sp_produce_flame', name: 'Criar Chamas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '1d8 Fogo', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma chama tremeluzente aparece na sua mão. Ela permanece ali pela duração e não fere você nem seu equipamento. A chama emite luz plena em um raio de 10 ft. e penumbra por mais 10 ft. A magia termina se você encerrá-la com uma ação ou conjurá-la novamente.\n\nVocê também pode atacar com a chama, embora fazê-lo encerre a magia. Ao conjurá-la, ou como uma ação em um turno posterior, você pode arremessar a chama contra uma criatura a até 30 ft. de você. Faça um ataque mágico à distância. Se acertar, o alvo sofre 1d8 de dano de fogo.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_create_bonfire', name: 'Criar Fogueira', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d8 Fogo', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê cria uma fogueira no chão que possa ver dentro do alcance. Até a magia terminar, a fogueira mágica preenche um cubo de 5 ft. Qualquer criatura no espaço da fogueira quando você a conjura deve ser bem-sucedida em um teste de resistência de Destreza ou sofrerá 1d8 de dano de fogo. Uma criatura também deve fazer esse teste quando entrar no espaço da fogueira pela primeira vez em um turno ou terminar o turno lá.\n\nA fogueira incendeia objetos inflamáveis em sua área que não estejam sendo vestidos ou carregados.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_druidcraft', name: 'Druidismo', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nSussurrando aos espíritos da natureza, você cria um dos seguintes efeitos dentro do alcance:\n• Cria um pequeno efeito sensorial inofensivo que prevê como estará o clima no seu local pelas próximas 24 horas (como um globo dourado para céu limpo, uma nuvem para chuva ou flocos de neve). O efeito persiste por 1 rodada.\n• Faz instantaneamente uma flor desabrochar, uma vagem se abrir ou um broto de folha florescer.\n• Cria um efeito sensorial instantâneo e inofensivo, como folhas caindo, uma brisa suave, o som de um pequeno animal ou o odor fraco de um gambá, cabendo em um cubo de 5 ft.\n• Acende ou apaga instantaneamente uma vela, uma tocha ou uma pequena fogueira.'
    },
    {
        id: 'sp_acid_splash', name: 'Espirro Ácido', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Ácido', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê arremessa uma bolha de ácido. Escolha uma criatura que possa ver dentro do alcance, ou duas criaturas que possa ver dentro do alcance que estejam a até 5 ft. uma da outra. Um alvo deve ser bem-sucedido em um teste de resistência de Destreza ou sofrerá 1d6 de dano de ácido.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_spare_the_dying', name: 'Estabilizar', level: 0, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Estabiliza', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura viva que esteja com 0 pontos de vida. A criatura torna-se estável. Esta magia não tem efeito sobre mortos-vivos ou constructos.'
    },
    {
        id: 'sp_thunderclap', name: 'Estalo Trovejante', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Trovão', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê cria uma explosão de som trovejante que pode ser ouvida a até 100 ft. de distância. Cada criatura além de você dentro do alcance (5 ft.) deve ser bem-sucedida em um teste de resistência de Constituição ou sofrerá 1d6 de dano de trovão.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_mind_sliver', name: 'Estilhaço Mental', level: 0, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'INT',
        effect: '1d6 Psíquico', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: V.\n\nVocê crava um espinho desorientador de energia psíquica na mente de uma criatura que possa ver dentro do alcance. O alvo deve ser bem-sucedido em um teste de resistência de Inteligência ou sofrerá 1d6 de dano psíquico e deverá rolar 1d4 e subtrair o número obtido do próximo teste de resistência que fizer antes do fim do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_sword_burst', name: 'Explosão de Espadas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Força', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: V.\n\nVocê cria um círculo momentâneo de lâminas espectrais que varrem ao seu redor. Todas as outras criaturas a até 5 ft. de você devem ser bem-sucedidas em um teste de resistência de Destreza ou sofrerão 1d6 de dano de força.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_dancing_lights', name: 'Globos de Luz', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Luz', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de fósforo ou madeira de olmo, ou um vaga-lume).\n\nVocê cria até quatro luzes do tamanho de tochas dentro do alcance, fazendo-as parecer tochas, lanternas ou orbes brilhantes que flutuam no ar pela duração. Você também pode combinar as quatro luzes em uma forma humanoide vagamente brilhante de tamanho Médio. Independentemente da forma escolhida, cada luz emite penumbra em um raio de 10 ft.\n\nComo uma ação bônus no seu turno, você pode mover as luzes até 60 ft. para um novo local dentro do alcance. Uma luz deve permanecer a até 20 ft. de outra luz criada por esta magia, e ela se apaga se sair do alcance da magia.'
    },
    {
        id: 'sp_minor_illusion', name: 'Ilusão Menor', level: 0, school: 'Ilusão',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão', notes: 'D: 1m • S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: S, M (um pouco de lã).\n\nVocê cria um som ou a imagem de um objeto dentro do alcance que dura pela duração. A ilusão também termina se você a encerrar com uma ação ou conjurar esta magia novamente.\n\n• Som: seu volume pode variar de um sussurro a um grito. Pode ser sua voz, a voz de outra pessoa, o rugido de um leão, batidas de tambor ou qualquer outro som. O som pode continuar ininterrupto pela duração ou ocorrer em momentos distintos.\n• Imagem: deve ser de um objeto (como uma cadeira, pegadas de lama ou um pequeno baú) e não pode ser maior que um cubo de 5 ft. A imagem não pode criar som, luz, cheiro ou qualquer outro efeito sensorial. A interação física revela que é uma ilusão, pois objetos atravessam-na.\n\nSe uma criatura usar sua ação para examinar o som ou a imagem, ela pode determinar que se trata de uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra sua CD de magia. Se discernir a ilusão, ela torna-se tênue para aquela criatura.'
    },
    {
        id: 'sp_infestation', name: 'Infestação', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Veneno', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma pulga viva).\n\nVocê faz com que uma nuvem de ácaros, pulgas e outros parasitas apareça momentaneamente sobre uma criatura que possa ver dentro do alcance. O alvo deve ser bem-sucedido em um teste de resistência de Constituição ou sofrerá 1d6 de dano de veneno e se moverá 5 ft. em uma direção aleatória (role 1d4: 1 = Norte, 2 = Sul, 3 = Leste, 4 = Oeste), caso consiga se mover e seu deslocamento seja de pelo menos 5 ft. Esse movimento não provoca ataques de oportunidade e, se a direção rolada estiver bloqueada, o alvo não se move.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_green_flame_blade', name: 'Lâmina da Chama Verde', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'attack', saveStat: '',
        effect: 'Fogo Extra', notes: 'Instantânea • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: S, M (uma arma corpo a corpo que valha pelo menos 1 pp).\n\nVocê brande a arma usada na conjuração e faz um ataque corpo a corpo com ela contra uma criatura a até 5 ft. de você. Em um acerto, o alvo sofre os efeitos normais do ataque com a arma, e você pode fazer com que fogo verde salte do alvo para uma criatura diferente à sua escolha que possa ver a até 5 ft. dele. A segunda criatura sofre dano de fogo igual ao seu modificador de atributo de conjuração.\n\nEm Níveis Superiores: No 5º nível, o ataque corpo a corpo causa +1d8 de dano de fogo extra ao alvo e o dano de fogo na segunda criatura aumenta para 1d8 + seu modificador de conjuração. Ambas as rolagens aumentam em +1d8 no 11º nível (2d8 / 2d8 + mod.) e no 17º nível (3d8 / 3d8 + mod.).'
    },
    {
        id: 'sp_booming_blade', name: 'Lâmina Estrondosa', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'attack', saveStat: '',
        effect: '1d8 Trovão', notes: 'D: 1 rd • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: S, M (uma arma corpo a corpo que valha pelo menos 1 pp).\n\nVocê brande a arma usada na conjuração e faz um ataque corpo a corpo com ela contra uma criatura a até 5 ft. de você. Em um acerto, o alvo sofre os efeitos normais do ataque com a arma e fica envolto em energia trovejante até o início do seu próximo turno. Se o alvo se mover voluntariamente 5 ft. ou mais antes disso, sofre 1d8 de dano de trovão e a magia termina.\n\nEm Níveis Superiores: No 5º nível, o ataque corpo a corpo causa +1d8 de dano de trovão extra ao alvo ao acertar, e o dano se ele se mover sobe para 2d8. Ambas as rolagens aumentam em +1d8 no 11º nível (2d8 / 3d8) e no 17º nível (3d8 / 4d8).'
    },
    {
        id: 'sp_gust', name: 'Lufada', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Empurrão 5 ft.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê manipula o ar e o força a criar um dos seguintes efeitos em um ponto que possa ver dentro do alcance:\n• Uma criatura Média ou menor à sua escolha deve ser bem-sucedida em um teste de resistência de Força ou será empurrada até 5 ft. para longe de você.\n• Você cria uma pequena rajada de ar capaz de mover um objeto que não esteja sendo segurado ou carregado e que não pese mais de 5 lb. O objeto é empurrado até 10 ft. para longe de você, sem força suficiente para causar dano.\n• Você cria um efeito sensorial inofensivo usando ar, como fazer folhas farfalharem, fechar janelas com o vento ou ondular roupas em uma brisa.'
    },
    {
        id: 'sp_light', name: 'Luz', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Luz 20/40 ft.', notes: 'D: 1h • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, M (um vaga-lume ou musgo fosforescente).\n\nVocê toca um objeto que não seja maior que 10 ft. em qualquer dimensão. Até a magia terminar, o objeto emite luz plena em um raio de 20 ft. e penumbra por mais 20 ft. A luz pode ter a cor que você desejar. Cobrir completamente o objeto com algo opaco bloqueia a luz. A magia termina se você conjurá-la novamente ou a encerrar com uma ação.\n\nSe você mirar um objeto segurado ou vestido por uma criatura hostil, essa criatura deve ser bem-sucedida em um teste de resistência de Destreza para evitar a magia.'
    },
    {
        id: 'sp_mage_hand', name: 'Mãos Mágicas', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma mão espectral flutuante aparece em um ponto à sua escolha dentro do alcance. A mão permanece pela duração ou até você encerrá-la com uma ação. Ela desaparece se ficar a mais de 30 ft. de você ou se você conjurar esta magia novamente.\n\nVocê pode usar sua ação para controlar a mão: pode manipular um objeto, abrir uma porta ou recipiente destrancado, guardar ou retirar um item de um recipiente aberto ou despejar o conteúdo de um frasco. Você pode mover a mão até 30 ft. cada vez que a usar.\n\nA mão não pode atacar, ativar itens mágicos ou carregar mais de 10 lb. (5 kg).'
    },
    {
        id: 'sp_message', name: 'Mensagem', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno pedaço de fio de cobre).\n\nVocê aponta o dedo para uma criatura dentro do alcance e sussurra uma mensagem. O alvo (e somente o alvo) ouve a mensagem e pode responder em um sussurro que apenas você pode ouvir.\n\nVocê pode conjurar esta magia através de objetos sólidos se estiver familiarizado com o alvo e souber que ele está além da barreira. Silêncio mágico, 1 ft. de pedra, 1 polegada de metal comum, uma fina folha de chumbo ou 3 ft. de madeira bloqueiam a magia. A magia não precisa seguir uma linha reta e pode contornar cantos ou passar por aberturas.'
    },
    {
        id: 'sp_shape_water', name: 'Moldar Água', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Água', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê escolhe uma área de água que possa ver dentro do alcance e que caiba em um cubo de 5 ft. Você a manipula de uma das seguintes maneiras:\n• Move instantaneamente ou altera o fluxo da água em até 5 ft. em qualquer direção (sem força suficiente para causar dano).\n• Faz a água assumir formas simples e se animar conforme você dirigir (dura 1 hora).\n• Altera a cor ou opacidade da água uniformemente (dura 1 hora).\n• Congela a água, desde que não haja nenhuma criatura dentro dela. A água descongela após 1 hora.\n\nSe conjurar esta magia várias vezes, você pode manter até dois efeitos não instantâneos ativos simultaneamente e encerrar qualquer um deles com uma ação.'
    },
    {
        id: 'sp_mold_earth', name: 'Moldar Terra', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Manipular Terra', notes: 'Instantânea / 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê escolhe uma porção de terra ou pedra que possa ver dentro do alcance e que caiba em um cubo de 5 ft. Você a manipula de uma das seguintes maneiras:\n• Se mirar uma área de terra solta, pode escavá-la instantaneamente, movê-la pelo solo e depositá-la a até 5 ft. de distância (sem força suficiente para causar dano).\n• Faz formas, cores ou ambos aparecerem na terra ou pedra, soletrando palavras, criando imagens ou moldando padrões (dura 1 hora).\n• Se a terra ou pedra estiver no chão, você pode torná-la terreno difícil — ou transformar terreno difícil em terreno normal (dura 1 hora).\n\nSe conjurar esta magia várias vezes, você pode manter até dois efeitos não instantâneos ativos simultaneamente e encerrar qualquer um deles com uma ação.'
    },
    {
        id: 'sp_guidance', name: 'Orientação', level: 0, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura voluntária. Uma vez antes de a magia terminar, o alvo pode rolar 1d4 e adicionar o número obtido a um teste de habilidade à escolha dele. Ele pode rolar o dado antes ou depois de fazer o teste de habilidade. Em seguida, a magia termina.'
    },
    {
        id: 'sp_word_of_radiance', name: 'Palavra de Radiância', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (5 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '1d6 Radiante', notes: 'Instantânea • V/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, M (um símbolo sagrado).\n\nVocê profere uma palavra divina e uma radiância ardente irrompe de você. Cada criatura à sua escolha que você possa ver dentro do alcance (5 ft.) deve ser bem-sucedida em um teste de resistência de Constituição ou sofrerá 1d6 de dano radiante.\n\nEm Níveis Superiores: O dano aumenta em 1d6 quando você alcança o 5º nível (2d6), 11º nível (3d6) e 17º nível (4d6).'
    },
    {
        id: 'sp_magic_stone', name: 'Pedra Mágica', level: 0, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '1d6 Conc. Mág.', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê toca de uma a três pedrinhas e as imbui com magia. Você ou outra pessoa pode fazer um ataque mágico à distância com uma das pedras arremessando-a (alcance de 60 ft.) ou disparando-a com uma funda. Se outra criatura atacar com a pedra, ela ainda usa seu modificador de atributo de conjuração para a jogada de ataque.\n\nEm um acerto, o alvo sofre dano de concussão igual a 1d6 + seu modificador de atributo de conjuração. Acertando ou errando, a magia termina naquela pedra. Se você conjurar esta magia novamente, ela termina precocemente nas pedras ainda afetadas.'
    },
    {
        id: 'sp_prestidigitation', name: 'Prestidigitação', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: até 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEsta magia é um truque mágico menor usado por aprendizes para praticar. Você cria um dos seguintes efeitos mágicos dentro do alcance:\n• Cria um efeito sensorial instantâneo e inofensivo, como uma chuva de faíscas, um sopro de vento, notas musicais suaves ou um odor estranho.\n• Acende ou apaga instantaneamente uma vela, tocha ou pequena fogueira.\n• Limpa ou suja instantaneamente um objeto não maior que 1 pé cúbico.\n• Esfria, aquece ou dá sabor a até 1 pé cúbico de matéria não viva por 1 hora.\n• Faz uma cor, pequena marca ou símbolo aparecer em um objeto ou superfície por 1 hora.\n• Cria uma bugiganga não mágica ou imagem ilusória que caiba na sua mão e dura até o fim do seu próximo turno.\n\nVocê pode manter até três efeitos não instantâneos ativos por vez e encerrar qualquer um deles com uma ação.'
    },
    {
        id: 'sp_blade_ward', name: 'Proteção contra Lâminas', level: 0, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Resist. Físico', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê estende a mão e traça um símbolo de proteção no ar. Até o fim do seu próximo turno, você tem resistência contra dano de concussão, cortante e perfurante causado por ataques com armas.'
    },
    {
        id: 'sp_fire_bolt', name: 'Raio de Fogo', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d10 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê arremessa um dardo de fogo contra uma criatura ou objeto dentro do alcance. Faça um ataque mágico à distância contra o alvo. Se acertar, o alvo sofre 1d10 de dano de fogo. Um objeto inflamável atingido por esta magia incendeia se não estiver sendo vestido ou carregado.\n\nEm Níveis Superiores: O dano aumenta em 1d10 quando você alcança o 5º nível (2d10), 11º nível (3d10) e 17º nível (4d10).'
    },
    {
        id: 'sp_ray_of_frost', name: 'Raio de Gelo', level: 0, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Frio', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm raio frígido de luz azul-esbranquiçada dispara em direção a uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Se acertar, ele sofre 1d8 de dano de frio e seu deslocamento é reduzido em 10 ft. até o início do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_poison_spray', name: 'Rajada de Veneno', level: 0, school: 'Conjuração',
        castingTime: '1A', range: '10 ft.', hitType: 'save', saveStat: 'CON',
        effect: '1d12 Veneno', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê estende a mão em direção a uma criatura que possa ver dentro do alcance e projeta uma lufada de gás nocivo da palma da mão. A criatura deve ser bem-sucedida em um teste de resistência de Constituição ou sofrerá 1d12 de dano de veneno.\n\nEm Níveis Superiores: O dano aumenta em 1d12 quando você alcança o 5º nível (2d12), 11º nível (3d12) e 17º nível (4d12).'
    },
    {
        id: 'sp_eldritch_blast', name: 'Rajada Mística', level: 0, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d10 Força', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm feixe de energia crepitante dispara em direção a uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Se acertar, o alvo sofre 1d10 de dano de força.\n\nEm Níveis Superiores: A magia cria mais de um feixe quando você alcança níveis maiores: dois feixes no 5º nível, três feixes no 11º nível e quatro feixes no 17º nível. Você pode direcionar os feixes para o mesmo alvo ou para alvos diferentes, fazendo uma jogada de ataque separada para cada feixe.'
    },
    {
        id: 'sp_resistance', name: 'Resistência', level: 0, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um manto em miniatura).\n\nVocê toca uma criatura voluntária. Uma vez antes de a magia terminar, o alvo pode rolar 1d4 e adicionar o número obtido a um teste de resistência à escolha dele. Ele pode rolar o dado antes ou depois de fazer o teste de resistência. Em seguida, a magia termina.'
    },
    {
        id: 'sp_primal_savagery', name: 'Selvageria Primordial', level: 0, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '1d10 Ácido', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê canaliza magia primal para fazer seus dentes ou unhas se alongarem e afiarem, prontos para um ataque corrosivo. Faça um ataque mágico corpo a corpo contra uma criatura a até 5 ft. de você. Se acertar, o alvo sofre 1d10 de dano de ácido. Após realizar o ataque, seus dentes ou unhas voltam ao normal.\n\nEm Níveis Superiores: O dano aumenta em 1d10 quando você alcança o 5º nível (2d10), 11º nível (3d10) e 17º nível (4d10).'
    },
    {
        id: 'sp_thaumaturgy', name: 'Taumaturgia', level: 0, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Utilidade', notes: 'D: até 1m • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê manifesta uma maravilha menor, um sinal de poder sobrenatural dentro do alcance. Você cria um dos seguintes efeitos mágicos:\n• Sua voz ressoa até três vezes mais alto que o normal por 1 minuto.\n• Faz chamas tremeluzirem, brilharem, diminuírem ou mudarem de cor por 1 minuto.\n• Causa tremores inofensivos no solo por 1 minuto.\n• Cria um som instantâneo que se origina de um ponto à sua escolha dentro do alcance, como um trovão, o grasnar de um corvo ou sussurros sinistros.\n• Faz instantaneamente uma porta ou janela destrancada escancarar-se ou bater com força.\n• Altera a aparência dos seus olhos por 1 minuto.\n\nSe conjurar esta magia várias vezes, você pode manter até três efeitos de 1 minuto ativos por vez e encerrar qualquer um deles com uma ação.'
    },
    {
        id: 'sp_chill_touch', name: 'Toque Arrepiante', level: 0, school: 'Necromancia',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Necrótico', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria uma mão esquelética fantasmagórica no espaço de uma criatura dentro do alcance. Faça um ataque mágico à distância contra ela para envolvê-la com o frio da sepultura. Se acertar, o alvo sofre 1d8 de dano necrótico e não pode recuperar pontos de vida até o início do seu próximo turno. Até lá, a mão permanece agarrada ao alvo.\n\nSe você acertar um alvo morto-vivo, ele também tem desvantagem nas jogadas de ataque contra você até o fim do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_shocking_grasp', name: 'Toque Chocante', level: 0, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '1d8 Elétrico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nRelâmpagos saltam da sua mão para eletrocutar uma criatura que você tentar tocar. Faça um ataque mágico corpo a corpo contra o alvo. Você tem vantagem na jogada de ataque se o alvo estiver vestindo uma armadura feita de metal. Se acertar, o alvo sofre 1d8 de dano elétrico e não pode realizar reações até o início do próximo turno dele.\n\nEm Níveis Superiores: O dano aumenta em 1d8 quando você alcança o 5º nível (2d8), 11º nível (3d8) e 17º nível (4d8).'
    },
    {
        id: 'sp_vicious_mockery', name: 'Zombaria Perversa', level: 0, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '1d4 Psíquico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê libera uma enxurrada de insultos entrelaçados com encantamentos sutis contra uma criatura que possa ver dentro do alcance. Se o alvo puder ouvi-lo (embora não precise entendê-lo), ele deve ser bem-sucedido em um teste de resistência de Sabedoria ou sofrerá 1d4 de dano psíquico e terá desvantagem na próxima jogada de ataque que fizer antes do fim do próximo turno dele.\n\nEm Níveis Superiores: O dano aumenta em 1d4 quando você alcança o 5º nível (2d4), 11º nível (3d4) e 17º nível (4d4).'
    }
];