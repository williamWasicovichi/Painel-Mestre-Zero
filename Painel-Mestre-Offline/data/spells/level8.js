// ==========================================
// 8º CÍRCULO — 22 MAGIAS (PHB / XGE)
// ==========================================

export const SPELLS_LVL_8 = [
    {
        id: 'sp_antimagic_field', name: 'Campo Antimagia', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Esfera Antimagia', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de ferro em pó ou raspagens de ferro).\n\nUma esfera invisível de antimagia com 10 ft. de raio envolve você. Esta área é separada da energia mágica que permeia o multiverso em todo o resto. Dentro da área, magias não podem ser conjuradas, criaturas invocadas ou criadas por magia desaparecem temporariamente e os efeitos mágicos são suprimidos.\n\n• Magias e Outros Efeitos Mágicos: qualquer magia ou outro efeito mágico ativo em uma criatura ou objeto dentro da esfera é suprimido enquanto a criatura ou objeto estiver lá dentro. O tempo gasto dentro de um Campo Antimagia conta para a duração de uma magia ativa.\n• Espaços de Magia: criaturas não podem usar espaços de magia, nem lançar magias ou usar qualquer outra habilidade mágica dentro da área.\n• Itens Mágicos: as propriedades e poderes de itens mágicos são suprimidos dentro da esfera. Por exemplo, uma espada longa +1 funciona como uma espada longa comum dentro da área. O componente material de uma magia de 9º círculo ou inferior conjurada dentro da esfera não funciona, e as criaturas e objetos invocados por essas magias não existem dentro da área. Artefatos e deidades não são afetados.\n• Teleporte e Viagem Planar: teleporte ou viagem planar que tente entrar ou sair de um Campo Antimagia falha imediatamente.'
    },
    {
        id: 'sp_antipathy_sympathy', name: 'Antipatia/Simpatia', level: 8, school: 'Encantamento',
        castingTime: '1h', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Atrair ou Repelir', notes: 'D: 10 dias • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um punhado de alumem embebido em vinagre para antipatia ou uma gota de mel para simpatia).\n\nEsta magia atrai ou repele criaturas. Você escolhe um objeto ou local que seja Grande ou menor como alvo. Você então especifica um tipo de criatura, como dragões vermelhos, goblins ou vampiros. A magia atrai ou repele criaturas desse tipo que venham a até 60 ft. do alvo. Você escolhe antipatia ou simpatia quando conjura a magia, e pode também especificar se a magia afeta apenas criaturas que sejam hostis ou inteligentes (com Inteligência 4 ou maior).\n\n• Antipatia: o encanto faz com que criaturas do tipo especificado que entrem a até 60 ft. do objeto ou local sintam uma aversão intensa. Uma criatura afetada deve fazer um teste de resistência de Sabedoria. Em falha, a criatura fica amedrontada pelo alvo. Enquanto amedrontada dessa forma, a criatura deve usar seu movimento em cada um dos seus turnos para se afastar o mais rápido possível do alvo até que não esteja mais a até 60 ft. dele.\n• Simpatia: o encanto faz com que criaturas do tipo especificado que entrem a até 60 ft. do objeto ou local sintam um impulso irresistível de se aproximar do alvo. Uma criatura afetada deve fazer um teste de resistência de Sabedoria. Em falha, a criatura deve usar seu movimento em cada um dos seus turnos para chegar o mais perto possível do alvo pelo caminho mais curto disponível. Uma vez que a criatura chegue a até 5 ft. do alvo, ela não pode se mover voluntariamente para longe dele.\n\nEm ambos os casos, se o alvo ferir ou atacar uma criatura afetada, a criatura afetada pode fazer um novo teste de resistência de Sabedoria contra a magia, encerrando o efeito em si mesma em caso de sucesso.'
    },
    {
        id: 'sp_clone', name: 'Clone', level: 8, school: 'Necromancia',
        castingTime: '1h', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Corpo Reserva', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um diamante no valor mínimo de 1.000 po e um recipiente contendo pelo menos 1 centímetro cúbico de carne da criatura a ser clonada, além de um recipiente de vidro ou cristal no valor mínimo de 2.000 po selado com chumbo ou cera).\n\nEsta magia cresce uma cópia inerte de uma criatura viva como uma medida de precaução contra a morte. Você toca uma criatura adulta que tenha pelo menos os pontos de vida máximos de um adulto ou um pedaço de tal criatura. Em seguida, você realiza a conjuração. O clone cresce dentro de um recipiente inerte e leva 120 dias para se desenvolver completamente.\n\nA qualquer momento após o clone amadurecer, se a criatura original morrer, sua alma é transferida para o clone, desde que a alma esteja disposta e livre para retornar. O clone é fisicamente idêntico à criatura original e tem a mesma personalidade, memórias e habilidades, mas não tem nenhum equipamento que a criatura original estivesse vestindo ou carregando. O corpo da criatura original, se ainda existir, torna-se inerte e não pode ser revivido, pois a alma da criatura agora está em outro lugar.'
    },
    {
        id: 'sp_control_weather', name: 'Controlar o Clima', level: 8, school: 'Transmutação',
        castingTime: '10m', range: 'Pessoal (5 mi)', hitType: 'none', saveStat: '',
        effect: 'Clima (5 milhas)', notes: 'D: 8h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (queimar incenso e misturar terra e água).\n\nVocê assume o controle do clima dentro de um raio de 5 milhas de você pela duração. Você deve estar ao ar livre para conjurar esta magia. Mover-se para um local coberto não encerra a magia.\n\nQuando conjura a magia, você muda as condições climáticas atuais, que são determinadas pelo Mestre com base no clima e na estação. Você pode mudar precipitação, temperatura e vento. Leva 1d4 × 10 minutos para que as novas condições climáticas entrem em vigor. Quando o fizer, você pode alterar as condições novamente. As condições climáticas voltam ao normal quando a magia termina.'
    },
    {
        id: 'sp_dominate_monster', name: 'Dominar Monstro', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Dominado', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê tenta seduzir uma criatura que possa ver dentro do alcance para que ela obedeça aos seus comandos. O alvo deve fazer um teste de resistência de Sabedoria ou ficará enfeitiçado por você pela duração. Se você ou criaturas amigáveis a você estiverem lutando contra ele, ele tem vantagem no teste de resistência.\n\nEnquanto a criatura estiver enfeitiçada, você tem um vínculo telepático com ela contanto que ambos estejam no mesmo plano de existência. Você pode usar esse vínculo telepático para emitir comandos à criatura enquanto estiver consciente (nenhuma ação é exigida), que ela faz o seu melhor para obedecer. Você pode especificar um curso de ação simples e geral, como "Ataque aquela criatura", "Corra até ali" ou "Traga aquele objeto". Se a criatura concluir a ordem e não receber mais instruções de você, ela se defende e preserva a si mesma da melhor maneira possível.\n\nVocê pode usar sua ação para assumir o controle total e direto do alvo. Até o fim do seu próximo turno, a criatura faz apenas as ações que você escolher, e não faz nada que você não permita que faça. Durante esse tempo, você também pode fazer com que a criatura use uma reação, mas isso exige que você use a sua própria reação também.\n\nCada vez que o alvo sofrer dano, ele faz um novo teste de resistência de Sabedoria contra a magia. Se o teste for bem-sucedido, a magia termina.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 9º círculo, a duração é de concentração de até 8 horas.'
    },
    {
        id: 'sp_illusory_dragon', name: 'Dragão Ilusório', level: 8, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'INT',
        effect: '7d6 Elem. / Medo', notes: 'D: 1m • S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: S.\n\nPela duração da magia, você cria uma ilusão semi-real de um dragão Enorme em um espaço desocupado que possa ver dentro do alcance. A ilusão dura até a magia terminar, mas você pode movê-la até 60 ft. em cada um dos seus turnos como uma ação bônus.\n\nA ilusão é tangível o suficiente para ocupar seu espaço e impedir que criaturas se movam através dele, embora criaturas possam se mover através dele com um teste bem-sucedido de Inteligência (Investigação) contra sua CD de magia.\n\nQuando a ilusão aparece pela primeira vez, qualquer criatura hostil a você que possa vê-la a até 120 ft. deve fazer um teste de resistência de Sabedoria. Em falha, fica amedrontada pela ilusão por 1 minuto. Uma criatura amedrontada pode repetir o teste de resistência no fim de cada um dos seus turnos, encerrando o efeito em si mesma em caso de sucesso.\n\nComo uma ação bônus no seu turno, você pode fazer com que a ilusão sopre um cone de 60 ft. a partir dela em uma direção que escolher. Cada criatura no cone deve fazer um teste de resistência de Inteligência. Em falha, a criatura sofre 7d6 de dano de ácido, frio, fogo, elétrico, necrótico ou veneno (escolhido por você quando conjura a magia). Em sucesso, sofre metade desse dano.'
    },
    {
        id: 'sp_feeblemind', name: 'Enfraquecer Intelecto', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'INT',
        effect: '4d6 Psíquico / INT 1', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um punhado de argila, cristal, vidro ou esferas minerais).\n\nVocê atinge a mente de uma criatura que possa ver dentro do alcance, tentando despedaçá-la. O alvo sofre 4d6 de dano psíquico e deve fazer um teste de resistência de Inteligência.\n\nEm falha, os valores de Inteligência e Carisma do alvo tornam-se 1. O alvo não pode conjurar magias, ativar itens mágicos, entender idiomas ou comunicar-se de qualquer forma inteligível. O alvo pode, no entanto, identificar seus amigos, seguir-los e até mesmo protegê-los.\n\nA cada 30 dias, o alvo pode repetir seu teste de resistência de Inteligência contra esta magia. Se for bem-sucedido no teste de resistência, a magia termina.\n\nA magia pode ser encerrada por Restauração Maior, Curar o Insano ou Desejo.'
    },
    {
        id: 'sp_maddening_darkness', name: 'Escuridão Enlouquecedora', level: 8, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '8d8 Psíquico', notes: 'D: 10m • V/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, M (um frasco contendo tinta negra ou gotas de sangue).\n\nEscuridão mágica espalha-se a partir de um ponto que você escolher dentro do alcance para preencher uma esfera de 60 ft. de raio até a magia terminar. A escuridão se espalha contornando cantos. Uma criatura com Visão no Escuro não consegue ver através dessa escuridão, e luz não mágica não consegue iluminá-la.\n\nSussurros loucos ressoam dentro da escuridão. Quando uma criatura entra na área da magia pela primeira vez em um turno ou inicia seu turno lá, essa criatura deve fazer um teste de resistência de Sabedoria. Em falha, sofre 8d8 de dano psíquico. Em sucesso, sofre metade desse dano.'
    },
    {
        id: 'sp_sunburst', name: 'Explosão Solar', level: 8, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'CON',
        effect: '12d6 Radiante + Cego', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pedra da lua e um pedaço de vidro que tenha sido moldado em forma de disco).\n\nBrilhante luz solar brilha em uma esfera de 60 ft. de raio centrada em um ponto que você escolher dentro do alcance. Cada criatura na área deve fazer um teste de resistência de Constituição. Em falha, a criatura sofre 12d6 de dano radiante e fica cega por 1 minuto. Em sucesso, sofre metade desse dano e não fica cega pela magia. Uma criatura que esteja cega por esta magia faz outro teste de resistência de Constituição no fim de cada um dos turnos dela. Em sucesso, a cegueira termina.\n\nEsta magia dissipa qualquer escuridão na área que tenha sido criada por uma magia.'
    },
    {
        id: 'sp_mighty_fortress', name: 'Fortaleza Poderosa', level: 8, school: 'Conjuração',
        castingTime: '1m', range: '1 milha', hitType: 'none', saveStat: '',
        effect: 'Forte 120 ft. (7 dias)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (um diamante no valor mínimo de 500 po, consumido pela magia).\n\nUma fortaleza de pedra aparece em um local que você escolher dentro do alcance. A fortaleza é um quadrado que tem até 120 ft. de lado, e a muralha externa tem 80 ft. de altura, com quatro torres de 120 ft. de altura nos cantos. O interior da fortaleza contém uma grande sala, quartos, um refeitório e um porão. A fortaleza também é mobiliada com camas, mesas, cadeiras e coisas do gênero, e é abastecida com comida suficiente para alimentar cem pessoas por 7 dias.\n\nCem servos invisíveis criados pela magia existem dentro da fortaleza pela duração. Os servos obedecem a quaisquer comandos que você der (nenhuma ação é exigida), mas não podem sair da fortaleza.\n\nA fortaleza dura 7 dias, a menos que você use sua ação para dissipá-la mais cedo. Quando a magia termina, a fortaleza desaparece. Se conjurar esta magia no mesmo local uma vez a cada 7 dias por um ano, a fortaleza torna-se permanente.'
    },
    {
        id: 'sp_animal_shapes', name: 'Formas Animais', level: 8, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Transformação (×N)', notes: 'D: 24h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nSua magia transforma outros em animais. Escolha qualquer número de criaturas voluntárias que possa ver dentro do alcance. Você transforma cada alvo em uma forma de besta de nível de desafio (ND) 4 ou menor. A criatura deve ser de tamanho Grande ou menor.\n\nVocê pode escolher a mesma forma ou formas diferentes para cada alvo. Os alvos mantêm sua personalidade e memórias, mas ganham as estatísticas da nova forma (incluindo seus pontos de vida e ataques).\n\nEm cada um dos seus turnos até a magia terminar, você pode usar sua ação para mudar as formas de alguns ou todos os alvos, mantendo-os na mesma regra de tamanho e ND.'
    },
    {
        id: 'sp_holy_aura', name: 'Aura Sagrada', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'CON',
        effect: 'Vant. TR / Desv. Atq', notes: 'D: 1m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno relicário contendo algo sagrado, como um pedaço de tecido de um santuário ou um texto sagrado, no valor mínimo de 1.000 po).\n\nLuz divina emana de você em um raio de 30 ft. pela duração, envolvendo você e criaturas amigáveis na área com penumbra e concedendo a elas proteção contra inimigos. A aura move-se com você, centrada em você.\n\nAté a magia terminar, criaturas amigáveis na área (incluindo você) têm vantagem em todos os testes de resistência, e outras criaturas têm desvantagem nas jogadas de ataque contra elas até o fim da magia.\n\nAlém disso, quando um corruptor ou um morto-vivo atinge uma criatura amigável com um ataque corpo a corpo, a aura irradia luz brilhante. O atacante deve ser bem-sucedido em um teste de resistência de Constituição ou ficará cego até a magia terminar.'
    },
    {
        id: 'sp_maze', name: 'Labirinto', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Banir (Sem TR)', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê bane uma criatura que possa ver dentro do alcance para um labirinto extradimensional. O alvo permanece lá pela duração ou até encontrar seu caminho para fora.\n\nO labirinto é uma rede complexa de corredores e passagens. O alvo pode usar sua ação para tentar escapar. Quando o faz, faz um teste de Inteligência CD 20. Se for bem-sucedido, o alvo escapa, e a magia termina (o alvo reaparece no espaço que deixou ou no espaço desocupado mais próximo se esse espaço estiver ocupado).\n\nQuando a magia termina, ou se o alvo escapar, a criatura reaparece no espaço que deixou ou no espaço desocupado mais próximo se esse espaço estiver ocupado.'
    },
    {
        id: 'sp_mind_blank', name: 'Limpar a Mente', level: 8, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Psíquico/Adiv.', notes: 'D: 24h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nAté a magia terminar, uma criatura voluntária que você tocar é imune a dano psíquico, a qualquer efeito que sinta suas emoções ou leia seus pensamentos, a magias de adivinhação e à condição enfeitiçado. A magia pode até mesmo frustrar magias Desejo e magias ou efeitos de círculo semelhante usados para ler pensamentos ou afetar a mente do alvo.'
    },
    {
        id: 'sp_glibness', name: 'Loquacidade', level: 8, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Mín. 15 em CAR', notes: 'D: 1h • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nAté a magia terminar, quando você faz um teste de habilidade de Carisma, você pode substituir o número rolado no d20 por um 15, contanto que o resultado que você normalmente obteria seja menor que 15.\n\nAlém disso, não importa o que diga, a magia que determina se você está falando a verdade indica que você está sendo honesto.'
    },
    {
        id: 'sp_abi_dalzims_horrid_wilting', name: 'Murchar Horrível de Abi-Dalzim', level: 8, school: 'Necromancia',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'CON',
        effect: '12d8 Necrótico', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma pitada de poeira).\n\nVocê extrai a umidade de todas as criaturas à sua escolha em um cubo de 30 ft. centrado em um ponto à sua escolha dentro do alcance. Cada criatura na área deve fazer um teste de resistência de Constituição. Uma criatura sofre 12d8 de dano necrótico em falha, ou metade desse dano em sucesso. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nPlantas e elementais de água fazem este teste de resistência com desvantagem.'
    },
    {
        id: 'sp_incendiary_cloud', name: 'Nuvem Incendiária', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '10d8 Fogo', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma nuvem densa de fumaça e brasas irrompe em uma esfera de 20 ft. de raio centrada em um ponto que você escolher dentro do alcance. A nuvem se espalha contornando cantos e permanece pela duração ou até um vento forte dispersá-la. Sua área fica densamente obscurecida.\n\nQuando a nuvem aparece, cada criatura nela deve fazer um teste de resistência de Destreza. Uma criatura sofre 10d8 de dano de fogo em falha, ou metade desse dano em sucesso. Uma criatura também deve fazer esse teste de resistência quando entra na área da magia pela primeira vez em um turno ou encerra seu turno lá.\n\nA nuvem afasta-se 10 ft. para longe de você no início de cada um dos seus turnos, rolando ao longo do solo.'
    },
    {
        id: 'sp_power_word_stun', name: 'Palavra de Poder: Atordoar', level: 8, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Atordoado (≤150 PV)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê fala uma palavra de poder que pode sobrecarregar a mente de uma criatura que possa ver dentro do alcance, atordoando-a. Se o alvo tiver 150 pontos de vida ou menos, ele fica atordoado. Caso contrário, a magia não tem efeito.\n\nUma criatura atordoada por esta magia faz um teste de resistência de Constituição no fim de cada um dos seus turnos. Em caso de sucesso, o efeito de atordoado termina.'
    },
    {
        id: 'sp_demiplane', name: 'Semiplano', level: 8, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Sala 30 ft. Extra', notes: 'D: 1h • S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: S.\n\nVocê cria uma porta sombria em uma superfície sólida plana que possa ver dentro do alcance. A porta tem tamanho suficiente para permitir que criaturas Médias passem através dela. Quando você abre a porta, ela leva a um semiplano que consiste em uma sala vazia com 30 ft. de comprimento, largura e altura, feita de madeira ou pedra. Quando a magia termina, a porta desaparece, e quaisquer criaturas ou objetos dentro do semiplano permanecem lá até que a porta seja aberta novamente.\n\nCada vez que você conjurar esta magia, você pode criar um novo semiplano ou conectar a porta sombria a um semiplano que você tenha criado anteriormente. Além disso, se você souber a natureza ou o conteúdo de um semiplano criado por outra criatura conjurando esta magia, você pode conectar a porta sombria àquele semiplano também.'
    },
    {
        id: 'sp_telepathy', name: 'Telepatia', level: 8, school: 'Evocação',
        castingTime: '1A', range: 'Ilimitado', hitType: 'none', saveStat: '',
        effect: 'Elo Mental 24h', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um par de pequenos anéis de prata interligados).\n\nVocê cria um vínculo telepático com uma criatura voluntária com a qual esteja familiarizado. A criatura pode estar em qualquer lugar no mesmo plano de existência que você. A magia termina se você ou o alvo não estiver mais no mesmo plano.\n\nAté a magia terminar, você e o alvo podem trocar mensagens telepáticas instantaneamente. A comunicação é bidirecional. O vínculo telepático permite que uma criatura compartilhe ou receba palavras, imagens e outras mensagens sensoriais.'
    },
    {
        id: 'sp_earthquake', name: 'Terremoto', level: 8, school: 'Evocação',
        castingTime: '1A', range: '500 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Raio 100 ft. / 50 Estr.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de terra, um pedaço de rocha e um pouco de argila).\n\nVocê cria uma perturbação sísmica em um ponto no chão que possa ver dentro do alcance. Pela duração, um tremor intenso rasga o solo em um círculo com 100 ft. de raio centrado naquele ponto e sacode criaturas e estruturas em contato com o solo naquela área.\n\nO solo na área torna-se terreno difícil. Quando você conjura esta magia e no fim de cada um dos seus turnos pela duração, cada criatura no solo na área deve fazer um teste de resistência de Destreza. Em falha, a criatura cai no chão (caída).\n\nEsta magia pode causar danos a estruturas e cavernas:\n• Estruturas: o tremor causa 50 de dano de concussão a qualquer estrutura em contato com o solo na área cada turno em que você conjurar ou mantiver a magia. Se a estrutura tiver 0 pontos de vida, ela desaba.\n• Cavernas: a magia pode causar o desabamento de teto em uma caverna ou túnel, causando 50 de dano de concussão a criaturas embaixo (TR de Destreza para metade) e tornando a área terreno difícil.'
    },
    {
        id: 'sp_tsunami', name: 'Tsunami', level: 8, school: 'Conjuração',
        castingTime: '1m', range: 'Visão', hitType: 'save', saveStat: 'FOR',
        effect: '6d10 Concussão', notes: 'D: 6 rd • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma muralha de água com até 300 ft. de comprimento, 300 ft. de altura e 50 ft. de espessura aparece em um local que você escolher dentro do alcance. A muralha dura pela duração.\n\nQuando a muralha aparece, cada criatura nela deve fazer um teste de resistência de Força. Em falha, a criatura sofre 6d10 de dano de concussão. Em sucesso, sofre metade desse dano.\n\nA muralha avança até 50 ft. em uma direção que você escolher em cada um dos seus turnos. Qualquer criatura dentro da muralha ou cujo espaço seja atravessado pela muralha quando ela se move sofre 5d10 de dano de concussão. Uma criatura pode sofrer esse dano apenas uma vez por rodada. A muralha então diminui em tamanho a cada rodada após a primeira, até que o dano diminua para 0, quando a magia termina.'
    }
];