// ==========================================
// 9º CÍRCULO — 20 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_9 = [
    {
        id: 'sp_shapechange', name: 'Alterar Forma', level: 9, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Qualquer Criatura', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um diadema de jade no valor mínimo de 1.500 po que você deve colocar na cabeça ao conjurar a magia).\n\nVocê assume a forma de uma criatura diferente pela duração. A nova forma pode ser de qualquer criatura que você tenha visto cujo nível de desafio seja igual ou menor que o seu nível. Você não pode se transformar em um constructo ou em um morto-vivo, e você deve escolher uma criatura que não seja uma criatura única (como um deus ou um lorde demoníaco).\n\nQuando você conjura a magia, você ganha um número de pontos de vida temporários igual aos pontos de vida máximos da nova forma. Esses pontos de vida temporários desaparecem se você reverter à sua forma normal.\n\nVocê retém seus benefícios de características de classe e raça, mas não pode usar nenhuma característica que exija sua forma física original ou que seja impossível na nova forma. Você ganha as estatísticas físicas e mentais da nova forma, mas mantém sua personalidade, alinhamento e memórias.\n\nEnquanto na nova forma, você pode usar sua ação para assumir uma forma diferente da mesma criatura ou de outra criatura, desde que obedeça às mesmas restrições.'
    },
    {
        id: 'sp_imprisonment', name: 'Aprisionamento', level: 9, school: 'Abjuração',
        castingTime: '1m', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Prisão Eterna', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma réplica em miniatura de vidro, cristal ou metal precioso da criatura a ser aprisionada, no valor mínimo de 500 po por Dado de Vida que a criatura tenha).\n\nVocê cria uma restrição mágica para aprisionar uma criatura que possa ver dentro do alcance. O alvo deve fazer um teste de resistência de Sabedoria. Se falhar, ele é aprisionado pela magia. Se passar, a criatura é imune a esta magia se você a conjurar novamente.\n\nEnquanto aprisionado por esta magia, o alvo não precisa respirar, comer ou beber, e não envelhece. Magias de adivinhação não podem localizar ou perceber o alvo.\n\nQuando você conjura a magia, escolhe uma das seguintes formas de prisão:\n• Enterramento: o alvo é enterrado profundamente sob a terra em uma esfera de força mágica.\n• Acorrentamento: correntes pesadas ancoradas profundamente no solo prendem o alvo no lugar.\n• Prisão Protegida: o alvo é trancado dentro de uma estrutura ou plano extradimensional protegido contra intrusão.\n• Cárcere Miniatura: o alvo é encolhido e trancado dentro de uma pedra preciosa ou objeto semelhante.\n• Sono: o alvo cai em um sono profundo e não pode ser acordado por meios normais.\n\nUma magia Dissipar Magia não pode encerrar esta magia. Ela termina apenas se você especificar uma condição especial ao conjurá-la ou se uma magia Liberdade (Freedom) for conjurada no local onde o alvo está aprisionado.'
    },
    {
        id: 'sp_meteor_swarm', name: 'Chuva de Meteoros', level: 9, school: 'Evocação',
        castingTime: '1A', range: '1 milha', hitType: 'save', saveStat: 'DES',
        effect: '20d6 Fogo + 20d6 Conc.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEsferas flamejantes de fogo caem do céu em quatro pontos diferentes que você pode ver dentro do alcance. Cada criatura em uma esfera de 40 ft. de raio centrada em cada um desses pontos deve fazer um teste de resistência de Destreza. Uma criatura sofre 20d6 de dano de fogo e 20d6 de dano de concussão em falha, ou metade desse dano em sucesso. Uma criatura na área de mais de uma esfera flamejante é afetada apenas uma vez.\n\nA magia causa dano a objetos na área e incendeia objetos inflamáveis que não estejam sendo vestidos ou carregados.'
    },
    {
        id: 'sp_mass_heal', name: 'Cura Completa em Massa', level: 9, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '700 PV Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma torrente de energia curativa irradia de você em um ponto à sua escolha dentro do alcance. Você distribui até 700 pontos de vida de cura entre quaisquer criaturas que você possa ver dentro do alcance. Criaturas curadas por esta magia também são curadas de todas as doenças e de qualquer efeito que as esteja deixando cegas ou surdas. Esta magia não tem efeito sobre mortos-vivos ou constructos.'
    },
    {
        id: 'sp_wish', name: 'Desejo', level: 9, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Alterar Realidade', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nDesejo é a magia mais poderosa que uma criatura mortal pode conjurar. Simplesmente falando em voz alta, você pode alterar a realidade de acordo com seus desejos mais profundos. Até mesmo esta magia tem seus limites, no entanto.\n\nO uso básico desta magia é duplicar qualquer outra magia de 8º círculo ou inferior. Você não precisa atender a nenhum requisito dessa magia, incluindo componentes materiais caros. A magia simplesmente entra em vigor.\n\nAlternativamente, você pode criar um dos seguintes efeitos de sua escolha:\n• Você cria um objeto de valor não superior a 25.000 po que não seja um item mágico. O objeto aparece em um espaço desocupado no chão que você possa ver dentro do alcance.\n• Você permite que você e até vinte criaturas que possa ver recuperem todos os pontos de vida, e você encerra todos os efeitos sobre essas criaturas descritos na magia Restauração Maior.\n• Você concede a até dez criaturas que possa ver resistência a um tipo de dano que você escolher.\n• Você concede a até dez criaturas que você possa ver imunidade a uma única magia ou outro efeito mágico por 8 horas. Por exemplo, você poderia tornar a si mesmo e seus companheiros imunes ao ataque de sopro de um dragão vermelho.\n• Você desfaz um único evento recente forçando uma nova rolagem de qualquer rolagem feita na última rodada (incluindo a sua). A realidade se adapta à nova rolagem.\n\nVocê pode pedir algo maior do que qualquer um dos efeitos acima. O Mestre decide o quão longe tal desejo pode ir; quanto maior for o desejo, maior a probabilidade de algo dar errado. Esta magia pode simplesmente falhar, o efeito que você deseja pode ser apenas parcialmente alcançado, ou você pode sofrer alguma consequência imprevista como resultado de como você formulou o desejo.\n\nO estresse de conjurar esta magia para produzir qualquer efeito diferente de duplicar outra magia enfraquece você. Após fazer isso, cada vez que você conjurar uma magia até terminar um descanso longo, você sofre 1d10 de dano necrótico por círculo da magia que conjurar. Este dano não pode ser reduzido ou evitado de nenhuma forma. Além disso, sua Força cai para 3 por 2d4 dias se não estiver já em 3 ou menor. Por fim, há uma chance de 33% de que você seja incapaz de conjurar Desejo novamente se sofrer esse estresse.'
    },
    {
        id: 'sp_weird', name: 'Encarnação Fantasmagórica', level: 9, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '4d10 Psíquico (Esf. 30 ft.)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nExtraindo os medos mais profundos das mentes de criaturas em uma esfera de 30 ft. de raio centrada em um ponto dentro do alcance, você cria formas ilusórias de suas piores pesadelos que apenas as criaturas afetadas podem ver. Cada criatura na área deve fazer um teste de resistência de Sabedoria. Em falha, o alvo fica amedrontado pela duração.\n\nNo fim de cada um dos seus turnos antes de a magia terminar, uma criatura amedrontada deve fazer outro teste de resistência de Sabedoria. Em falha, a criatura sofre 4d10 de dano psíquico. Em sucesso, a magia termina.'
    },
    {
        id: 'sp_psychic_scream', name: 'Grito Psíquico', level: 9, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'INT',
        effect: '14d6 Psíquico + Atord.', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê libera a potência da sua mente para causar dano psíquico a até dez criaturas à sua escolha que você possa ver dentro do alcance. Criaturas com Inteligência 2 ou menor não são afetadas por esta magia.\n\nCada alvo deve fazer um teste de resistência de Inteligência. Em falha, o alvo sofre 14d6 de dano psíquico e fica atordoado. Em sucesso, sofre metade desse dano e não fica atordoado. Uma criatura atordoada por esta magia pode fazer outro teste de resistência de Inteligência no fim de cada um dos seus turnos. Em sucesso, o efeito de atordoado termina.\n\nSe um alvo for reduzido a 0 pontos de vida por esta magia, sua cabeça explode se ela tiver uma.'
    },
    {
        id: 'sp_invulnerability', name: 'Invulnerabilidade', level: 9, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Imune a Todo Dano', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma pequena peça de adamante no valor de 500 po, consumida pela magia).\n\nVocê é imune a todo dano até a magia terminar.'
    },
    {
        id: 'sp_blade_of_disaster', name: 'Lâmina do Desastre', level: 9, school: 'Conjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '4d12 Força (Crit 18-20)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'TCE',
        desc: 'Componentes: V, S.\n\nVocê cria uma fenda plana de 3 ft. de comprimento no espaço dentro do alcance. A fenda dura até a magia terminar. Quando você conjura a magia, e como uma ação bônus em cada um dos seus turnos até a magia terminar, você pode fazer dois ataques com a lâmina, cada um mirando uma criatura, objeto ou estrutura à sua escolha a até 5 ft. da fenda.\n\nFaça um ataque mágico corpo a corpo para cada ataque. Com um acerto, o alvo sofre 4d12 de dano de força. Este ataque pontua um acerto crítico em uma jogada de 18–20 no d20, e em um acerto crítico, o ataque causa doze dados de dano em vez de dobrar o número de dados (12d12).\n\nA fenda não pode ser movida, mas você pode teleportar-se para um espaço desocupado a até 5 ft. da fenda como uma ação bônus.'
    },
    {
        id: 'sp_true_polymorph', name: 'Metamorfose Verdadeira', level: 9, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Transformação Perm.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de mercúrio, um punhado de argila e um pouco de fumaça).\n\nEscolha uma criatura ou objeto não mágico que possa ver dentro do alcance. Você transforma a criatura em uma criatura diferente, transforma uma criatura em um objeto ou transforma um objeto em uma criatura (contanto que o objeto não seja um item mágico e não seja vestido ou carregado por outra criatura). A transformação dura pela duração ou até o alvo cair a 0 pontos de vida ou morrer. Se você se concentrar nesta magia pela duração total, a transformação torna-se permanente.\n\n• Criatura em Criatura: se o alvo for uma criatura, você pode transformá-la em qualquer tipo de criatura, contanto que o nível de desafio ou o nível da nova forma não seja maior que o do alvo. As estatísticas de jogo da criatura, incluindo tamanho e tipo de criatura, são substituídas pelas estatísticas da nova forma. O alvo mantém sua personalidade e alinhamento.\n• Objeto em Criatura: você pode transformar um objeto em qualquer tipo de criatura, contanto que o tamanho da criatura seja menor ou igual ao tamanho do objeto e o nível de desafio da criatura seja 9 ou menor. A criatura é amigável a você e aos seus companheiros. Ela age em cada um dos seus turnos. Você decide qual ação ela realizará e para onde se moverá, ou pode emitir um comando geral, como guardar uma câmara ou passagem.\n• Criatura em Objeto: se você transformar uma criatura em um objeto, ela transforma-se junto com qualquer equipamento que estiver vestindo ou carregando nessa forma. As estatísticas da criatura tornam-se as do objeto, e a criatura não tem memória do tempo passado nessa forma, após a magia terminar e reverter à forma normal.'
    },
    {
        id: 'sp_mass_polymorph', name: 'Metamorfose em Massa', level: 9, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Transformar (×10)', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (um casulo).\n\nVocê transforma até dez criaturas à sua escolha que você possa ver dentro do alcance. Uma criatura não voluntária deve fazer um teste de resistência de Sabedoria para evitar o efeito. A magia não tem efeito sobre metamorfos ou criaturas com 0 pontos de vida.\n\nA transformação dura até a magia terminar, até o alvo cair a 0 pontos de vida ou até morrer. A nova forma pode ser qualquer besta cujo nível de desafio seja igual ou menor que a metade do nível do alvo (arredondado para baixo) ou metade do ND do alvo (arredondado para baixo), se ele não tiver nível. As estatísticas de jogo da criatura, incluindo tamanho e tipo de criatura, são substituídas pelas estatísticas da besta escolhida. O alvo mantém sua personalidade e alinhamento.'
    },
    {
        id: 'sp_prismatic_wall', name: 'Muralha Prismática', level: 9, school: 'Abjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '7 Camadas (10d6+)', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma muralha de força multicolorida e cintilante surge no ar em um ponto à sua escolha dentro do alcance. Você pode fazer a muralha ter até 90 ft. de comprimento, 30 ft. de altura e 1 polegada de espessura, ou moldá-la em uma esfera fechada com até 30 ft. de diâmetro, centrada em um ponto dentro do alcance. A muralha dura pela duração.\n\nA muralha bloqueia a linha de visão e qualquer coisa que tente passar através dela, exceto magias e efeitos de luz. A muralha tem sete camadas, cada uma com uma cor diferente e um efeito diferente. Quando uma criatura tenta alcançar ou passar através da muralha, ela o faz uma camada de cada vez através de todas as sete camadas. A muralha permanece imóvel e é destruída se for exposta a uma magia Luz do Dia.\n\n• 1. Vermelha: TR de Destreza ou 10d6 de dano de fogo (metade em sucesso).\n• 2. Laranja: TR de Destreza ou 10d6 de dano de ácido (metade em sucesso).\n• 3. Amarela: TR de Destreza ou 10d6 de dano elétrico (metade em sucesso).\n• 4. Verde: TR de Destreza ou 10d6 de dano de veneno (metade em sucesso).\n• 5. Azul: TR de Destreza ou 10d6 de dano de frio (metade em sucesso).\n• 6. Anil: TR de Destreza ou fica impedido. Deve fazer TR de Constituição no fim de cada turno; três falhas = petrificado permanentemente; três sucessos = encerra.\n• 7. Violeta: TR de Sabedoria ou fica cego. Deve fazer TR de Sabedoria no início do próximo turno; em falha, é banido para outro plano de existência.'
    },
    {
        id: 'sp_power_word_heal', name: 'Palavra de Poder: Curar', level: 9, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Cura Total + Cond.', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma onda de energia curativa lava a criatura que você tocar. O alvo recupera todos os seus pontos de vida. Se a criatura estiver enfeitiçada, amedrontada, paralisada ou atordoada, a condição termina. Se a criatura estiver caída, ela pode usar sua reação para ficar de pé.'
    },
    {
        id: 'sp_power_word_kill', name: 'Palavra de Poder: Matar', level: 9, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Morte (≤100 PV)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê profere uma palavra de poder que pode compelir uma criatura que você possa ver dentro do alcance a morrer instantaneamente. Se a criatura que você escolher tiver 100 pontos de vida ou menos, ela morre. Caso contrário, a magia não tem efeito.'
    },
    {
        id: 'sp_time_stop', name: 'Parar o Tempo', level: 9, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1d4+1 Turnos Extras', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê para brevemente o fluxo do tempo para todos os outros. Nenhuma criatura, exceto você, sofre nenhum efeito enquanto a magia estiver ativa, embora você tenha o tempo de realizar 1d4 + 1 turnos seguidos, durante os quais você pode usar ações e mover-se normalmente.\n\nEsta magia termina se uma das ações que você realizar durante este período, ou qualquer efeito que você criar durante este período, afetar uma criatura que não seja você ou um objeto que esteja sendo vestido ou carregado por outra criatura. Além disso, a magia termina se você se mover para um local a mais de 1.000 ft. do local em que a conjurou.'
    },
    {
        id: 'sp_gate', name: 'Portal', level: 9, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Portal Planar', notes: 'D: 1m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um diamante no valor mínimo de 5.000 po).\n\nVocê conjura um portal que liga um espaço desocupado que você possa ver dentro do alcance a um local preciso em um plano de existência diferente. O portal é uma abertura dimensional circular, que você pode fazer ter de 5 a 20 ft. de diâmetro. Você pode orientar o portal em qualquer direção que escolher. O portal dura pela duração.\n\nO portal tem um lado frontal e um lado traseiro em cada plano. Viajar através do portal é possível apenas atravessando o lado frontal. Qualquer coisa que faça isso é instantaneamente transportada para o outro plano, aparecendo no espaço desocupado mais próximo do portal.\n\nDeidades e outros governantes planares podem impedir portais criados por esta magia de se abrirem em sua presença ou em qualquer lugar de seus domínios.\n\nQuando você conjura esta magia, pode pronunciar o nome de uma criatura específica (um pseudônimo, título ou apelido não funciona). Se a criatura estiver em um plano diferente daquele em que você está, o portal se abre perto da criatura e puxa a criatura através do portal até o espaço desocupado mais próximo do seu lado do portal. Você ganha nenhum poder especial sobre a criatura, e ela é livre para agir como o Mestre julgar apropriado. Ela pode partir, atacá-lo ou ajudá-lo.'
    },
    {
        id: 'sp_astral_projection', name: 'Projeção Astral', level: 9, school: 'Necromancia',
        castingTime: '1h', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Plano Astral (×8)', notes: 'Especial • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (para cada criatura que você afeta com esta magia, você deve fornecer um jacinto no valor mínimo de 1.000 po e uma barra de prata gravada no valor mínimo de 100 po, todos consumidos pela magia).\n\nVocê e até oito criaturas voluntárias que possa ver dentro do alcance projetam seus corpos astrais no Plano Astral (a magia falha e a magia termina se você já estiver nesse plano). O corpo material deixado para trás fica inconsciente e em estado de animação suspensa; a criatura não precisa de ar e não envelhece.\n\nSeu corpo astral assemelha-se ao seu corpo mortal em quase todos os aspectos, replicando suas estatísticas físicas e mentais, mas sem seu equipamento. A única diferença visível é um cordão prateado que se estende das costas do seu corpo astral e desaparece após 1 pé de distância. Este cordão é o cordão que liga você ao seu corpo material. Enquanto o cordão permanecer intacto, você pode encontrar seu caminho de volta ao seu corpo. Se o cordão for cortado — o que acontece apenas quando algo diz especificamente que corta o cordão do alvo — sua alma e corpo são separados, resultando em morte instantânea.\n\nSeu corpo astral pode viajar pelo Plano Astral. O deslocamento dele é igual ao seu deslocamento de caminhada, e ele pode se mover por meio de voo com a fórmula (deslocamento de caminhada) × 2. Uma criatura pode sair do Plano Astral entrando em outro plano, como o Plano Etéreo ou o Plano Material.\n\nQuaisquer danos sofridos pelo seu corpo astral não têm efeito sobre seu corpo material, e não causam dano quando você retorna ao seu corpo. A magia termina para você quando você usa sua ação para dispensá-la.'
    },
    {
        id: 'sp_true_resurrection', name: 'Ressurreição Verdadeira', level: 9, school: 'Necromancia',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Ressurreição (200 anos)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (água benta e diamantes no valor mínimo de 25.000 po, consumidos pela magia).\n\nVocê toca uma criatura que tenha morrido há não mais de 200 anos e que não tenha morrido de velhice. Se a alma da criatura estiver disposta e livre para se reunir ao corpo, a criatura retorna à vida com todos os seus pontos de vida.\n\nEsta magia fecha todos os ferimentos, neutraliza qualquer veneno, cura todas as doenças e remove quaisquer maldições que afetavam a criatura no momento de sua morte. A magia substitui órgãos e membros danificados ou ausentes.\n\nA magia pode até mesmo fornecer um novo corpo se o original não existir mais, caso em que você deve falar o nome da criatura. A criatura então aparece em um local à sua escolha no mesmo plano de existência que você.'
    },
    {
        id: 'sp_foresight', name: 'Sexto Sentido', level: 9, school: 'Adivinhação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Vant. Geral / Desv. Inim.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pena de beija-flor).\n\nVocê toca uma criatura voluntária e lhe concede a capacidade de perceber perigos iminentes e agir de forma a evitar o mal. Até a magia terminar, o alvo não pode ser surpreendido e tem vantagem em jogadas de ataque, testes de habilidade e testes de resistência. Além disso, outras criaturas têm desvantagem nas jogadas de ataque contra o alvo até a magia terminar.'
    },
    {
        id: 'sp_storm_of_vengeance', name: 'Tempestade da Vingança', level: 9, school: 'Conjuração',
        castingTime: '1A', range: 'Visão', hitType: 'save', saveStat: 'CON',
        effect: 'Raio 360 ft. (10 rd)', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma nuvem de tempestade negra e turbulenta forma-se, centrada em um ponto que você possa ver e se espalhando em um raio de 360 ft. Trovões estrondosos, relâmpagos e ventos fortes irrompem da nuvem. Cada criatura sob a nuvem (até 5.000 ft. de altura) sofre efeitos no início de cada um dos seus turnos durante a duração da magia:\n• Rodada 1: trovões retumbam. Cada criatura sob a nuvem deve fazer um teste de resistência de Constituição ou sofrerá 2d6 de dano de trovão e ficará surda por 1 minuto.\n• Rodada 2: chuva ácida cai da nuvem. Cada criatura sob a nuvem sofre 1d6 de dano de ácido.\n• Rodada 3: você invoca seis raios para atingirem criaturas à sua escolha sob a nuvem. Faça uma jogada de ataque mágico à distância para cada raio. Em um acerto, um alvo sofre 10d6 de dano elétrico.\n• Rodada 4: pedras de granizo caem da nuvem. Cada criatura sob a nuvem sofre 2d6 de dano de concussão.\n• Rodadas 5–10: chuva torrencial e ventos fortes reduzem a visibilidade na área sob a nuvem. A área é densamente obscurecida. Ventos fortes tornam a área terreno difícil para criaturas voadoras. Ataques com armas à distância na área são impossíveis, e ataques com armas à distância contra alvos na área têm desvantagem. Cada criatura sob a nuvem sofre 1d6 de dano de frio no início do seu turno.'
    }
];