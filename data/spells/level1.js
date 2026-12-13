// ==========================================
// 1º CÍRCULO — 73 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_1 = [
    {
        id: 'sp_absorb_elements', name: 'Absorver Elementos', level: 1, school: 'Abjuração',
        castingTime: '1R', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d6 Elemental', notes: 'D: 1 rd • S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: S.\nGatilho: Reação ao sofrer dano de ácido, frio, fogo, elétrico ou trovão.\n\nA magia captura parte da energia recebida, reduzindo o efeito sobre você e armazenando-a para seu próximo ataque corpo a corpo. Você tem resistência ao tipo de dano que ativou a magia até o início do seu próximo turno. Além disso, na primeira vez em que acertar um ataque corpo a corpo no seu próximo turno, o alvo sofre 1d6 de dano extra do mesmo tipo, e a magia termina.\n\nEm Níveis Superiores: O dano extra aumenta em 1d6 para cada nível de espaço de magia acima do 1º.'
    },
    {
        id: 'sp_alarm', name: 'Alarme', level: 1, school: 'Abjuração',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Alerta', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno sino e um pedaço de fio de prata fino).\n\nVocê prepara um alarme contra invasões indesejadas. Escolha uma porta, janela ou área dentro do alcance que não seja maior que um cubo de 20 ft. Até a magia terminar, o alarme alerta você sempre que uma criatura Miúda ou maior tocar ou entrar na área protegida. Ao conjurar, você pode designar criaturas que não disparam o alarme e escolher se ele é mental ou audível:\n• Alarme Mental: alerta você com um toque na mente se estiver a até 1 milha da área protegida, acordando você caso esteja dormindo.\n• Alarme Audível: produz o som de uma sineta por 10 segundos a até 60 ft.'
    },
    {
        id: 'sp_animal_friendship', name: 'Amizade Animal', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de comida).\n\nEsta magia permite convencer uma besta de que você não representa ameaça. Escolha uma besta que possa ver dentro do alcance. Ela deve vê-lo e ouvi-lo. Se a Inteligência da besta for 4 ou maior, a magia falha. Caso contrário, a besta deve ser bem-sucedida em um teste de resistência de Sabedoria ou ficará enfeitiçada por você pela duração. Se você ou um de seus companheiros ferir o alvo, a magia termina.\n\nEm Níveis Superiores: Você pode afetar uma besta adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_grease', name: 'Área Escorregadia', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Caído', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de banha de porco ou manteiga).\n\nGordura escorregadia cobre o chão em um quadrado de 10 ft. centrado em um ponto dentro do alcance, tornando-o terreno difícil pela duração.\n\nQuando a gordura surge, cada criatura de pé na área deve ser bem-sucedida em um teste de resistência de Destreza ou cairá no chão (caída). Uma criatura que entrar na área ou terminar seu turno lá também deve passar em um teste de resistência de Destreza ou cairá no chão.'
    },
    {
        id: 'sp_mage_armor', name: 'Armadura Arcana', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'CA 13 + DES', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de couro curado).\n\nVocê toca uma criatura voluntária que não esteja vestindo armadura, e uma força mágica protetora a envolve até o fim da magia. A CA base do alvo torna-se 13 + seu modificador de Destreza. A magia termina se o alvo vestir uma armadura ou se você encerrá-la com uma ação.'
    },
    {
        id: 'sp_armor_of_agathys', name: 'Armadura de Agathys', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '5 PV Temp.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um copo de água).\n\nUma força mágica protetora envolve você, manifestando-se como uma geada espectral que cobre você e seu equipamento. Você ganha 5 pontos de vida temporários pela duração. Se uma criatura acertar você com um ataque corpo a corpo enquanto você tiver esses pontos de vida temporários, a criatura sofre 5 de dano de frio.\n\nEm Níveis Superiores: Tanto os pontos de vida temporários quanto o dano de frio aumentam em 5 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_bless', name: 'Bênção', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Buff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um borrifo de água benta).\n\nVocê abençoa até três criaturas à sua escolha dentro do alcance. Sempre que um alvo fizer uma jogada de ataque ou um teste de resistência antes de a magia terminar, ele pode rolar 1d4 e somar o resultado à jogada de ataque ou ao teste de resistência.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_goodberry', name: 'Bom Fruto', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '10× 1 PV', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um ramo de visco).\n\nAté dez frutos surgem na sua mão e ficam imbuídos de magia pela duração. Uma criatura pode usar sua ação para comer um fruto. Comer um fruto restaura 1 ponto de vida e fornece nutrição suficiente para sustentar uma criatura por um dia inteiro.\n\nOs frutos perdem sua potência se não forem consumidos dentro de 24 horas após a conjuração desta magia.'
    },
    {
        id: 'sp_arms_of_hadar', name: 'Braços de Hadar', level: 1, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: '2d6 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê invoca o poder de Hadar, a Fome Sombria. Tentáculos de energia sombria irrompem de você e golpeiam todas as criaturas a até 10 ft. de você. Cada criatura na área deve fazer um teste de resistência de Força. Em caso de falha, o alvo sofre 2d6 de dano necrótico e não pode realizar reações até o próximo turno dele. Em caso de sucesso, sofre metade do dano e não sofre outro efeito.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_hex', name: 'Bruxaria', level: 1, school: 'Encantamento',
        castingTime: '1BA', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Necrótico', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (o olho petrificado de um tritão).\n\nVocê lança uma maldição sobre uma criatura que possa ver dentro do alcance. Até a magia terminar, você causa 1d6 de dano necrótico extra ao alvo sempre que acertá-lo com um ataque. Além disso, escolha um atributo ao conjurar a magia: o alvo tem desvantagem em testes de habilidade feitos com o atributo escolhido.\n\nSe o alvo cair a 0 pontos de vida antes de a magia terminar, você pode usar uma ação bônus em um turno subsequente seu para amaldiçoar uma nova criatura. Uma magia Remover Maldição conjurada no alvo encerra esta magia precocemente.\n\nEm Níveis Superiores: Usando um espaço de 3º ou 4º círculo, você pode manter a concentração por até 8 horas. Usando um espaço de 5º círculo ou superior, por até 24 horas.'
    },
    {
        id: 'sp_catapult', name: 'Catapulta', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Concussão', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: S.\n\nEscolha um objeto que pese entre 1 e 5 lb. dentro do alcance que não esteja sendo vestido ou carregado. O objeto voa em linha reta por até 90 ft. em uma direção à sua escolha antes de cair no chão, parando antes se atingir uma superfície sólida. Se o objeto atingir uma criatura, ela deve fazer um teste de resistência de Destreza. Em caso de falha, o objeto atinge o alvo e para de se mover. Quando o objeto atinge algo, tanto ele quanto o que foi atingido sofrem 3d8 de dano de concussão.\n\nEm Níveis Superiores: O peso máximo do objeto aumenta em 5 lb. e o dano aumenta em 1d8 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_cause_fear', name: 'Causar Medo', level: 1, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Amedrontado', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V.\n\nVocê desperta o senso de mortalidade em uma criatura que possa ver dentro do alcance. Um constructo ou morto-vivo é imune a este efeito. O alvo deve ser bem-sucedido em um teste de resistência de Sabedoria ou ficará amedrontado por você até a magia terminar. O alvo amedrontado pode repetir o teste de resistência no fim de cada um dos turnos dele, encerrando o efeito em si mesmo em caso de sucesso.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 1º. As criaturas devem estar a até 30 ft. umas das outras quando você as mirar.'
    },
    {
        id: 'sp_ceremony', name: 'Cerimônia', level: 1, school: 'Abjuração',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Ritual Sagrado', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (pó de prata no valor de 25 po, consumido pela magia).\n\nVocê realiza uma cerimônia religiosa especial. Escolha uma das opções abaixo (o alvo deve permanecer a até 10 ft. durante toda a conjuração):\n• Expiação: toca uma criatura voluntária cujo alinhamento mudou e faz um teste de Sabedoria (Intuição) CD 20; em sucesso, restaura o alinhamento original.\n• Abençoar Água: toca um frasco de água e o transforma em água benta.\n• Maioridade: toca um humanoide jovem adulto; pelas próximas 24 horas, ele pode somar 1d4 em qualquer teste de habilidade (apenas 1x na vida).\n• Dedicação: toca um humanoide devoto à sua divindade; pelas próximas 24 horas, ele pode somar 1d4 em qualquer teste de resistência (apenas 1x na vida).\n• Rito Fúnebre: toca um cadáver; pelos próximos 7 dias, o alvo não pode se tornar morto-vivo exceto pela magia Desejo.\n• Casamento: toca humanoides adultos que desejam se unir; pelos próximos 7 dias, ambos ganham +2 de bônus na CA enquanto estiverem a até 30 ft. um do outro (só pode ser recebido novamente se ficar viúvo).'
    },
    {
        id: 'sp_command', name: 'Comando', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Controle', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê profere um comando de uma única palavra para uma criatura que possa ver dentro do alcance. O alvo deve ser bem-sucedido em um teste de resistência de Sabedoria ou seguirá o comando no próximo turno dele. A magia não tem efeito se o alvo for morto-vivo, não entender seu idioma ou se o comando for diretamente nocivo a ele.\n\nComandos comuns:\n• Aproximar-se: move-se em sua direção pelo caminho mais curto e encerra o turno ao chegar a 5 ft.\n• Largar: solta tudo o que estiver segurando e encerra o turno.\n• Fugir: gasta o turno se afastando de você pelo meio mais rápido disponível.\n• Cair: cai no chão (caído) e encerra o turno.\n• Parar: não se move e não realiza nenhuma ação.\n\nEm Níveis Superiores: Você pode afetar uma criatura adicional para cada nível de espaço acima do 1º (todas a até 30 ft. umas das outras).'
    },
    {
        id: 'sp_comprehend_languages', name: 'Compreender Idiomas', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Idiomas', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de fuligem e sal).\n\nPela duração, você entende o significado literal de qualquer idioma falado que ouvir. Você também entende qualquer idioma escrito que vir, mas precisa estar tocando a superfície onde as palavras estão escritas. Leva cerca de 1 minuto para ler uma página de texto.\n\nEsta magia não decodifica mensagens secretas em um texto nem glifos, como um sigilo arcano, que não façam parte de um idioma escrito.'
    },
    {
        id: 'sp_entangle', name: 'Constrição', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Impedido', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nErvas daninhas e vinhas retorcidas brotam do solo em um quadrado de 20 ft. a partir de um ponto dentro do alcance. Pela duração, essas plantas tornam o chão na área terreno difícil.\n\nUma criatura na área quando você conjura a magia deve ser bem-sucedida em um teste de resistência de Força ou ficará impedida pelas plantas até a magia terminar. Uma criatura impedida pelas plantas pode usar sua ação para fazer um teste de Força contra sua CD de magia; em caso de sucesso, ela se liberta. Quando a magia termina, as plantas conjuradas murcham.'
    },
    {
        id: 'sp_find_familiar', name: 'Convocar Familiar', level: 1, school: 'Conjuração',
        castingTime: '1h', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Familiar', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (10 po de carvão, incenso e ervas que devem ser queimados em um braseiro de latão, consumidos pela magia).\n\nVocê ganha os serviços de um familiar, um espírito que assume uma forma animal à sua escolha (morcego, gato, caranguejo, sapo, falcão, lagarto, polvo, coruja, cobra venenosa, peixe, rato, corvo, cavalo-marinho, aranha ou doninha). Ele possui as estatísticas da forma escolhida, mas é celestial, feérico ou corruptor em vez de besta.\n\nSeu familiar age de forma independente, mas sempre obedece aos seus comandos. Em combate, rola iniciativa própria, mas não pode atacar (pode realizar outras ações normalmente). Enquanto estiver a até 100 ft., você pode se comunicar telepaticamente e, como uma ação, enxergar e ouvir através dos sentidos dele até seu próximo turno (ficando cego e surdo aos próprios sentidos). Como uma ação, você pode dispensá-lo para um bolsão dimensional ou fazê-lo reaparecer a até 30 ft. de você.\n\nAlém disso, quando você conjura uma magia com alcance de Toque, seu familiar pode entregá-la usando a reação dele se estiver a até 100 ft. de você. Você só pode ter um familiar por vez.'
    },
    {
        id: 'sp_create_or_destroy_water', name: 'Criar ou Destruir Água', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '10 Galões', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de água para criar ou alguns grãos de areia para destruir).\n\nVocê cria ou destrói água:\n• Criar Água: cria até 10 galões de água limpa dentro do alcance em um recipiente aberto. Alternativamente, a água cai como chuva em um cubo de 30 ft., extinguindo chamas expostas na área.\n• Destruir Água: destrói até 10 galões de água em um recipiente aberto dentro do alcance. Alternativamente, destrói névoa em um cubo de 30 ft. dentro do alcance.\n\nEm Níveis Superiores: Você cria ou destrói 10 galões adicionais de água, ou o tamanho do cubo aumenta em 5 ft., para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_cure_wounds', name: 'Curar Ferimentos', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '1d8 Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma criatura que você tocar recupera uma quantidade de pontos de vida igual a 1d8 + seu modificador de atributo de conjuração. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nEm Níveis Superiores: A cura aumenta em 1d8 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_wrathful_smite', name: 'Destruição Colérica', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: '+1d6 Psíquico', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque corpo a corpo com arma durante a duração desta magia, seu ataque causa 1d6 de dano psíquico extra. Além disso, se o alvo for uma criatura, ele deve fazer um teste de resistência de Sabedoria ou ficará amedrontado por você até a magia terminar. Como uma ação, a criatura pode fazer um teste de Sabedoria contra sua CD de magia para encerrar o efeito.'
    },
    {
        id: 'sp_searing_smite', name: 'Destruição Lancinante', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'CON',
        effect: '+1d6 Fogo', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque corpo a corpo com arma durante a duração da magia, sua arma brilha em chamas e o ataque causa 1d6 de dano de fogo extra ao alvo, incendiando-o. No início de cada um dos turnos dele até a magia terminar, o alvo deve fazer um teste de resistência de Constituição. Em falha, sofre 1d6 de dano de fogo; em sucesso, a magia termina. Se o alvo ou uma criatura a até 5 ft. usar uma ação para apagar as chamas, ou se outro efeito as extinguir, a magia termina.\n\nEm Níveis Superiores: O dano extra inicial do ataque aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_thunderous_smite', name: 'Destruição Trovejante', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'FOR',
        effect: '+2d6 Trovão', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nNa primeira vez que você acertar um ataque corpo a corpo com arma durante a duração desta magia, sua arma ressoa com um trovão audível a até 300 ft. de distância e o ataque causa 2d6 de dano de trovão extra ao alvo. Além disso, se o alvo for uma criatura, ele deve ser bem-sucedido em um teste de resistência de Força ou será empurrado 10 ft. para longe de você e cairá no chão (caído).'
    },
    {
        id: 'sp_detect_magic', name: 'Detectar Magia', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção', notes: 'D: 10m • V/S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nPela duração, você sente a presença de magia a até 30 ft. de você. Se sentir magia dessa forma, você pode usar sua ação para ver uma aura tênue ao redor de qualquer criatura ou objeto visível na área que porte magia, descobrindo também sua escola de magia, se houver.\n\nA magia pode penetrar a maioria das barreiras, mas é bloqueada por 1 ft. de pedra, 1 polegada de metal comum, uma fina folha de chumbo ou 3 ft. de madeira ou terra.'
    },
    {
        id: 'sp_detect_evil_and_good', name: 'Detectar o Bem e o Mal', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção 30 ft.', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nPela duração, você sabe se há uma aberração, celestial, elemental, feérico, corruptor ou morto-vivo a até 30 ft. de você, bem como onde a criatura está localizada. Da mesma forma, você sabe se há um local ou objeto a até 30 ft. que tenha sido consagrado ou profanado magicamente.\n\nA magia pode penetrar a maioria das barreiras, mas é bloqueada por 1 ft. de pedra, 1 polegada de metal comum, uma fina folha de chumbo ou 3 ft. de madeira ou terra.'
    },
    {
        id: 'sp_detect_poison_and_disease', name: 'Detectar Veneno e Doença', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Detecção 30 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma folha de teixo).\n\nPela duração, você pode sentir a presença e a localização de venenos, criaturas venenosas e doenças a até 30 ft. de você. Você também identifica o tipo de veneno, criatura venenosa ou doença em cada caso.\n\nA magia pode penetrar a maioria das barreiras, mas é bloqueada por 1 ft. de pedra, 1 polegada de metal comum, uma fina folha de chumbo ou 3 ft. de madeira ou terra.'
    },
    {
        id: 'sp_tensers_floating_disk', name: 'Disco Flutuante de Tenser', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Carga 500 lb.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de mercúrio).\n\nEsta magia cria um plano horizontal circular de força com 3 ft. de diâmetro e 1 polegada de espessura que flutua a 3 ft. acima do solo em um espaço desocupado à sua escolha dentro do alcance. O disco permanece pela duração e suporta até 500 lb. Se mais peso for colocado sobre ele, a magia termina e tudo cai no chão.\n\nO disco fica imóvel enquanto você permanecer a até 20 ft. dele. Se você se afastar mais de 20 ft., o disco o segue mantendo-se a 20 ft. de você. Ele pode atravessar terrenos irregulares, subir ou descer escadas e inclinações, mas não consegue atravessar uma mudança de elevação de 10 ft. ou mais. Se você ficar a mais de 100 ft. do disco, a magia termina.'
    },
    {
        id: 'sp_disguise_self', name: 'Disfarçar-se', level: 1, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Disfarce', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê faz você mesmo — incluindo suas roupas, armadura, armas e outros pertences em seu corpo — parecer diferente até a magia terminar ou até usar sua ação para encerrá-la. Você pode parecer até 1 ft. mais baixo ou mais alto, magro, gordo ou intermediário. Não pode mudar o tipo de corpo (precisa ter a mesma disposição básica de membros). Fora isso, a extensão da ilusão fica a seu critério.\n\nAs mudanças não resistem à inspeção física (por exemplo, uma mão atravessaria um chapéu ilusório). Para discernir que você está disfarçado, uma criatura pode usar sua ação para inspecionar sua aparência e passar em um teste de Inteligência (Investigação) contra sua CD de magia.'
    },
    {
        id: 'sp_compelled_duel', name: 'Duelo Compelido', level: 1, school: 'Encantamento',
        castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Duelo', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê tenta compelir uma criatura a duelar. Uma criatura que possa ver dentro do alcance deve fazer um teste de resistência de Sabedoria. Em falha, o alvo é atraído para você pela sua exigência divina. Pela duração, ele tem desvantagem em jogadas de ataque contra qualquer criatura além de você e precisa fazer um teste de resistência de Sabedoria cada vez que tentar se mover para um espaço a mais de 30 ft. de você; se passar, a magia não restringe o movimento dele naquele turno.\n\nA magia termina se você atacar qualquer outra criatura, conjurar uma magia que mire uma criatura hostil diferente do alvo, se um aliado seu causar dano ou conjurar uma magia nociva no alvo, ou se você terminar seu turno a mais de 30 ft. do alvo.'
    },
    {
        id: 'sp_charm_person', name: 'Enfeitiçar Pessoa', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê tenta enfeitiçar um humanoide que possa ver dentro do alcance. Ele deve fazer um teste de resistência de Sabedoria — com vantagem se você ou seus companheiros estiverem lutando contra ele. Se falhar, fica enfeitiçado por você até a magia terminar ou até você ou seus companheiros fazerem algo nocivo contra ele. A criatura enfeitiçada o considera um conhecido amigável. Quando a magia termina, a criatura sabe que foi enfeitiçada por você.\n\nEm Níveis Superiores: Você pode mirar um humanoide adicional para cada nível de espaço acima do 1º (todos a até 30 ft. uns dos outros).'
    },
    {
        id: 'sp_illusory_script', name: 'Escrita Ilusória', level: 1, school: 'Ilusão',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Texto Oculto', notes: 'D: 10 dias • S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: S, M (uma tinta à base de chumbo no valor mínimo de 10 po, consumida pela magia).\n\nVocê escreve em pergaminho, papel ou outro material adequado e imbui o texto com uma ilusão poderosa pela duração. Para você e quaisquer criaturas que designar ao conjurar, a escrita aparece normal, na sua caligrafia, transmitindo a mensagem real. Para todos os outros, o texto aparece como se escrito em um idioma desconhecido ou mágico ilegível. Alternativamente, você pode fazer a escrita parecer uma mensagem totalmente diferente, em outra caligrafia e idioma que você conheça.\n\nSe a magia for dissipada, tanto o texto original quanto o ilusório desaparecem. Uma criatura com Visão Verdadeira consegue ler a mensagem oculta.'
    },
    {
        id: 'sp_shield', name: 'Escudo Arcano', level: 1, school: 'Abjuração',
        castingTime: '1R', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+5 CA', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\nGatilho: Reação ao ser atingido por um ataque ou ser alvo da magia Mísseis Mágicos.\n\nUma barreira invisível de força mágica surge e protege você. Até o início do seu próximo turno, você recebe +5 de bônus na CA — incluindo contra o ataque que ativou a reação — e não sofre dano da magia Mísseis Mágicos.'
    },
    {
        id: 'sp_shield_of_faith', name: 'Escudo da Fé', level: 1, school: 'Abjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '+2 CA', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno pergaminho com um trecho de texto sagrado escrito nele).\n\nUm campo cintilante surge e envolve uma criatura à sua escolha dentro do alcance, concedendo-lhe +2 de bônus na CA pela duração.'
    },
    {
        id: 'sp_ice_knife', name: 'Faca de Gelo', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'DES',
        effect: '1d10 Perf. + 2d6 Frio', notes: 'Instantânea • S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: S, M (uma gota de água ou um pedaço de gelo).\n\nVocê cria um estilhaço de gelo e o arremessa contra uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Em um acerto, o alvo sofre 1d10 de dano perfurante. Acertando ou errando, o estilhaço então explode. O alvo e cada criatura a até 5 ft. dele devem ser bem-sucedidos em um teste de resistência de Destreza ou sofrerão 2d6 de dano de frio.\n\nEm Níveis Superiores: O dano de frio aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_speak_with_animals', name: 'Falar com Animais', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 10m • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê adquire a habilidade de compreender e se comunicar verbalmente com bestas pela duração. O conhecimento e a percepção de muitas bestas são limitados pela sua inteligência, mas no mínimo elas podem fornecer informações sobre locais e monstros próximos, incluindo tudo o que perceberam no último dia. Você pode persuadir uma besta a fazer um pequeno favor, a critério do Mestre.'
    },
    {
        id: 'sp_divine_favor', name: 'Favor Divino', level: 1, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d4 Radiante', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nSua prece o fortalece com radiância divina. Até a magia terminar, seus ataques com armas causam 1d4 de dano radiante extra em um acerto.'
    },
    {
        id: 'sp_tashas_caustic_brew', name: 'Fermentação Cáustica de Tasha', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '2d4 Ácido/rd', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (um pouco de comida podre).\n\nUm jato de ácido emana de você em uma linha de 30 ft. de comprimento e 5 ft. de largura em uma direção à sua escolha. Cada criatura na linha deve ser bem-sucedida em um teste de resistência de Destreza ou ficará coberta de ácido pela duração ou até uma criatura usar sua ação para raspar ou lavar o ácido de si mesma ou de outra criatura. Uma criatura coberta pelo ácido sofre 2d4 de dano de ácido no início de cada um dos turnos dela.\n\nEm Níveis Superiores: O dano aumenta em 2d4 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_faerie_fire', name: 'Fogo das Fadas', level: 1, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Vantagem', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nCada objeto em um cubo de 20 ft. dentro do alcance é contornado por luz azul, verde ou violeta (à sua escolha). Qualquer criatura na área quando a magia é conjurada também é contornada em luz se falhar em um teste de resistência de Destreza. Pela duração, objetos e criaturas afetadas emitem penumbra em um raio de 10 ft.\n\nQualquer jogada de ataque contra uma criatura ou objeto afetado tem vantagem se o atacante puder vê-lo, e a criatura ou objeto afetado não pode se beneficiar de estar invisível.'
    },
    {
        id: 'sp_ensnaring_strike', name: 'Golpe Constritor', level: 1, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'FOR',
        effect: '1d6 Perf.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque com arma antes de a magia terminar, uma massa retorcida de vinhas espinhosas surge no ponto de impacto e o alvo deve passar em um teste de resistência de Força ou ficará impedido pela duração (criaturas Grandes ou maiores têm vantagem neste TR). Se passar, as vinhas murcham.\n\nEnquanto impedido, o alvo sofre 1d6 de dano perfurante no início de cada um dos turnos dele. Uma criatura impedida pelas vinhas, ou uma criatura que possa tocá-la, pode usar sua ação para fazer um teste de Força contra sua CD de magia; em sucesso, o alvo é libertado.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_zephyr_strike', name: 'Golpe do Zéfiro', level: 1, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d8 Força / +30 ft.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V.\n\nVocê se move como o vento. Até a magia terminar, seu movimento não provoca ataques de oportunidade.\n\nUma vez antes de a magia terminar, você pode conceder a si mesmo vantagem em uma jogada de ataque com arma no seu turno. Esse ataque causa 1d8 de dano de força extra em um acerto. Acertando ou errando, seu deslocamento de caminhada aumenta em 30 ft. até o fim daquele turno.'
    },
    {
        id: 'sp_heroism', name: 'Heroísmo', level: 1, school: 'Encantamento',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Medo / PV Temp.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma criatura voluntária que você tocar é imbuída de bravura. Até a magia terminar, a criatura fica imune à condição amedrontado e ganha pontos de vida temporários iguais ao seu modificador de atributo de conjuração no início de cada um dos turnos dela. Quando a magia termina, o alvo perde quaisquer pontos de vida temporários restantes desta magia.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_identify', name: 'Identificação', level: 1, school: 'Adivinhação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Identificar', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pérola no valor mínimo de 100 po e uma pena de coruja).\n\nVocê escolhe um objeto que deve tocar durante toda a conjuração da magia. Se for um item mágico ou algum outro objeto imbuído de magia, você descobre suas propriedades e como usá-las, se exige sintonia e quantas cargas possui, se houver. Você descobre se há alguma magia afetando o item e quais são elas. Se o item foi criado por uma magia, você descobre qual magia o criou.\n\nSe em vez disso você tocar uma criatura durante a conjuração, descobre quais magias, se houver, estão afetando-a no momento.'
    },
    {
        id: 'sp_silent_image', name: 'Imagem Silenciosa', level: 1, school: 'Ilusão',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão 15 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de lã).\n\nVocê cria a imagem de um objeto, criatura ou outro fenômeno visível que não seja maior que um cubo de 15 ft. A imagem aparece em um ponto dentro do alcance e dura pela duração. Ela é puramente visual; não acompanha som, cheiro ou outro efeito sensorial.\n\nVocê pode usar sua ação para mover a imagem para qualquer ponto dentro do alcance, alterando sua aparência para que o movimento pareça natural. A interação física revela ser uma ilusão, pois objetos atravessam-na. Uma criatura que usar sua ação para examinar a imagem pode discernir que é ilusória com um teste de Inteligência (Investigação) contra sua CD de magia, vendo através dela em caso de sucesso.'
    },
    {
        id: 'sp_inflict_wounds', name: 'Infligir Ferimentos', level: 1, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'attack', saveStat: '',
        effect: '3d10 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nFaça um ataque mágico corpo a corpo contra uma criatura ao seu alcance. Em um acerto, o alvo sofre 3d10 de dano necrótico.\n\nEm Níveis Superiores: O dano aumenta em 1d10 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_snare', name: 'Laço', level: 1, school: 'Abjuração',
        castingTime: '1m', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: 'Impedido', notes: 'D: 8h • S/M*',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S, M (25 ft. de corda, consumida pela magia).\n\nAo conjurar esta magia, você usa a corda para criar um círculo de 5 ft. de raio no chão ou piso. Quando termina a conjuração, a corda desaparece e torna-se uma armadilha mágica quase invisível (teste de Inteligência [Investigação] contra sua CD de magia para perceber).\n\nA armadilha dispara quando uma criatura Pequena, Média ou Grande se move para a área: ela deve passar em um teste de resistência de Destreza ou é içada magicamente ficando pendurada de cabeça para baixo a 3 ft. do chão e impedida. A criatura pode fazer um TR de Destreza no fim de cada turno para escapar (ou outro aliado pode usar sua ação em teste de Inteligência [Arcanismo] contra sua CD). Após disparada, a magia termina quando nenhuma criatura estiver presa.'
    },
    {
        id: 'sp_color_spray', name: 'Leque Cromático', level: 1, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'none', saveStat: '',
        effect: '6d10 PV Cego', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de pó ou areia nas cores vermelha, amarela e azul).\n\nUm feixe ofuscante de luzes coloridas jorra da sua mão em um cone de 15 ft. Role 6d10; o total indica quantos pontos de vida de criaturas esta magia pode afetar. Criaturas no cone são afetadas em ordem crescente de pontos de vida atuais (ignorando criaturas inconscientes e criaturas que não enxergam).\n\nComeçando pela criatura com menos PV atuais, cada criatura afetada fica cega até o fim do seu próximo turno. Subtraia os PV de cada criatura do total antes de passar para a próxima; uma criatura precisa ter PV atuais iguais ou menores que o total restante para ser afetada.\n\nEm Níveis Superiores: Role 2d10 adicionais para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_burning_hands', name: 'Mãos Flamejantes', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nMantendo seus polegares unidos e os dedos abertos, uma fina cortina de chamas jorra das pontas dos seus dedos em um cone de 15 ft. Cada criatura no cone deve fazer um teste de resistência de Destreza, sofrendo 3d6 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nO fogo incendeia qualquer objeto inflamável na área que não esteja sendo vestido ou carregado.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_hunters_mark', name: 'Marca do Caçador', level: 1, school: 'Adivinhação',
        castingTime: '1BA', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Extra', notes: 'D: 1h • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê escolhe uma criatura que possa ver dentro do alcance e a marca misticamente como sua presa. Até a magia terminar, você causa 1d6 de dano extra ao alvo sempre que acertá-lo com um ataque com arma, e você tem vantagem em qualquer teste de Sabedoria (Percepção) ou Sabedoria (Sobrevivência) que fizer para encontrá-lo.\n\nSe o alvo cair a 0 pontos de vida antes de a magia terminar, você pode usar uma ação bônus em um turno subsequente seu para marcar uma nova criatura.\n\nEm Níveis Superiores: Usando um espaço de 3º ou 4º círculo, você pode manter a concentração por até 8 horas. Usando um espaço de 5º círculo ou superior, por até 24 horas.'
    },
    {
        id: 'sp_magic_missile', name: 'Mísseis Mágicos', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: '3d4+3 Força', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria três dardos brilhantes de força mágica. Cada dardo atinge automaticamente uma criatura à sua escolha que você possa ver dentro do alcance, causando 1d4 + 1 de dano de força ao alvo. Todos os dardos atingem simultaneamente, e você pode direcioná-los para uma única criatura ou dividi-los entre várias.\n\nEm Níveis Superiores: A magia cria um dardo adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_fog_cloud', name: 'Névoa Obscurecente', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 20 ft.', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria uma esfera de névoa de 20 ft. de raio centrada em um ponto dentro do alcance. A esfera se espalha contornando cantos, e sua área fica densamente obscurecida (escuridão pesada). Ela permanece pela duração ou até um vento de velocidade moderada ou maior (pelo menos 10 milhas por hora) dispersá-la.\n\nEm Níveis Superiores: O raio da névoa aumenta em 20 ft. para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_thunderwave', name: 'Onda Trovejante', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'CON',
        effect: '2d8 Trovão', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma onda de força trovejante varre a partir de você em um cubo de 15 ft. originado em você. Cada criatura na área deve fazer um teste de resistência de Constituição. Em falha, a criatura sofre 2d8 de dano de trovão e é empurrada 10 ft. para longe de você. Em sucesso, sofre metade do dano e não é empurrada.\n\nAlém disso, objetos não fixados que estejam completamente dentro da área são automaticamente empurrados 10 ft. para longe de você, e a magia emite um estrondo audível a até 300 ft.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_chromatic_orb', name: 'Orbe Cromática', level: 1, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'attack', saveStat: '',
        effect: '3d8 Elemental', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um diamante no valor mínimo de 50 po).\n\nVocê arremessa uma esfera de energia de 4 polegadas de diâmetro contra uma criatura que possa ver dentro do alcance. Escolha ácido, frio, fogo, elétrico, veneno ou trovão para o tipo de orbe que você cria e faça um ataque mágico à distância contra o alvo. Se acertar, a criatura sofre 3d8 de dano do tipo escolhido.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_healing_word', name: 'Palavra Curativa', level: 1, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Cura', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nUma criatura à sua escolha que você possa ver dentro do alcance recupera pontos de vida iguais a 1d4 + seu modificador de atributo de conjuração. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nEm Níveis Superiores: A cura aumenta em 1d4 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_longstrider', name: 'Passos Longos', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+10 ft. Desloc.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de terra).\n\nVocê toca uma criatura. O deslocamento do alvo aumenta em 10 ft. até a magia terminar.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_bane', name: 'Perdição', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CAR',
        effect: '-1d4 Debuff', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de sangue).\n\nAté três criaturas à sua escolha que você possa ver dentro do alcance devem fazer testes de resistência de Carisma. Sempre que um alvo que falhou neste teste fizer uma jogada de ataque ou um teste de resistência antes de a magia terminar, ele deve rolar 1d4 e subtrair o resultado da jogada de ataque ou do teste de resistência.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_protection_from_evil_and_good', name: 'Proteção contra o Bem e o Mal', level: 1, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Proteção', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (água benta ou pó de prata e ferro, consumidos pela magia).\n\nAté a magia terminar, uma criatura voluntária que você tocar fica protegida contra certos tipos de criaturas: aberrações, celestiais, elementais, feéricos, corruptores e mortos-vivos.\n\nA proteção concede vários benefícios: criaturas desses tipos têm desvantagem em jogadas de ataque contra o alvo; o alvo também não pode ser enfeitiçado, amedrontado nem possuído por elas. Se o alvo já estiver enfeitiçado, amedrontado ou possuído por uma dessas criaturas, ele tem vantagem em qualquer novo teste de resistência contra o efeito relevante.'
    },
    {
        id: 'sp_purify_food_and_drink', name: 'Purificar Alimentos', level: 1, school: 'Transmutação',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Purificação', notes: 'Instantânea • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nToda comida e bebida não mágica em uma esfera de 5 ft. de raio centrada em um ponto à sua escolha dentro do alcance é purificada e fica completamente livre de venenos e doenças.'
    },
    {
        id: 'sp_feather_fall', name: 'Queda Suave', level: 1, school: 'Transmutação',
        castingTime: '1R', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Evita Queda', notes: 'D: 1m • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, M (uma pequena pena ou pedaço de penugem).\nGatilho: Reação quando você ou uma criatura a até 60 ft. de você cai.\n\nEscolha até cinco criaturas em queda dentro do alcance. A taxa de descida de cada criatura cai para 60 ft. por rodada até a magia terminar. Se a criatura aterrissar antes de a magia terminar, ela não sofre dano de queda, pode aterrissar de pé e a magia termina para ela.'
    },
    {
        id: 'sp_ray_of_sickness', name: 'Raio Adoecente', level: 1, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'CON',
        effect: '2d8 Veneno', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm raio de energia esverdeada e doentia dispara em direção a uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Em um acerto, o alvo sofre 2d8 de dano de veneno e deve fazer um teste de resistência de Constituição. Em falha, também fica envenenado até o fim do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_witch_bolt', name: 'Raio de Bruxa', level: 1, school: 'Evocação',
        castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '',
        effect: '1d12 Elétrico', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um galho de uma árvore atingida por um relâmpago).\n\nUm raio de energia azul crepitante dispara contra uma criatura dentro do alcance, formando um arco sustentado de relâmpago entre você e o alvo. Faça um ataque mágico à distância. Em um acerto, o alvo sofre 1d12 de dano elétrico e, em cada um dos seus turnos pela duração, você pode usar sua ação para causar 1d12 de dano elétrico automaticamente ao alvo.\n\nA magia termina se você usar sua ação para fazer qualquer outra coisa, se o alvo ficar fora do alcance da magia (30 ft.) ou se obtiver cobertura total contra você.\n\nEm Níveis Superiores: O dano inicial aumenta em 1d12 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_chaos_bolt', name: 'Raio do Caos', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '2d8+1d6 Caótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê arremessa uma massa ondulante de energia caótica contra uma criatura dentro do alcance. Faça um ataque mágico à distância. Em um acerto, o alvo sofre 2d8 + 1d6 de dano. Escolha um dos d8 rolados para determinar o tipo de dano: 1 = Ácido, 2 = Frio, 3 = Fogo, 4 = Força, 5 = Elétrico, 6 = Veneno, 7 = Psíquico, 8 = Trovão.\n\nSe você rolar o mesmo número em ambos os d8, a energia caótica salta do alvo para uma criatura diferente à sua escolha a até 30 ft. dele. Faça uma nova jogada de ataque contra o novo alvo e uma nova rolagem de dano (que pode fazer o raio saltar novamente). Uma criatura só pode ser alvo uma vez por conjuração.\n\nEm Níveis Superiores: Cada alvo sofre 1d6 extra do tipo rolado para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_guiding_bolt', name: 'Raio Guiador', level: 1, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '4d6 Radiante', notes: 'D: 1 rd • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm lampejo de luz dispara em direção a uma criatura à sua escolha dentro do alcance. Faça um ataque mágico à distância contra o alvo. Em um acerto, o alvo sofre 4d6 de dano radiante e a próxima jogada de ataque feita contra ele antes do fim do seu próximo turno tem vantagem, graças à luz mística tênue que agora reluz sobre o alvo.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_expeditious_retreat', name: 'Recuo Acelerado', level: 1, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Disparada (BA)', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEsta magia permite que você se mova em ritmo incrível. Ao conjurar esta magia, e então como uma ação bônus em cada um dos seus turnos até a magia terminar, você pode realizar a ação de Disparada (Dash).'
    },
    {
        id: 'sp_hellish_rebuke', name: 'Repreensão Infernal', level: 1, school: 'Evocação',
        castingTime: '1R', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d10 Fogo', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\nGatilho: Reação ao sofrer dano de uma criatura a até 60 ft. de você que você possa ver.\n\nVocê aponta o dedo e a criatura que lhe causou dano é momentaneamente envolvida por chamas infernais. A criatura deve fazer um teste de resistência de Destreza, sofrendo 2d10 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nEm Níveis Superiores: O dano aumenta em 1d10 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_tashas_hideous_laughter', name: 'Riso Histérico de Tasha', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Caído / Incap.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (pequenas tortas e uma pena que é agitada no ar).\n\nUma criatura à sua escolha que você possa ver dentro do alcance acha tudo hilariamente engraçado e cai em gargalhadas incontroláveis se esta magia a afetar. O alvo deve passar em um teste de resistência de Sabedoria ou cairá no chão (caído), ficando incapacitado e incapaz de se levantar pela duração. Uma criatura com Inteligência 4 ou menor não é afetada.\n\nNo fim de cada um dos turnos dele, e sempre que sofrer dano, o alvo pode fazer outro teste de resistência de Sabedoria (com vantagem se o teste foi acionado por dano). Em caso de sucesso, a magia termina.'
    },
    {
        id: 'sp_jump', name: 'Salto', level: 1, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Salto ×3', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (a pata traseira de um gafanhoto).\n\nVocê toca uma criatura. A distância de salto dela é triplicada até a magia terminar.'
    },
    {
        id: 'sp_sanctuary', name: 'Santuário', level: 1, school: 'Abjuração',
        castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Proteção', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno espelho de prata).\n\nVocê protege uma criatura dentro do alcance contra ataques. Até a magia terminar, qualquer criatura que mirar o protegido com um ataque ou magia nociva deve primeiro fazer um teste de resistência de Sabedoria. Em falha, a criatura precisa escolher um novo alvo ou perder o ataque ou a magia. Esta magia não protege contra efeitos de área, como a explosão de uma Bola de Fogo.\n\nSe a criatura protegida fizer um ataque, conjurar uma magia que afete um inimigo ou causar dano a outra criatura, esta magia termina.'
    },
    {
        id: 'sp_hail_of_thorns', name: 'Saraivada de Espinhos', level: 1, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '1d10 Perf.', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque à distância com arma antes de a magia terminar, uma chuva de espinhos brota da arma ou munição. Além do efeito normal do ataque, o alvo e cada criatura a até 5 ft. dele devem fazer um teste de resistência de Destreza, sofrendo 1d10 de dano perfurante em falha, ou metade desse dano em sucesso.\n\nEm Níveis Superiores: O dano aumenta em 1d10 para cada nível de espaço acima do 1º (até o máximo de 6d10).'
    },
    {
        id: 'sp_unseen_servant', name: 'Servo Invisível', level: 1, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Servo', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de barbante e um pouco de madeira).\n\nEsta magia cria uma força invisível, sem mente e sem forma (tamanho Médio) que executa tarefas simples ao seu comando até o fim da magia. O servo surge em um espaço desocupado no chão dentro do alcance. Ele tem CA 10, 1 PV, Força 2 e não pode atacar. Se cair a 0 PV, a magia termina.\n\nUma vez em cada um dos seus turnos, como ação bônus, você pode comandar mentalmente o servo a se mover até 15 ft. e interagir com um objeto (buscar coisas, limpar, remendar, dobrar roupas, acender fogueiras, servir comida). Se comandá-lo a fazer algo que o leve a mais de 60 ft. de você, a magia termina.'
    },
    {
        id: 'sp_sleep', name: 'Sono', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: '5d8 PV Sono', notes: 'D: 1m • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de areia fina, pétalas de rosa ou um grilo).\n\nEsta magia coloca criaturas em um sono mágico. Role 5d8; o total indica quantos pontos de vida de criaturas esta magia pode afetar. Criaturas a até 20 ft. de um ponto à sua escolha dentro do alcance são afetadas em ordem crescente de PV atuais (ignorando criaturas inconscientes).\n\nComeçando pela criatura com menos PV atuais, cada criatura afetada cai inconsciente até a magia terminar, até sofrer dano ou até alguém usar uma ação para sacudi-la ou dar um tapa para acordá-la. Subtraia os PV de cada criatura do total antes de passar para a próxima. Mortos-vivos e criaturas imunes a serem enfeitiçadas não são afetados.\n\nEm Níveis Superiores: Role 2d8 adicionais para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_dissonant_whispers', name: 'Sussurros Dissonantes', level: 1, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '3d6 Psíquico', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê sussurra uma melodia discordante que apenas uma criatura à sua escolha dentro do alcance consegue ouvir, atormentando-a com dor terrível. O alvo deve fazer um teste de resistência de Sabedoria. Em falha, sofre 3d6 de dano psíquico e deve usar imediatamente sua reação, se disponível, para se mover o mais longe possível de você usando seu deslocamento (sem se mover para terreno obviamente perigoso, como fogo ou um fosso). Em sucesso, sofre metade do dano e não precisa se mover. Uma criatura surda passa automaticamente no teste.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_earth_tremor', name: 'Tremor de Terra', level: 1, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Concussão', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê provoca um tremor no solo dentro do alcance (10 ft.). Cada criatura além de você nessa área deve fazer um teste de resistência de Destreza. Em falha, a criatura sofre 1d6 de dano de concussão e cai no chão (caída). Se o solo na área for de terra solta ou pedra, torna-se terreno difícil até ser limpo (cada espaço de 5 ft. exige 1 minuto para ser limpo manualmente).\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 1º.'
    },
    {
        id: 'sp_beast_bond', name: 'Vínculo com Besta', level: 1, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Telepatia / Vant.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (um pedaço de pelo envolto em um pano).\n\nVocê estabelece um vínculo telepático com uma besta que você tocar que seja amigável a você ou enfeitiçada por você. A magia falha se a Inteligência da besta for 4 ou maior. Até a magia terminar, o vínculo permanece ativo enquanto vocês estiverem na linha de visão um do outro. Pelo vínculo, a besta entende suas mensagens telepáticas e pode comunicar emoções e conceitos simples de volta. Enquanto o vínculo estiver ativo, a besta tem vantagem nas jogadas de ataque contra qualquer criatura a até 5 ft. de você que você possa ver.'
    },
    {
        id: 'sp_false_life', name: 'Vitalidade Falsa', level: 1, school: 'Necromancia',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d4+4 PV Temp.', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pequena quantidade de álcool ou bebidas destiladas).\n\nReforçando-se com um fac-símile necromântico de vida, você ganha 1d4 + 4 pontos de vida temporários pela duração.\n\nEm Níveis Superiores: Você ganha 5 pontos de vida temporários adicionais para cada nível de espaço acima do 1º.'
    }
];