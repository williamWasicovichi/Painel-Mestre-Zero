// ==========================================
// 2º CÍRCULO — 68 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_2 = [
    {
        id: 'sp_calm_emotions', name: 'Acalmar Emoções', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Esfera 20 ft.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê tenta suprimir emoções fortes em um grupo de pessoas. Cada humanoide em uma esfera de 20 ft. de raio centrada em um ponto à sua escolha dentro do alcance deve fazer um teste de resistência de Carisma; uma criatura pode escolher falhar voluntariamente se desejar. Se falhar, o alvo sofre um dos efeitos a seguir (à sua escolha):\n• Você pode suprimir qualquer efeito que esteja fazendo o alvo ficar enfeitiçado ou amedrontado. Quando a magia termina, qualquer efeito suprimido retorna, desde que sua duração original ainda não tenha expirado.\n• Você pode tornar o alvo indiferente em relação a criaturas à sua escolha contra as quais ele seja hostil. Essa indiferença termina se o alvo for atacado ou ferido por uma magia ou se testemunhar qualquer um de seus aliados sendo ferido. Quando a magia termina, a criatura volta a ser hostil, a menos que o Mestre decida o contrário.'
    },
    {
        id: 'sp_maximilians_earthen_grasp', name: 'Agarrão Terrestre de Maximilian', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '2d6 Conc. / Impedido', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma mão em miniatura esculpida em granito).\n\nVocê escolhe um espaço livre e desocupado no chão que possa ver dentro do alcance. Uma mão feita de terra compactada e detritos surge ali e tenta agarrar uma criatura à sua escolha que você possa ver a até 5 ft. da mão. O alvo deve ser bem-sucedido em um teste de resistência de Força ou sofrerá 2d6 de dano de concussão e ficará impedido pela duração.\n\nComo uma ação no seu turno, você pode fazer com que a mão esmague a criatura impedida, que deve fazer um teste de resistência de Força, sofrendo 2d6 de dano de concussão em falha ou metade em sucesso. Alternativamente, você pode usar sua ação para mover a mão até um novo espaço desocupado a até 30 ft. e fazê-la agarrar outra criatura. A criatura impedida pode usar sua ação para fazer um teste de Força contra sua CD de magia, libertando-se em caso de sucesso.'
    },
    {
        id: 'sp_aid', name: 'Ajuda', level: 2, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '+5 PV Máx.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pequena tira de pano branco).\n\nSua magia fortalece seus aliados com tenacidade e determinação. Escolha até três criaturas dentro do alcance. O máximo de pontos de vida e os pontos de vida atuais de cada alvo aumentam em 5 pela duração.\n\nEm Níveis Superiores: O bônus nos pontos de vida máximos e atuais de cada alvo aumenta em 5 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_alter_self', name: 'Alterar-se', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Transformação', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê assume uma forma diferente. Quando conjura a magia, escolha uma das opções a seguir; seus efeitos duram até o fim da magia. Enquanto a magia durar, você pode encerrar a opção ativa usando uma ação e ganhar os benefícios de uma opção diferente.\n• Adaptação Aquática: você adapta seu corpo a um ambiente aquático, brotando guelras e crescendo membranas entre os dedos. Pode respirar debaixo d\'água e ganha deslocamento de natação igual ao seu deslocamento de caminhada.\n• Mudar Aparência: você transforma sua aparência. Decide o que parece, incluindo altura, peso, características faciais, som de voz, comprimento do cabelo, coloração e características distintivas (não pode mudar tipo de corpo nem tamanho). Pode parecer outra pessoa ou membro de outra raça, mas suas estatísticas não mudam. Você também pode estender ou retrair membros ou partes do corpo para mudar de tamanho, mas não pode mudar de categoria de tamanho (continua Médio, por exemplo).\n• Armas Naturais: crescem garras, presas, chifres, espinhos ou outra arma natural à sua escolha. Seus ataques desarmados passam a causar 1d6 de dano de concussão, perfurante ou cortante (conforme apropriado para a arma) e você tem proficiência com seus ataques desarmados. A arma natural é mágica e você soma seu modificador de atributo de conjuração (em vez de Força) às jogadas de ataque e dano.'
    },
    {
        id: 'sp_earthbind', name: 'Amarrar à Terra', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Voo = 0', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V.\n\nEscolha uma criatura que possa ver dentro do alcance. Faixas amareladas de energia mágica envolvem o alvo. O alvo deve ser bem-sucedido em um teste de resistência de Força ou o deslocamento de voo dele (se houver) cai para 0 pela duração. Uma criatura no ar afetada por esta magia desce com segurança a uma taxa de 60 ft. por rodada até atingir o solo ou a magia terminar.'
    },
    {
        id: 'sp_enhance_ability', name: 'Aprimorar Habilidade', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Vantagem Atr.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (pelo ou pena de uma besta).\n\nVocê toca uma criatura e lhe concede um aprimoramento mágico. Escolha um dos efeitos a seguir; o alvo ganha esse efeito até o fim da magia:\n• Astúcia do Urso: o alvo tem vantagem em testes de Constituição e ganha 2d6 pontos de vida temporários (perdidos ao fim da magia).\n• Graça do Gato: o alvo tem vantagem em testes de Destreza e não sofre dano de queda se cair de 20 ft. ou menos, desde que não esteja incapacitado.\n• Força do Touro: o alvo tem vantagem em testes de Força e sua capacidade de carga é dobrada.\n• Esplendor da Águia: o alvo tem vantagem em testes de Carisma.\n• Rapidez da Raposa: o alvo tem vantagem em testes de Inteligência.\n• Sabedoria da Coruja: o alvo tem vantagem em testes de Sabedoria.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_spiritual_weapon', name: 'Arma Espiritual', level: 2, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'attack', saveStat: '',
        effect: '1d8 Força', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria uma arma espectral flutuante dentro do alcance que permanece pela duração ou até você conjurar esta magia novamente. Ao conjurá-la, você pode fazer um ataque mágico corpo a corpo contra uma criatura a até 5 ft. da arma. Em um acerto, o alvo sofre dano de força igual a 1d8 + seu modificador de atributo de conjuração.\n\nComo uma ação bônus no seu turno, você pode mover a arma até 20 ft. e repetir o ataque contra uma criatura a até 5 ft. dela. A arma pode assumir qualquer forma que você desejar (como um martelo, espada, machado ou maça).\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada dois níveis de espaço acima do 2º.'
    },
    {
        id: 'sp_magic_weapon', name: 'Arma Mágica', level: 2, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Arma +1', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma arma não mágica. Até a magia terminar, essa arma torna-se uma arma mágica, recebendo +1 de bônus nas jogadas de ataque e nas rolagens de dano.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o bônus aumenta para +2. Usando um espaço de 6º círculo ou superior, o bônus aumenta para +3.'
    },
    {
        id: 'sp_knock', name: 'Arrombar', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Destranca', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nEscolha um objeto que você possa ver dentro do alcance. O objeto pode ser uma porta, uma caixa, uma mala, um par de algemas, um cadeado ou outro contêiner que contenha um meio mundano ou mágico de impedir o acesso.\n\nUm alvo que esteja trancado por uma fechadura comum ou que tenha ferrrolhos ou travas tem suas travas destrancadas ou soltas. Se o objeto tiver múltiplas fechaduras, apenas uma delas é destrancada.\n\nSe você escolher um objeto trancado por Tranca Arcana, essa magia fica suprimida por 10 minutos, durante os quais o alvo pode ser aberto e fechado normalmente. Quando você conjura a magia, um estrondo alto, audível a até 300 ft. de você, emana do objeto alvo.'
    },
    {
        id: 'sp_augury', name: 'Augúrio', level: 2, school: 'Adivinhação',
        castingTime: '1m', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Presságio', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (varetas marcadas especialmente, ossos ou outros símbolos de adivinhação no valor mínimo de 25 po).\n\nAo lançar varetas de adivinhação, rolar dados, virar cartas ou usar outro instrumento de adivinhação, você recebe um presságio de uma entidade de outro mundo sobre os resultados de uma ação específica que planeja realizar nos próximos 30 minutos. O Mestre escolhe entre os seguintes presságios:\n• Bem-estar: o resultado será bom.\n• Desgraça: o resultado será ruim.\n• Ambos: o resultado terá tanto aspectos bons quanto ruins.\n• Nada: o resultado não será particularmente bom nem ruim.\n\nA magia não leva em conta nenhuma circunstância possível que possa alterar o resultado, como a conjuração de magias adicionais ou a perda ou ganho de um companheiro. Se conjurar a magia duas ou mais vezes antes de concluir seu próximo descanso longo, há uma chance cumulativa de 25% para cada conjuração após a primeira de você não receber nenhum presságio.'
    },
    {
        id: 'sp_magic_mouth', name: 'Boca Encantada', level: 2, school: 'Ilusão',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Mensagem', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno pedaço de favo de mel e pó de jade no valor de 10 po, consumido pela magia).\n\nVocê implanta uma mensagem dentro de um objeto dentro do alcance, uma mensagem que é proferida quando uma condição desencadeadora ocorre. Escolha um objeto que você possa ver e que não seja vestido ou carregado por outra criatura.\n\nEntão, fale a mensagem, que pode ter até 25 palavras, embora possa levar até 10 minutos para ser proferida. Por fim, determine as circunstâncias que farão a magia disparar. A mensagem só é proferida quando essas circunstâncias ocorrerem, independentemente de quanto tempo passe. O gatilho pode ser tão geral ou tão detalhado quanto desejar, embora deva basear-se em condições visuais ou auditivas que ocorram a até 30 ft. do objeto (ex.: a magia pode ser ativada quando qualquer criatura tocar o objeto ou quando alguém falar uma palavra específica).\n\nQuando a condição ocorre, uma boca mágica surge no objeto e recita a mensagem na sua voz e no mesmo tom que você usou ao gravá-la. Se o objeto tiver uma boca ou lábios, a boca mágica aparece lá. A magia termina assim que concluir a entrega da mensagem (a magia pode ser dissipada antes disso).'
    },
    {
        id: 'sp_blindness_deafness', name: 'Cegueira/Surdez', level: 2, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Cego ou Surdo', notes: 'D: 1m • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê pode cegar ou ensurdecer um adversário. Escolha uma criatura que possa ver dentro do alcance para fazer um teste de resistência de Constituição. Se falhar, o alvo fica cego ou surdo (à sua escolha) pela duração. No fim de cada um dos turnos dele, o alvo pode fazer um teste de resistência de Constituição. Em caso de sucesso, a magia termina.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_continual_flame', name: 'Chama Contínua', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Luz Permanente', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (pó de rubi no valor de 50 po, consumido pela magia).\n\nUma chama, equivalente em brilho a uma tocha, irrompe de um objeto que você tocar. O efeito é permanente, parecendo uma chama comum, mas não cria calor e não precisa de oxigênio. Uma Chama Contínua pode ser coberta ou escondida, mas não pode ser apagada ou dissipada.'
    },
    {
        id: 'sp_tashas_mind_whip', name: 'Chicote Mental de Tasha', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'INT',
        effect: '3d6 Psíquico', notes: 'D: 1 rd • V',
        concentration: false, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V.\n\nVocê estala um chicote psíquico na mente de uma criatura que possa ver dentro do alcance. O alvo deve fazer um teste de resistência de Inteligência. Em falha, o alvo sofre 3d6 de dano psíquico e não pode fazer uma reação até o fim do seu próximo turno. Além disso, no próximo turno dele, ele deve escolher entre realizar uma ação, uma ação bônus ou se mover; ele só pode fazer o que escolher. Em sucesso, o alvo sofre metade do dano e não sofre os outros efeitos.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 2º. As criaturas devem estar a até 30 ft. umas das outras quando você as mirar.'
    },
    {
        id: 'sp_find_steed', name: 'Convocar Montaria', level: 2, school: 'Conjuração',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê invoca um espírito que assume a forma de uma montaria extraordinariamente inteligente, forte e leal, criando um vínculo duradouro com ela. Aparecendo em um espaço desocupado dentro do alcance, a montaria assume uma forma à sua escolha, como a de um cavalo de guerra, um pônei, um camelo, um alce ou um mastim (o Mestre pode permitir outras montarias). A montaria usa as estatísticas da criatura escolhida, mas se sua Inteligência for 5 ou menor, ela passa a ter Inteligência 6 e ganha a capacidade de compreender um idioma à sua escolha que você fale.\n\nVocê controla a montaria em combate. Enquanto a montaria estiver a até 1 milha de você, vocês podem se comunicar telepaticamente. Enquanto montado nela, qualquer magia que você conjurar que tenha como alvo apenas você também pode ter como alvo a montaria. A montaria desaparece quando cai a 0 PV, quando você dispensa o efeito com uma ação ou quando você morre, retornando ao seu plano natal.'
    },
    {
        id: 'sp_cordon_of_arrows', name: 'Cordão de Flechas', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '5 ft.', hitType: 'save', saveStat: 'DES',
        effect: '1d6 Perf. (×4)', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (quatro flechas ou virotes).\n\nVocê finca quatro munições não mágicas no chão dentro do alcance e concede a elas o poder de disparar magicamente contra inimigos que se aproximarem. Até a magia terminar, sempre que uma criatura além de você se mover para um espaço a até 30 ft. da munição fincada e você puder vê-la, uma das munições dispara nela. O alvo deve fazer um teste de resistência de Destreza, sofrendo 1d6 de dano perfurante em falha, ou metade desse dano em sucesso. A munição é então destruída.\n\nA magia termina quando você não tiver mais munições restantes na área.\n\nAo conjurar esta magia, você pode escolher qualquer número de criaturas que possa ver e impedir que a magia dispare neles.\n\nEm Níveis Superiores: O número de munições que você pode encantar aumenta em dois para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_crown_of_madness', name: 'Coroa da Loucura', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm humanoide que você possa ver dentro do alcance deve ser bem-sucedido em um teste de resistência de Sabedoria ou ficará enfeitiçado por você pela duração. Uma coroa de ferro distorcido e chamas roxas aparece na cabeça do alvo, e uma expressão louca brilha em seus olhos.\n\nA criatura enfeitiçada deve usar sua ação antes de se mover em cada um dos seus turnos para realizar um ataque corpo a corpo contra uma criatura diferente de si mesma que você designar mentalmente. O alvo pode agir normalmente neste turno após realizar o ataque.\n\nEm cada um dos seus turnos subsequentes, você deve usar sua ação para manter o controle sobre o alvo, ou a magia termina. Além disso, o alvo pode fazer um teste de resistência de Sabedoria no fim de cada um dos seus turnos. Em sucesso, a magia termina.'
    },
    {
        id: 'sp_dust_devil', name: 'Demônio de Poeira', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '1d8 Concussão', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (uma pitada de poeira).\n\nEscolha um espaço desocupado no chão que possa ver dentro do alcance. Um redemoinho elemental de tamanho Pequeno (um cubo de 5 ft.) surge no espaço e dura pela duração.\n\nQualquer criatura que terminar seu turno a até 5 ft. do redemoinho deve fazer um teste de resistência de Força. Em falha, a criatura sofre 1d8 de dano de concussão e é empurrada até 10 ft. para longe do redemoinho. Em sucesso, sofre metade do dano e não é empurrada.\n\nComo uma ação bônus, você pode mover o redemoinho até 30 ft. em qualquer direção. Se ele se mover sobre areia, poeira, solo solto ou cascalho, suga o material para dentro e forma uma nuvem de detritos que obscurece levemente seu espaço e a área a até 5 ft. dele até o início do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_shatter', name: 'Despedaçar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '3d8 Trovão', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma lasca de mica).\n\nUm som estrondoso e repentino, dolorosamente intenso, origina-se de um ponto à sua escolha dentro do alcance. Cada criatura em uma esfera de 10 ft. de raio centrada naquele ponto deve fazer um teste de resistência de Constituição. Uma criatura sofre 3d8 de dano de trovão em falha, ou metade desse dano em sucesso. Uma criatura feita de material inorgânico, como pedra, cristal ou metal, tem desvantagem neste teste de resistência.\n\nUm objeto não mágico que não esteja sendo vestido ou carregado também sofre o dano se estiver na área da magia.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_detect_thoughts', name: 'Detectar Pensamentos', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: 'Ler Mentes', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma moeda de cobre).\n\nPela duração, você pode ler os pensamentos de certas criaturas. Ao conjurar a magia, você pode focar sua mente em qualquer criatura que possa ver a até 30 ft. de você. Você não consegue ler os pensamentos de uma criatura se ela não conhecer nenhum idioma ou se tiver Inteligência 3 ou menor.\n\nInicialmente, você aprende os pensamentos superficiais da criatura — o que está mais presente em sua mente no momento. Como uma ação, você pode focar sua mente em uma criatura diferente ou tentar sondar mais fundo na mesma criatura. Se sondar mais fundo, o alvo deve fazer um teste de resistência de Sabedoria. Se falhar, você ganha percepção sobre seu raciocínio (se houver), seu estado emocional e algo que ocupe sua mente (como uma preocupação, algo que ama ou algo que odeia). Se passar, a magia termina. Em qualquer caso, o alvo sabe que você está sondando sua mente, e a menos que mova sua atenção para outra criatura, o alvo pode usar sua ação no turno dele para fazer um teste de Inteligência contra sua CD de magia; em sucesso, a magia termina.\n\nVocê também pode usar esta magia para detectar a presença de criaturas pensantes que não possa ver. Enquanto estiver concentrado, você pode usar sua ação para vasculhar a área a até 30 ft. de você. A magia encerra se você encontrar uma criatura com Inteligência maior que 3. Você sabe que há uma criatura pensante ali, mas não sabe onde ela está até poder vê-la (a magia pode ser bloqueada por 1 ft. de pedra, 1 polegada de metal, folha de chumbo ou 3 ft. de madeira/terra).'
    },
    {
        id: 'sp_branding_smite', name: 'Destruição Marcante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+2d6 Radiante', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque com arma antes de a magia terminar, sua arma cintila com luz astral quando você atinge. O ataque causa 2d6 de dano radiante extra ao alvo, que se torna visível se estiver invisível, e o alvo emite penumbra em um raio de 5 ft. e não pode ficar invisível até a magia terminar.\n\nEm Níveis Superiores: O dano extra aumenta em 1d6 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_find_traps', name: 'Encontrar Armadilhas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Detecção', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê sente a presença de qualquer armadilha dentro do alcance que esteja na linha de visão. Uma armadilha, para os propósitos desta magia, inclui qualquer coisa que cause um efeito repentino ou inesperado que você considere prejudicial ou indesejável, especificamente concebido como tal por seu criador. Assim, a magia sentiria uma área afetada pela magia Alarme ou Glifo de Vigilância, mas não um piso fraco natural ou uma fossa aberta.\n\nEsta magia simplesmente revela que uma armadilha está presente. Você não aprende a localização de cada armadilha, mas aprende a natureza geral do perigo representado por qualquer armadilha que sentir.'
    },
    {
        id: 'sp_enthrall', name: 'Cativar', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Distração', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê tece uma sequência de palavras distrativas, fazendo com que criaturas à sua escolha que você possa ver dentro do alcance fiquem fixadas em você. O alvo deve ser bem-sucedido em um teste de resistência de Sabedoria ou terá desvantagem em testes de Sabedoria (Percepção) feitos para perceber qualquer criatura além de você até a magia terminar. A magia termina se você não puder mais ver o alvo ou se ele não puder mais ouvi-lo.\n\nCriaturas que não puderem ser enfeitiçadas são imunes a este efeito.'
    },
    {
        id: 'sp_darkness', name: 'Escuridão', level: 2, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 15 ft.', notes: 'D: 10m • V/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, M (pelo de morcego e um pedaço de carvão ou breu).\n\nEscuridão mágica se espalha a partir de um ponto à sua escolha dentro do alcance para preencher uma esfera de 15 ft. de raio pela duração. A escuridão se espalha contornando cantos. Uma criatura com Visão no Escuro não pode enxergar através dessa escuridão, e luz não mágica não consegue iluminá-la.\n\nSe o ponto escolhido for em um objeto que você esteja segurando ou em um objeto que não esteja sendo vestido ou carregado, a escuridão segue o objeto e move-se com ele. Cobrir completamente a fonte da escuridão com um objeto opaco, como uma tigela ou um elmo, bloqueia a escuridão.\n\nSe qualquer parte da área desta magia sobrepor-se a uma área de luz criada por uma magia de 2º círculo ou inferior, a magia que criou a luz é dissipada.'
    },
    {
        id: 'sp_flaming_sphere', name: 'Esfera Flamejante', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Fogo', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de sebo, uma pitada de enxofre e uma gota de óleo).\n\nUma esfera de fogo com 5 ft. de diâmetro aparece em um espaço desocupado à sua escolha dentro do alcance e dura pela duração. Qualquer criatura que terminar seu turno a até 5 ft. da esfera deve fazer um teste de resistência de Destreza. A criatura sofre 2d6 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nComo uma ação bônus, você pode mover a esfera até 30 ft. Ao fazer isso, pode abalroar criaturas, mas não pode fazê-lo mais de uma vez por turno. Quando você move a esfera, ela empurra criaturas de seu espaço e cada criatura a até 5 ft. dela deve fazer um teste de resistência de Destreza, sofrendo 2d6 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nA esfera incendeia objetos inflamáveis não vestidos ou carregados e emite luz plena em um raio de 20 ft. e penumbra por mais 20 ft.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_mind_spike', name: 'Espinho Mental', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '3d8 Psíquico', notes: 'D: 1h • S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: S.\n\nVocê crava uma lança de energia psíquica na mente de uma criatura que possa ver dentro do alcance. O alvo deve fazer um teste de resistência de Sabedoria, sofrendo 3d8 de dano psíquico em falha, ou metade desse dano em sucesso. Você também sempre sabe a localização do alvo pela duração, mas apenas enquanto ambos estiverem no mesmo plano de existência. Enquanto tiver esse conhecimento, o alvo não pode se esconder de você e, se estiver invisível ou oculto, não ganha nenhum benefício contra suas jogadas de ataque ou percepção.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_healing_spirit', name: 'Espírito Curativo', level: 2, school: 'Conjuração',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d6 Cura', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê invoca um espírito da natureza para aliviar os feridos. O espírito intangível aparece em um espaço desocupado que possa ver dentro do alcance e dura pela duração. Sempre que você usar uma ação bônus, você pode mover o espírito até 30 ft. para um espaço desocupado que possa ver.\n\nO espírito cura 1d6 de pontos de vida para qualquer criatura que começar seu turno no mesmo espaço que ele ou que entrar no espaço dele pela primeira vez em um turno. O espírito pode curar um número de vezes igual a 1 + seu modificador de atributo de conjuração (mínimo de duas vezes). Depois de curar esse número de vezes, o espírito desaparece.\n\nEm Níveis Superiores: A cura aumenta em 1d6 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_heat_metal', name: 'Esquentar Metal', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: '2d8 Fogo', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de ferro e uma chama).\n\nEscolha um objeto de metal manufaturado que você possa ver dentro do alcance, como uma arma de metal ou uma armadura pesada ou média de metal. Você faz com que o objeto fique incandescente. Qualquer criatura em contato físico com o objeto sofre 2d8 de dano de fogo ao conjurar a magia.\n\nAté a magia terminar, você pode usar uma ação bônus em cada um dos seus turnos para causar esse dano novamente ao alvo.\n\nSe uma criatura estiver segurando ou vestindo o objeto e sofrer o dano dele, a criatura deve ser bem-sucedida em um teste de resistência de Constituição ou largará o objeto se puder. Se não largar ou não puder largar o objeto, tem desvantagem em jogadas de ataque e testes de habilidade até o início do seu próximo turno.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_skywrite', name: 'Escrita Celeste', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Visão', hitType: 'none', saveStat: '',
        effect: 'Mensagem Céu', notes: 'D: 1h • V/S',
        concentration: true, ritual: true, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê faz com que até dez palavras se formem em uma faixa de nuvens no céu dentro do alcance. As palavras parecem ter sido feitas com o céu e permanecem pela duração ou até o vento dissipá-las. A magia termina se você perder a concentração.\n\nA mensagem pode ser lida até o fim da duração, mas um vento forte (como o de Vento Protetor ou uma tempestade) pode dispersar as nuvens e encerrar a magia mais cedo.'
    },
    {
        id: 'sp_melfs_acid_arrow', name: 'Flecha Ácida de Melf', level: 2, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'attack', saveStat: '',
        effect: '4d4+2d4 Ácido', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (ruibarbo em pó e a estômago de uma víbora).\n\nUm dardo verde brilhante dispara em direção a um alvo dentro do alcance e explode em uma chuva de ácido. Faça um ataque mágico à distância contra o alvo. Em um acerto, o alvo sofre 4d4 de dano de ácido imediatamente e 2d4 de dano de ácido no fim do seu próximo turno. Em um erro, a flecha respinga no alvo e causa metade do dano inicial, mas nenhum dano no fim do próximo turno.\n\nEm Níveis Superiores: O dano (tanto inicial quanto posterior) aumenta em 1d4 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_phantasmal_force', name: 'Força Fantasmagórica', level: 2, school: 'Ilusão',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'INT',
        effect: '1d6 Psíquico/rd', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de lã).\n\nVocê cria uma ilusão que se enraíza na mente de uma criatura que possa ver dentro do alcance. O alvo deve fazer um teste de resistência de Inteligência. Em falha, você cria uma ilusão sensorial de um objeto, criatura ou outro fenômeno visível que não seja maior que um cubo de 10 ft. e que seja visível apenas para o alvo pela duração. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nA ilusão inclui som, temperatura e outros estímulos sensoriais, também visíveis apenas para o alvo. O alvo pode usar sua ação para examinar a ilusão com um teste de Inteligência (Investigação) contra sua CD de magia. Se passar, o alvo percebe que a ilusão é falsa.\n\nEnquanto afetado pela magia, o alvo trata a ilusão como se fosse real. O alvo racionaliza qualquer resultado ilógico de interagir com a ilusão. Por exemplo, um alvo tentando atravessar uma ponte ilusória que desaba sob ele cai no ar, mas pensa que o rio o carregou.\n\nUma criatura afetada pode até sofrer dano da ilusão se a ilusão for de uma criatura ou perigo que aparentemente possa feri-la. A cada turno seu pela duração, se a ilusão estiver na área do alvo ou adjacente a ela, a ilusão pode lidar com o alvo, causando 1d6 de dano psíquico se o alvo estiver na área da ilusão ou em contato com ela, desde que o alvo possa ver ou sentir a ilusão. O alvo percebe esse dano como um tipo apropriado para a ilusão.'
    },
    {
        id: 'sp_hold_person', name: 'Imobilizar Pessoa', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Paralisado', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pequena peça de ferro reta).\n\nEscolha um humanoide que você possa ver dentro do alcance. O alvo deve ser bem-sucedido em um teste de resistência de Sabedoria ou ficará paralisado pela duração. No fim de cada um dos turnos dele, o alvo pode fazer outro teste de resistência de Sabedoria. Em caso de sucesso, a magia termina no alvo.\n\nEm Níveis Superiores: Você pode mirar um humanoide adicional para cada nível de espaço acima do 2º. Os humanoides devem estar a até 30 ft. uns dos outros quando você os mirar.'
    },
    {
        id: 'sp_aganazzars_scorcher', name: 'Incinerador de Aganazzar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Fogo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (uma escama de dragão vermelha).\n\nUma linha de fogo flamejante de 30 ft. de comprimento e 5 ft. de largura emana de você em uma direção à sua escolha. Cada criatura na linha deve fazer um teste de resistência de Destreza, sofrendo 3d8 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_invisibility', name: 'Invisibilidade', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Invisível', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um cílio dentro de goma arábica).\n\nUma criatura que você tocar torna-se invisível até a magia terminar. Tudo o que o alvo estiver vestindo ou carregando fica invisível enquanto estiver na posse da criatura.\n\nA magia termina para um alvo que atacar ou conjurar uma magia.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_summon_beast', name: 'Invocar Besta', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (uma pena, um tufo de pelo e um musgo dentro de uma bellota dourada no valor de 200 po).\n\nVocê invoca um espírito bestial. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Bestial (Ar, Terra ou Água). Quando você conjura a magia, escolha um ambiente: Ar, Terra ou Água. A criatura assemelha-se a uma besta da sua escolha que habita o ambiente escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_flame_blade', name: 'Lâmina Flamejante', level: 2, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '3d6 Fogo', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma folha de sumagre).\n\nVocê evoca uma lâmina flamejante na sua mão livre. A lâmina, semelhante em tamanho e formato a uma cimitarra, dura pela duração. Se você soltar a lâmina, ela desaparece, mas você pode invocá-la novamente com uma ação bônus.\n\nVocê pode usar sua ação para fazer um ataque mágico corpo a corpo com a lâmina flamejante. Em um acerto, o alvo sofre 3d6 de dano de fogo.\n\nA lâmina flamejante emite luz plena em um raio de 10 ft. e penumbra por mais 10 ft.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada dois níveis de espaço acima do 2º.'
    },
    {
        id: 'sp_shadow_blade', name: 'Lâmina Sombria', level: 2, school: 'Ilusão',
        castingTime: '1BA', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '2d8 Psíquico', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê tece fios de escuridão para criar uma espada feita de sombras solidificadas na sua mão. Essa espada mágica dura até a magia terminar. Ela conta como uma arma corpo a corpo simples com a qual você é proficiente. Ela causa 2d8 de dano psíquico em um acerto e tem as propriedades acuidade, leve e arremesso (alcance de 20/60 ft.). Além disso, quando você usa a espada para atacar uma criatura que esteja na penumbra ou na escuridão, você faz a jogada de ataque com vantagem.\n\nSe você soltar a arma ou arremessá-la, ela desaparece ao fim do turno. A menos que você encerre a magia de outra forma, você pode usar uma ação bônus para fazer a espada reaparecer na sua mão.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 3º ou 4º círculo, o dano aumenta para 3d8. Se usar um espaço de 5º ou 6º círculo, o dano aumenta para 4d8. E se usar um espaço de 7º círculo ou superior, o dano aumenta para 5d8.'
    },
    {
        id: 'sp_levitate', name: 'Levitação', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Levitar 20 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno laço de couro ou um anel de ouro com um cabo de ouro em forma de taça).\n\nUma criatura ou objeto à sua escolha que você possa ver dentro do alcance sobe verticalmente, até 20 ft., e permanece suspenso ali pela duração. A magia pode levitar um objeto que pese até 500 lb. Uma criatura que não queira ser afetada pode fazer um teste de resistência de Constituição para evitar a magia.\n\nO alvo pode se mover apenas empurrando ou puxando contra um objeto fixo ou superfície ao seu alcance (como uma parede ou teto), o que permite que ele se mova. Você pode mudar a altitude do alvo em até 20 ft. em qualquer direção como parte do seu movimento. Se for o alvo, você pode se mover para cima ou para baixo como parte do seu movimento. Caso contrário, pode usar sua ação para mover o alvo, o que deve ser uma criatura que você possa ver dentro do alcance.\n\nQuando a magia termina, o alvo flutua suavemente até o chão, caso ainda esteja no ar.'
    },
    {
        id: 'sp_locate_animals_or_plants', name: 'Localizar Animais ou Plantas', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 5 mi', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de pelo de cão de caça).\n\nDescreva ou nomeie um tipo específico de besta ou planta. Você sente na mente a direção e a distância para a criatura ou planta mais próxima desse tipo dentro de 5 milhas, se houver alguma.'
    },
    {
        id: 'sp_locate_object', name: 'Localizar Objeto', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 1.000 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um galho bifurcado).\n\nDescreva ou nomeie um objeto que seja familiar a você. Você sente a direção para o objeto, desde que ele esteja a até 1.000 ft. de você. Se o objeto estiver em movimento, você sabe a direção do movimento dele.\n\nA magia pode localizar um objeto específico conhecido por você, desde que você já o tenha visto de perto — a até 30 ft. — pelo menos uma vez. Alternativamente, a magia pode localizar o objeto mais próximo de um tipo específico, como um certo tipo de roupa, joia, mobília, ferramenta ou arma.\n\nEsta magia não pode localizar um objeto se qualquer espessura de chumbo, mesmo uma folha fina, bloquear um caminho direto entre você e o objeto.'
    },
    {
        id: 'sp_gust_of_wind', name: 'Lufada de Vento', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'FOR',
        effect: 'Empurrão 15 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma semente de legume).\n\nUma linha de vento forte com 60 ft. de comprimento e 10 ft. de largura sopra a partir de você em uma direção à sua escolha pela duração. Cada criatura que iniciar seu turno na linha deve ser bem-sucedida em um teste de resistência de Força ou será empurrada 15 ft. para longe de você em uma direção seguindo a linha.\n\nQualquer criatura na linha deve gastar 2 ft. de movimento para cada 1 ft. que mover quando se mover para longe de você.\n\nO vento dispersa gases ou vapores e extingue velas, tochas e fontes semelhantes de chama não mágica na área. Ele faz chamas protegidas, como as de lanternas, dançarem descontroladamente e tem 50% de chance de extingui-las.\n\nComo uma ação bônus em cada um dos seus turnos antes de a magia terminar, você pode mudar a direção na qual a linha sopra a partir de você.'
    },
    {
        id: 'sp_animal_messenger', name: 'Mensageiro Animal', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Mensagem', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: true, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de comida).\n\nAtravés desta magia, você pode usar um animal para entregar uma mensagem. Escolha uma besta Miúda que você possa ver dentro do alcance, como um esquilo, um corvo azul ou um morcego. Você especifica um local, que você deve ter visitado, e um recipiente ou uma criatura que seja claramente descrita. Você entrega uma mensagem de até vinte e cinco palavras. A besta alvo viaja pelo tempo da magia em direção ao local especificado, cobrindo cerca de 25 milhas em 24 horas, ou 50 milhas se a besta puder voar.\n\nQuando a besta chega, ela entrega sua mensagem à criatura que você descreveu, recitando a mensagem com sua voz. A besta fala apenas com criaturas que correspondam à descrição que você deu. Se a besta não chegar ao destino antes de a magia terminar, a mensagem é perdida e a besta retorna ao lugar onde você conjurou a magia.\n\nEm Níveis Superiores: A duração da magia aumenta em 48 horas para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_misty_step', name: 'Passo Nebuloso', level: 2, school: 'Conjuração',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Teleporte 30 ft.', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nBrevemente envolto por uma névoa prateada, você se teleporta até 30 ft. para um espaço desocupado que você possa ver.'
    },
    {
        id: 'sp_pass_without_trace', name: 'Passos sem Pegadas', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+10 Furtiv.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (cinzas de uma folha de visco queimada e um raminho de abeto).\n\nUm véu de sombras e silêncio emana de você, ocultando você e seus companheiros da detecção. Pela duração, cada criatura à sua escolha a até 30 ft. de você (incluindo você) ganha +10 de bônus em testes de Destreza (Furtividade) e não pode ser rastreada, exceto por meios mágicos. Uma criatura que receba este bônus não deixa pegadas ou outros vestígios de sua passagem.'
    },
    {
        id: 'sp_spider_climb', name: 'Patas de Aranha', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Escalada', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de betume e uma aranha).\n\nAté a magia terminar, uma criatura voluntária que você tocar ganha a capacidade de mover-se para cima, para baixo e através de superfícies verticais e de cabeça para baixo ao longo de tetos, mantendo as mãos livres. O alvo também ganha um deslocamento de escalada igual ao seu deslocamento de caminhada.'
    },
    {
        id: 'sp_barkskin', name: 'Pele de Árvore', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'CA mín. 16', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um punhado de casca de carvalho).\n\nVocê toca uma criatura voluntária. Até a magia terminar, a pele do alvo torna-se áspera como a casca de uma árvore, e a CA do alvo não pode ser menor que 16, não importa qual armadura ele esteja vestindo.'
    },
    {
        id: 'sp_pyrotechnics', name: 'Pirotecnia', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Cego ou Fumaça', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nEscolha uma área de chama não mágica que possa ver dentro do alcance e que caiba em um cubo de 5 ft. Você pode extinguir o fogo nessa área e criar fogos de artifício ou fumaça:\n• • Fogos de Artifício: lampejos de luz explodem a partir do alvo. Cada criatura a até 10 ft. do alvo deve ser bem-sucedida em um teste de resistência de Constituição ou ficará cega até o fim do seu próximo turno.\n• Fumaça: uma fumaça espessa e escura se espalha a partir do alvo em um raio de 20 ft., contornando cantos. A área da fumaça fica densamente obscurecida. A fumaça dura por 1 minuto ou até um vento forte dissipá-la.'
    },
    {
        id: 'sp_protection_from_poison', name: 'Proteção contra Veneno', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Resist. Veneno', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura. Se ela estiver envenenada, você neutraliza o veneno. Se mais de um veneno estiver afetando o alvo, você neutraliza um veneno que saiba estar presente, ou neutraliza um aleatoriamente.\n\nPela duração, o alvo tem vantagem em testes de resistência para evitar ou encerrar a condição envenenado e tem resistência contra dano de veneno.'
    },
    {
        id: 'sp_scorching_ray', name: 'Raio Ardente', level: 2, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'attack', saveStat: '',
        effect: '2d6 Fogo (×3)', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria três raios de fogo e os arremessa contra alvos dentro do alcance. Você pode arremessá-los contra um alvo ou contra vários.\n\nFaça um ataque mágico à distância para cada raio. Em um acerto, o alvo sofre 2d6 de dano de fogo.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 3º círculo ou superior, você cria um raio adicional para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_ray_of_enfeeblement', name: 'Raio do Enfraquecimento', level: 2, school: 'Necromancia',
        castingTime: '1A', range: '60 ft.', hitType: 'attack', saveStat: 'CON',
        effect: 'Metade Dano FOR', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUm feixe de energia negra emana do seu dedo em direção a uma criatura dentro do alcance. Faça um ataque mágico à distância contra o alvo. Em um acerto, o alvo causa apenas metade do dano em ataques com arma que usem Força até a magia terminar.\n\nNo fim de cada um dos turnos dele, o alvo pode fazer um teste de resistência de Constituição contra a magia. Em sucesso, a magia termina.'
    },
    {
        id: 'sp_moonbeam', name: 'Raio Lunar', level: 2, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON',
        effect: '2d10 Radiante', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma semente de moonseed e um pedaço de feldspato opalescente).\n\nUm feixe prateado de luz pálida brilha para baixo em um cilindro de 5 ft. de raio e 40 ft. de altura, centrado em um ponto dentro do alcance. Até a magia terminar, penumbra preenche o cilindro.\n\nQuando uma criatura entra na área da magia pela primeira vez em um turno ou inicia seu turno lá, ela é envolvida por chamas fantasmagóricas que causam dor intensa. Ela deve fazer um teste de resistência de Constituição. Em falha, sofre 2d10 de dano radiante; em sucesso, sofre metade desse dano. Uma criatura metamorfa (como um licantropo) faz este teste de resistência com desvantagem. Se falhar, também reverte à sua forma original e não pode assumir outra forma até sair da luz da magia.\n\nEm cada um dos seus turnos após conjurar a magia, você pode usar uma ação para mover o feixe até 60 ft. em qualquer direção.\n\nEm Níveis Superiores: O dano aumenta em 1d10 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_mirror_image', name: 'Reflexos', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '3 Duplicatas', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nTrês duplicatas ilusórias de você aparecem no seu espaço. Até a magia terminar, as duplicatas se movem com você e imitam suas ações, mudando de posição para tornar impossível saber qual imagem é real. Você pode usar sua ação para dissipar as duplicatas ilusórias.\n\nCada vez que uma criatura mirar você com um ataque durante a duração da magia, role um d20 para determinar se o ataque mira uma de suas duplicatas em vez de você.\n\nSe você tiver três duplicatas, deve rolar 6 ou mais para mudar o alvo do ataque para uma duplicata. Com duas duplicatas, deve rolar 8 ou mais. Com uma duplicata, deve rolar 11 ou mais.\n\nA CA de uma duplicata é igual a 10 + seu modificador de Destreza. Se um ataque atingir uma duplicata, ela é destruída. Uma duplicata só pode ser destruída por um ataque que a acerte. Ela ignora todos os outros danos e efeitos. A magia termina quando todas as três duplicatas forem destruídas.\n\nUma criatura não é afetada por esta magia se não puder enxergar, se depender de sentidos além da visão (como visão às cegas) ou se puder perceber através de ilusões (como com Visão Verdadeira).'
    },
    {
        id: 'sp_gentle_repose', name: 'Repouso Tranquilo', level: 2, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Preservar Corpo', notes: 'D: 10 dias • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de sal e uma moeda de cobre colocada em cada olho do cadáver, que devem permanecer lá pela duração).\n\nVocê toca um cadáver ou outros restos mortais. Pela duração, o alvo fica protegido contra decomposição e não pode se tornar um morto-vivo.\n\nA magia também estende efetivamente o limite de tempo para reviver o alvo da morte, pois os dias passados sob os efeitos desta magia não contam para o limite de tempo de magias como Revivificar.'
    },
    {
        id: 'sp_lesser_restoration', name: 'Restauração Menor', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Cura Condição', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura e pode encerrar uma doença ou uma condição que a esteja afligindo. A condição pode ser cego, surdo, paralisado ou envenenado.'
    },
    {
        id: 'sp_beast_sense', name: 'Sentido Bestial', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Sentidos', notes: 'D: 1h • S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: S.\n\nVocê toca uma besta voluntária. Até o fim da magia, você pode usar sua ação para ver através dos olhos da besta e ouvir o que ela ouve, continuando a fazer isso até usar sua ação para retornar aos seus próprios sentidos.\n\nEnquanto perceber através dos sentidos da besta, você ganha os benefícios de quaisquer sentidos especiais que ela possua, embora fique cego e surdo ao seu próprio entorno.'
    },
    {
        id: 'sp_silence', name: 'Silêncio', level: 2, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Esfera 20 ft.', notes: 'D: 10m • V/S',
        concentration: true, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nPela duração, nenhum som pode ser criado dentro ou atravessar uma esfera de 20 ft. de raio centrada em um ponto à sua escolha dentro do alcance. Qualquer criatura ou objeto inteiramente dentro da esfera é imune a dano de trovão, e criaturas ficam surdas enquanto estiverem inteiramente dentro dela. Conjurar uma magia que inclua um componente verbal é impossível lá dentro.'
    },
    {
        id: 'sp_dragons_breath', name: 'Sopro do Dragão', level: 2, school: 'Transmutação',
        castingTime: '1BA', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Elemental', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (um pimentão).\n\nVocê toca uma criatura voluntária e lhe concede a habilidade de exalar energia mágica de sua boca, desde que tenha uma boca. Escolha ácido, frio, fogo, elétrico ou veneno. Até a magia terminar, a criatura pode usar uma ação para exalar energia em um cone de 15 ft. Cada criatura na área deve fazer um teste de resistência de Destreza, sofrendo 3d6 de dano do tipo escolhido em falha, ou metade desse dano em sucesso.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_suggestion', name: 'Sugestão', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Controle', notes: 'D: 8h • V/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, M (uma língua de cobra e um pedaço de favo de mel ou uma gota de azeite doce).\n\nVocê sugere um curso de atividade (limitado a uma ou duas frases) e influencia magicamente uma criatura que você possa ver dentro do alcance que possa ouvi-lo e compreendê-lo. Criaturas que não podem ser enfeitiçadas são imunes a este efeito. A sugestão deve ser formulada de modo a tornar a ação plausível. Pedir para a criatura se esfaquear, jogar-se sobre uma lança, imolar-se ou realizar algum outro ato obviamente prejudicial anula a magia.\n\nO alvo deve fazer um teste de resistência de Sabedoria. Em caso de falha, ele persegue o curso de ação descrito da melhor forma possível pela duração. A ação sugerida pode continuar por toda a duração. Se a atividade puder ser concluída em menos tempo, a magia termina quando o alvo termina o que foi pedido.\n\nVocê também pode especificar condições que disparem uma atividade especial durante a duração. Por exemplo, você pode sugerir que um cavaleiro dê seu cavalo de guerra ao primeiro mendigo que encontrar. Se a condição não for cumprida antes de a magia terminar, a atividade não é realizada.\n\nSe você ou qualquer um de seus companheiros causar dano ao alvo, a magia termina.'
    },
    {
        id: 'sp_web', name: 'Teia', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Impedido', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de teia de aranha).\n\nVocê conjura uma massa de teias espessas e aderentes em um ponto à sua escolha dentro do alcance. As teias preenchem um cubo de 20 ft. a partir daquele ponto pela duração. As teias tornam sua área terreno difícil e obscurecem levemente a área.\n\nSe as teias não estiverem ancoradas entre duas massas sólidas (como paredes ou árvores) ou dispostas em um piso, parede ou teto, a massa de teias desaba sobre si mesma, e a magia termina no início do seu próximo turno. Teias que cobrem uma superfície plana têm apenas 5 ft. de profundidade.\n\nCada criatura que iniciar seu turno nas teias ou entrar nelas durante seu turno deve fazer um teste de resistência de Destreza. Em falha, a criatura fica impedida enquanto permanecer nas teias ou até se libertar.\n\nUma criatura impedida pelas teias pode usar sua ação para fazer um teste de Força contra sua CD de magia. Se passar, não está mais impedida.\n\nAs teias são inflamáveis. Qualquer cubo de 5 ft. de teias exposto ao fogo queima em 1 rodada, causando 2d4 de dano de fogo a qualquer criatura que inicie seu turno nas chamas.'
    },
    {
        id: 'sp_rope_trick', name: 'Truque da Corda', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Abrigo Extra', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (pedaços de corda trançada, um pedaço de madeira de bordo e um fio de prata).\n\nVocê toca um pedaço de corda que tenha até 60 ft. de comprimento. Uma extremidade da corda então sobe para o ar até que a corda inteira fique pendurada perpendicularmente ao solo, como se estivesse presa a um gancho invisível.\n\nNa extremidade superior da corda, uma abertura invisível de 3 ft. por 5 ft. se abre para um espaço extradimensional que dura até a magia terminar.\n\nO espaço extradimensional pode ser alcançado escalando a corda. O espaço pode abrigar até oito criaturas Médias ou menores. Ataques e magias não podem atravessar a abertura em nenhuma direção, mas criaturas dentro do espaço podem enxergar através dela. Qualquer coisa dentro do espaço extradimensional é ejetada para fora quando a magia termina.'
    },
    {
        id: 'sp_warding_wind', name: 'Vento Protetor', level: 2, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Aura Vento', notes: 'D: 10m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V.\n\nUm manto de ventos fortes (20 milhas por hora) envolve você em um raio de 10 ft. e move-se com você, centrando-se em você pela duração.\n\nO vento dura pela duração, mas você pode encerrá-lo com uma ação bônus, e ele é suprimido se você ficar incapacitado. O vento afeta a área ao redor das seguintes maneiras:\n• Ensurdece você e outras criaturas na área.\n• Extingue chamas não mágicas protegidas na área que sejam do tamanho de uma tocha ou menores.\n• Impede que criaturas na área sejam afetadas por ataques com armas à distância.\n• Torna a área terreno difícil para criaturas além de você.\n• Dispersa vapores, gases e névoa que possam ser dispersos por vento forte.'
    },
    {
        id: 'sp_warding_bond', name: 'Vínculo Protetor', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1 CA/TR / Resist.', notes: 'D: 1h • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um par de anéis de platina no valor mínimo de 50 po cada, que você e o alvo devem usar pela duração).\n\nEsta magia protege uma criatura voluntária que você tocar e cria uma conexão mística entre você e o alvo até a magia terminar. Enquanto o alvo estiver a até 60 ft. de você, ele ganha +1 de bônus na CA, +1 de bônus nos testes de resistência e resistência contra todo dano. Além disso, toda vez que ele sofrer dano, você sofre a mesma quantidade de dano.\n\nA magia termina se você cair a 0 pontos de vida ou se você e o alvo se separarem por mais de 60 ft. Ela também é encerrada se a magia for conjurada novamente em qualquer uma das criaturas conectadas.'
    },
    {
        id: 'sp_darkvision', name: 'Visão no Escuro', level: 2, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Visão 60 ft.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de cenoura seca ou uma ágata).\n\nVocê toca uma criatura voluntária para lhe conceder a habilidade de enxergar no escuro. Pela duração, essa criatura tem Visão no Escuro em um raio de 60 ft.'
    },
    {
        id: 'sp_zone_of_truth', name: 'Zona da Verdade', level: 2, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Esfera 15 ft.', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria uma esfera mágica com 15 ft. de raio centrada em um ponto à sua escolha dentro do alcance. Até a magia terminar, uma criatura que entra na área da magia pela primeira vez em um turno ou inicia seu turno lá deve fazer um teste de resistência de Carisma. Se falhar, a criatura não pode falar uma mentira deliberada enquanto estiver dentro do raio. Você sabe se cada criatura passou ou falhou neste teste de resistência.\n\nUma criatura afetada está ciente da magia e, portanto, pode evitar responder a perguntas às quais normalmente responderia com uma mentira. Tal criatura pode ser evasiva em suas respostas, contanto que permaneça dentro dos limites da verdade.'
    },
    {
        id: 'sp_blur', name: 'Nublar', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Desv. Ataques', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nSeu corpo torna-se borrado, mudando e oscilando para os outros. Pela duração, qualquer criatura tem desvantagem nas jogadas de ataque contra você. Um atacante é imune a este efeito se não depender da visão, como com visão às cegas, ou puder enxergar através de ilusões, como com Visão Verdadeira.'
    },
    {
        id: 'sp_prayer_of_healing', name: 'Oração Curativa', level: 2, school: 'Evocação',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '2d8 Cura (×6)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nAté seis criaturas à sua escolha que você possa ver dentro do alcance recuperam cada uma pontos de vida iguais a 2d8 + seu modificador de atributo de conjuração. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nEm Níveis Superiores: A cura aumenta em 1d8 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_snillocs_snowball_swarm', name: 'Enxame de Bolas de Neve de Snilloc', level: 2, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Frio', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (uma gota de água ou um pedaço de gelo).\n\nUma enxurrada de bolas de neve mágicas explode em um ponto à sua escolha dentro do alcance. Cada criatura em uma esfera de 5 ft. de raio centrada naquele ponto deve fazer um teste de resistência de Destreza. Uma criatura sofre 3d6 de dano de frio em falha, ou metade desse dano em sucesso.\n\nEm Níveis Superiores: O dano aumenta em 1d6 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_see_invisibility', name: 'Ver o Invisível', level: 2, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Vê Invisível', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de talco e uma pitada de prata em pó).\n\nPela duração, você enxerga criaturas e objetos invisíveis como se fossem visíveis, e pode enxergar no Plano Etéreo. Criaturas e objetos invisíveis parecem fantasmagóricos e translúcidos.'
    },
    {
        id: 'sp_nystuls_magic_aura', name: 'Aura Mágica de Nystul', level: 2, school: 'Ilusão',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Falsa Aura', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno quadrado de seda).\n\nVocê coloca uma ilusão em uma criatura ou objeto que você tocar para que mágica de adivinhação revele informações falsas sobre o alvo. O alvo pode ser uma criatura voluntária ou um objeto que não seja vestido ou carregado por outra criatura.\n\nAo conjurar a magia, escolha um ou ambos os efeitos a seguir; a duração deles é de 24 horas. Se conjurar esta magia na mesma criatura ou objeto todos os dias por 30 dias, a ilusão dura até ser dissipada.\n• Máscara: você muda a forma como o alvo parece para magias e efeitos mágicos que detectam criaturas de certos tipos (como detectar o bem e o mal ou o tipo de criatura de um ranger). Você escolhe o tipo de criatura e outras magias tratam o alvo como se fosse daquele tipo ou de uma linhagem específica.\n• Nuvem: você muda a forma como o alvo parece para magias que detectam a presença de magia ou auras mágicas. Você pode fazer um objeto não mágico parecer mágico, um item mágico parecer não mágico ou mudar a escola de magia de uma aura mágica.'
    },
    {
        id: 'sp_arcane_lock', name: 'Tranca Arcana', level: 2, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Tranca (+10 CD)', notes: 'Até dissipar • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (pó de ouro no valor mínimo de 25 po, consumido pela magia).\n\nVocê toca uma porta, janela, portão, baú ou outra entrada fechada e ela fica trancada pela duração. Você e as criaturas que designar ao conjurar esta magia podem abrir o objeto normalmente. Você também pode definir uma senha que, quando pronunciada a até 5 ft. do objeto, suprime esta magia por 1 minuto. Caso contrário, o objeto fica intransponível até ser quebrado ou até a magia ser dissipada ou suprimida.\n\nConjurar Arrombar no objeto suprime Tranca Arcana por 10 minutos. Enquanto afetado por esta magia, o objeto torna-se mais difícil de quebrar ou forçar: a CD para arrombá-lo ou destrancá-lo aumenta em 10.'
    },
    {
        id: 'sp_enlarge_reduce', name: 'Aumentar/Reduzir', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '±1d4 Dano / Tam.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de ferro em pó).\n\nVocê faz com que uma criatura ou objeto que possa ver dentro do alcance cresça ou diminua pela duração. Escolha uma criatura ou um objeto que não esteja sendo vestido nem carregado. Se o alvo não for voluntário, ele pode fazer um teste de resistência de Constituição; em caso de sucesso, a magia não tem efeito.\n\n• Aumentar: o tamanho do alvo dobra em todas as dimensões e seu peso é multiplicado por oito, aumentando sua categoria de tamanho em um grau (de Médio para Grande, por exemplo). O alvo tem vantagem em testes de Força e testes de resistência de Força. As armas do alvo também aumentam de tamanho; enquanto estiverem aumentadas, os ataques com elas causam 1d4 de dano extra.\n• Reduzir: o tamanho do alvo cai pela metade em todas as dimensões e seu peso é reduzido a um oitavo, diminuindo sua categoria de tamanho em um grau (de Médio para Pequeno, por exemplo). O alvo tem desvantagem em testes de Força e testes de resistência de Força. As armas do alvo também diminuem de tamanho; enquanto estiverem reduzidas, os ataques com elas causam 1d4 de dano a menos (mínimo de 1 de dano).'
    },
    {
        id: 'sp_cloud_of_daggers', name: 'Nuvem de Adagas', level: 2, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '4d4 Corte', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma lasca de vidro).\n\nVocê preenche o ar com adagas giratórias em um cubo de 5 ft. de lado centrado em um ponto à sua escolha dentro do alcance. Uma criatura sofre 4d4 de dano cortante quando entra na área da magia pela primeira vez em um turno ou inicia seu turno lá.\n\nEm Níveis Superiores: O dano aumenta em 2d4 para cada nível de espaço acima do 2º.'
    },
    {
        id: 'sp_spike_growth', name: 'Crescer Espinhos', level: 2, school: 'Transmutação',
        castingTime: '1A', range: '150 ft.', hitType: 'none', saveStat: '',
        effect: '2d4 Perf. / 5 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (sete espinhos afiados ou sete gravetos pequenos, cada um com a ponta afiada).\n\nO solo em um raio de 20 ft. centrado em um ponto dentro do alcance retorce-se e brota espinhos rígidos e pontiagudos. A área torna-se terreno difícil pela duração. Quando uma criatura se move para dentro ou através da área, ela sofre 2d4 de dano perfurante para cada 5 ft. que percorrer.\n\nA transformação do solo fica camuflada para parecer natural. Qualquer criatura que não consiga ver a área no momento em que a magia é conjurada deve fazer um teste de Sabedoria (Percepção) contra sua CD de magia para reconhecer o terreno como perigoso antes de entrar nele.'
    },
];