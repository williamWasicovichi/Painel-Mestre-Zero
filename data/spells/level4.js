// ==========================================
// 4º CÍRCULO — 48 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_4 = [
    {
        id: 'sp_leomunds_secret_chest', name: 'Arca Secreta de Leomund', level: 4, school: 'Conjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Baú Etéreo', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um baú exótico de 3 ft. por 2 ft. por 2 ft. no valor mínimo de 5.000 po, e uma réplica em miniatura de 50 po feita do mesmo material).\n\nVocê coloca um baú e todo o seu conteúdo no Plano Etéreo. Você deve tocar o baú e a réplica em miniatura que serve como foco material para a magia. Enquanto o baú permanecer no Plano Etéreo, você pode usar uma ação e tocar a réplica para invocar e dispensar o baú à vontade. O baú aparece em um espaço desocupado no chão a até 5 ft. de você.\n\nApós o baú permanecer no Plano Etéreo por 60 dias cumulativos, há uma chance cumulativa de 5% por dia de a magia falhar. Se falhar, a magia termina e o baú fica permanentemente perdido no Plano Etéreo. Objetos e criaturas vivas dentro do baú não podem ser transportados se excederem as dimensões do baú (uma criatura viva dentro do baú morre após 10 minutos por falta de ar).'
    },
    {
        id: 'sp_phantasmal_killer', name: 'Assassino Fantasmagórico', level: 4, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '4d10 Psíquico', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca a mente de uma criatura que possa ver dentro do alcance e tece uma ilusão aterrorizante a partir de seus medos mais profundos. O alvo deve fazer um teste de resistência de Sabedoria. Em falha, o alvo fica amedrontado pela duração.\n\nNo início de cada um dos seus turnos antes de a magia terminar, o alvo amedrontado deve fazer um teste de resistência de Sabedoria. Em falha, o alvo sofre 4d10 de dano psíquico. Em sucesso, a magia termina.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o dano aumenta em 1d10 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_aura_of_life', name: 'Aura de Vida', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: 'Resist. Necr. / 1 PV', notes: 'D: 10m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nEnergia que protege a vida irradia de você em uma aura com 30 ft. de raio até a magia terminar. A aura move-se com você, centrada em você.\n\nAté a magia terminar, cada criatura não hostil na aura (incluindo você) tem resistência contra dano necrótico, e seus pontos de vida máximos não podem ser reduzidos. Além disso, uma criatura não hostil que iniciar seu turno na aura com 0 pontos de vida recupera 1 ponto de vida.'
    },
    {
        id: 'sp_aura_of_purity', name: 'Aura de Pureza', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: 'Resist. Veneno / Vant.', notes: 'D: 10m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nEnergia purificadora irradia de você em uma aura com 30 ft. de raio até a magia terminar. A aura move-se com você, centrada em você.\n\nAté a magia terminar, cada criatura não hostil na aura (incluindo você) não pode contrair doenças, tem resistência contra dano de veneno e tem vantagem em testes de resistência contra efeitos que causem qualquer uma das seguintes condições: cego, enfeitiçado, surdo, amedrontado, paralisado, envenenado e atordoado.'
    },
    {
        id: 'sp_banishment', name: 'Banimento', level: 4, school: 'Abjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'CAR',
        effect: 'Banir', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um item repulsivo ao alvo).\n\nVocê tenta enviar uma criatura que possa ver dentro do alcance para outro plano de existência. O alvo deve ser bem-sucedido em um teste de resistência de Carisma ou será banido.\n\nEnquanto o alvo estiver banido, ele é incapacitado. Se o alvo for nativo de um plano de existência diferente daquele em que você está, o alvo é banido em uma explosão de energia positiva e retorna ao seu plano natal. Se a magia terminar antes de 1 minuto se passar, o alvo reaparece no espaço que deixou ou no espaço desocupado mais próximo se esse espaço estiver ocupado. Caso contrário, o alvo não retorna.\n\nSe o alvo for nativo do plano de existência em que você está, você bane o alvo para um semiplano inofensivo. Enquanto estiver lá, o alvo fica incapacitado. Ele permanece lá até a magia terminar, quando reaparece no espaço que deixou ou no espaço desocupado mais próximo se esse espaço estiver ocupado.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, você pode mirar uma criatura adicional para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_compulsion', name: 'Compulsão', level: 4, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Mover Forçado', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nMuitas criaturas dentro do alcance que você possa ver e que possam ouvi-lo devem fazer um teste de resistência de Sabedoria. Uma criatura passa automaticamente se não puder ser enfeitiçada.\n\nEm falha, o alvo é afetado por esta magia e deve usar seu movimento antes de realizar qualquer ação em cada um dos seus turnos para se mover na direção que você escolher. Você pode designar qualquer direção que não seja obviamente perigosa, como um abismo ou chamas. Você pode usar uma ação bônus em cada um dos seus turnos para designar uma nova direção a cada alvo.\n\nUm alvo afetado pode fazer um teste de resistência de Sabedoria no fim de cada um dos seus turnos. Em caso de sucesso, o alvo não é mais afetado pela magia.'
    },
    {
        id: 'sp_confusion', name: 'Confusão', level: 4, school: 'Encantamento',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Esfera 10 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (três cascas de noz).\n\nEsta magia assalta e torce mentes, gerando ilusões e provocando ações descontroladas. Cada criatura em uma esfera de 10 ft. de raio centrada em um ponto à sua escolha dentro do alcance deve fazer um teste de resistência de Sabedoria quando você conjura a magia.\n\nUm alvo que falhar não pode realizar reações até o fim da magia e deve rolar 1d10 no início de cada um dos seus turnos para determinar seu comportamento naquele turno:\n• 1: A criatura não faz nada neste turno.\n• 2–6: A criatura não faz nada além de usar todo o seu movimento para se mover em uma direção aleatória. A direção é determinada rolando 1d8 e atribuindo uma direção a cada número no relógio (1 = Norte, etc.). A criatura não pode se mover para terreno obviamente perigoso.\n• 7–8: A criatura não se move e realiza uma única jogada de ataque com arma contra uma criatura aleatória dentro do alcance. Se não houver nenhuma criatura dentro do alcance, não faz nada neste turno.\n• 9–10: A criatura pode agir e se mover normalmente neste turno.\n\nNo fim de cada um dos seus turnos, um alvo afetado pode fazer um teste de resistência de Sabedoria. Em sucesso, o efeito termina no alvo.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o raio da esfera aumenta em 5 ft. para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_conjure_minor_elementals', name: 'Conjurar Elementais Menores', level: 4, school: 'Conjuração',
        castingTime: '1m', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê invoca criaturas que surgem do Plano Elemental e aparecem em espaços desocupados que você possa ver dentro do alcance. Escolha uma das opções a seguir para o que aparece:\n• Um elemental de ND 2 ou menor\n• Dois elementais de ND 1 ou menor\n• Quatro elementais de ND 1/2 ou menor\n• Oito elementais de ND 1/4 ou menor\n\nUma criatura invocada desaparece quando cai a 0 pontos de vida ou quando a magia termina. As criaturas invocadas são amigáveis a você e aos seus companheiros. Role a iniciativa para as criaturas invocadas como um grupo, que faz seus próprios turnos. Elas obedecem a quaisquer comandos verbais que você emitir (nenhuma ação é exigida). Se você não emitir nenhum comando, elas se defendem de criaturas hostis, mas não realizam nenhuma ação.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de nível superior, você pode escolher uma das opções acima, mas com um ND maior: o dobro do número de criaturas com um espaço de 6º círculo e o triplo com um espaço de 8º círculo.'
    },
    {
        id: 'sp_conjure_woodland_beings', name: 'Conjurar Seres da Floresta', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma baga de azevinho por criatura invocada).\n\nVocê invoca criaturas feéricas que aparecem em espaços desocupados que você possa ver dentro do alcance. Escolha uma das opções a seguir para o que aparece:\n• Uma criatura feérica de ND 2 ou menor\n• Duas criaturas feéricas de ND 1 ou menor\n• Quatro criaturas feéricas de ND 1/2 ou menor\n• Oito criaturas feéricas de ND 1/4 ou menor\n\nUma criatura invocada desaparece quando cai a 0 pontos de vida ou quando a magia termina. As criaturas invocadas são amigáveis a você e aos seus companheiros. Role a iniciativa para as criaturas invocadas como um grupo, que faz seus próprios turnos. Elas obedecem a quaisquer comandos verbais que você emitir (nenhuma ação é exigida). Se você não emitir nenhum comando, elas se defendem de criaturas hostis, mas não realizam nenhuma ação.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de nível superior, você pode escolher uma das opções acima, mas com um ND maior: o dobro do número de criaturas com um espaço de 6º círculo e o triplo com um espaço de 8º círculo.'
    },
    {
        id: 'sp_control_water', name: 'Controlar a Água', level: 4, school: 'Transmutação',
        castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Cubo 100 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de água e uma pitada de areia).\n\nAté a magia terminar, você controla qualquer água parada ou corrente que exista dentro de uma área com até 100 ft. de comprimento, até 100 ft. de largura e até 100 ft. de altura, centrada em um ponto dentro do alcance. Como uma ação no seu turno, você pode repetir o efeito ou escolher um dos seguintes efeitos:\n• Inundação: faz o nível da água em toda a área subir até 20 ft. Se a área incluir uma margem, rio, canal ou outra via navegável, a água transborda para a terra ao redor.\n• Abrir Águas: faz a água na área se separar e cria uma trincheira. A trincheira se estende por toda a área da magia, e as águas formam uma parede de cada lado. A trincheira permanece até a magia terminar ou até você escolher um efeito diferente.\n• Redirecionar Fluxo: faz a água corrente na área fluir em uma direção escolhida por você, mesmo que a água tenha que subir encostas, fluir através de paredes ou fazer outras manobras improváveis. A água flui na direção que você escolher, mas uma vez que saia da área, ela retoma seu fluxo normal com base nas condições físicas.\n• Redemoinho: este efeito exige uma área de água com pelo menos 50 ft. de comprimento e 50 ft. de largura e 25 ft. de profundidade. Você faz com que um redemoinho se forme no centro da área. O redemoinho suga para o centro qualquer criatura ou objeto que esteja na água e a até 25 ft. dele. Uma criatura pode nadar para longe do redemoinho apenas se gastar pelo menos 2 ft. de movimento para cada 1 ft. que nadar. Quando uma criatura entra no redemoinho pela primeira vez em um turno ou inicia seu turno lá, ela deve fazer um teste de resistência de Força. Em falha, sofre 2d8 de dano de concussão e é puxada para o centro. Em sucesso, sofre metade do dano e não é puxada.'
    },
    {
        id: 'sp_find_greater_steed', name: 'Convocar Montaria Maior', level: 4, school: 'Conjuração',
        castingTime: '10m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê invoca um espírito que assume a forma de uma montaria nobre e inteligente, criando um vínculo duradouro com ela. Aparecendo em um espaço desocupado dentro do alcance, a montaria assume uma forma à sua escolha, como a de um grifo, um pégaso, um peryton, um lobo atroz, um rinoceronte ou um tigre dentes-de-sabre (o Mestre pode permitir outras montarias). A montaria usa as estatísticas da criatura escolhida, mas se sua Inteligência for 5 ou menor, ela passa a ter Inteligência 6 e ganha a capacidade de compreender um idioma à sua escolha que você fale.\n\nVocê controla a montaria em combate. Enquanto a montaria estiver a até 1 milha de você, vocês podem se comunicar telepaticamente. Enquanto montado nela, qualquer magia que você conjurar que tenha como alvo apenas você (ou você e a montaria) também pode ter como alvo a montaria. A montaria desaparece quando cai a 0 PV, quando você dispensa o efeito com uma ação ou quando você morre, retornando ao seu plano natal.'
    },
    {
        id: 'sp_mordenkainens_faithful_hound', name: 'Cão Fiel de Mordenkainen', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'attack', saveStat: '',
        effect: '4d8 Perf.', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno apito de prata, um pedaço de osso e um fio de barbante).\n\nVocê cria um cão de guarda fantasmagórico invisível em um espaço desocupado à sua escolha dentro do alcance, onde permanece pela duração ou até você dispensá-lo com uma ação ou se afastar a mais de 300 ft. dele.\n\nO cão late de forma audível para você sempre que uma criatura Pequena ou maior se aproxima a até 30 ft. dele sem que você tenha dito a senha ao conjurar a magia. O cão enxerga criaturas invisíveis e enxerga no Plano Etéreo. Ele ignora a magia Invisibilidade.\n\nQuando uma criatura se aproxima a até 5 ft. dele, o cão faz um ataque mágico corpo a corpo contra a criatura usando seu bônus de ataque mágico. O cão causa 4d8 de dano perfurante em um acerto. Você não pode atacar o mesmo alvo novamente no mesmo turno.'
    },
    {
        id: 'sp_staggering_smite', name: 'Destruição Estonteante', level: 4, school: 'Evocação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'SAB',
        effect: '+4d6 Psíquico', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nNa próxima vez que você acertar uma criatura com um ataque com arma durante a duração desta magia, sua arma ressoa com energia psíquica e o ataque causa 4d6 de dano psíquico extra ao alvo. Além disso, o alvo deve fazer um teste de resistência de Sabedoria. Se falhar, tem desvantagem em jogadas de ataque e testes de habilidade e não pode realizar reações até o fim do seu próximo turno.'
    },
    {
        id: 'sp_dominate_beast', name: 'Dominar Besta', level: 4, school: 'Encantamento',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Dominado', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê tenta seduzir uma besta que possa ver dentro do alcance para que ela obedeça aos seus comandos. Ela deve ser bem-sucedida em um teste de resistência de Sabedoria ou ficará enfeitiçada por você pela duração. Se você ou seus companheiros estiverem lutando contra ela, ela tem vantagem neste teste de resistência.\n\nEnquanto a besta estiver enfeitiçada, você tem um vínculo telepático com ela contanto que ambos estejam no mesmo plano de existência. Você pode usar esse vínculo telepático para emitir comandos à criatura enquanto estiver consciente (nenhuma ação é exigida), que ela faz o seu melhor para obedecer. Você pode especificar um curso de ação simples e geral, como atacar uma criatura, mover-se para um local ou recuperar um objeto. Se a criatura não receber ordens, ela apenas se defende e evita o perigo.\n\nVocê pode usar sua ação para assumir o controle total e direto de uma besta alvo. Até o fim do seu próximo turno, a criatura faz apenas as ações que você escolher, e não faz nada que você não permita que faça. Durante esse turno, você também pode fazer com que a criatura use sua reação, mas isso exige o uso da sua própria reação.\n\nCada vez que o alvo sofrer dano, ele faz um novo teste de resistência de Sabedoria contra a magia. Se passar, a magia termina.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo, a concentração dura até 10 minutos. Com um espaço de 6º círculo, até 1 hora. Com um espaço de 7º círculo ou superior, até 8 horas.'
    },
    {
        id: 'sp_charm_monster', name: 'Enfeitiçar Monstro', level: 4, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Enfeitiçado', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê tenta enfeitiçar uma criatura que possa ver dentro do alcance. Ela deve fazer um teste de resistência de Sabedoria — com vantagem se você ou seus companheiros estiverem lutando contra ela. Se falhar, fica enfeitiçada por você até a magia terminar ou até você ou seus companheiros fazerem algo nocivo contra ela. A criatura enfeitiçada o considera um conhecido amigável. Quando a magia termina, a criatura sabe que foi enfeitiçada por você.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 4º. As criaturas devem estar a até 30 ft. umas das outras quando você as mirar.'
    },
    {
        id: 'sp_fire_shield', name: 'Escudo de Fogo', level: 4, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '2d8 Fogo/Frio', notes: 'D: 10m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de fósforo para escudo quente ou um pedaço de gelo para escudo frio).\n\nChamas tênues envolvem você pela duração, lançando luz plena em um raio de 10 ft. e penumbra por mais 10 ft. Você pode usar sua ação para encerrar a magia mais cedo.\n\nAs chamas fornecem um escudo quente ou um escudo frio, à sua escolha. O escudo quente concede resistência contra dano de frio, e o escudo frio concede resistência contra dano de fogo.\n\nAlém disso, sempre que uma criatura a até 5 ft. de você o atingir com um ataque corpo a corpo enquanto o escudo estiver ativo, o escudo irrompe em chamas. O atacante sofre 2d8 de dano de fogo se você tiver um escudo quente, ou 2d8 de dano de frio se você tiver um escudo frio.'
    },
    {
        id: 'sp_otilukes_resilient_sphere', name: 'Esfera Resiliente de Otiluke', level: 4, school: 'Evocação',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Esfera Imune', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma esfera de cristal transparente de 1 polegada de diâmetro e uma esfera de cristal semelhante feita de três partes).\n\nUma esfera de força brilhante envolve uma criatura ou objeto de tamanho Grande ou menor dentro do alcance. A esfera permanece pela duração e não pode ser encerrada exceto por desintegração.\n\nSe o alvo for uma criatura que não queira ser afetada, ela deve fazer um teste de resistência de Destreza. Em caso de falha, a criatura fica presa dentro da esfera pela duração. Em caso de sucesso, a criatura evita a esfera, e a magia não tem efeito.\n\nNada — nem objetos físicos, energia ou outros efeitos mágicos — pode atravessar a barreira, de dentro ou de fora, embora uma criatura dentro da esfera possa respirar. A esfera é imune a todo dano, e uma criatura ou objeto dentro dela não pode ser danificado por ataques ou efeitos originados de fora, nem uma criatura dentro da esfera pode ferir qualquer coisa fora dela.\n\nA esfera é leve o suficiente para ser erguida ou movida. Se for empurrada ou movida, o que estiver dentro dela move-se junto. Uma criatura aprisionada pode usar sua ação para empurrar contra a parede da esfera e assim fazê-la rolar até metade do seu deslocamento. Da mesma forma, o conteúdo pode ser empurrado para fora através do movimento de uma criatura do lado de fora.'
    },
    {
        id: 'sp_watery_sphere', name: 'Esfera Aquosa', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'FOR',
        effect: 'Impedido (4 Méd.)', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma gota de água).\n\nVocê conjura uma esfera de água com 10 ft. de diâmetro em um ponto que possa ver dentro do alcance. A esfera pode flutuar no ar, mas não pode se mover além do alcance da magia. A esfera permanece até você perder a concentração ou a duração terminar.\n\nQualquer criatura no espaço da esfera quando ela é conjurada deve fazer um teste de resistência de Força. Em falha, a criatura fica impedida e arrastada pela esfera. Em sucesso, é empurrada para fora da esfera. Você pode incluir até quatro criaturas de tamanho Médio ou menores dentro da esfera.\n\nComo uma ação, você pode mover a esfera até 30 ft. em linha reta, levando todas as criaturas dentro dela. Se passar por criaturas, elas fazem TR de Força para não serem capturadas. Uma criatura presa dentro da esfera pode fazer um teste de Força contra sua CD de magia como ação para escapar (não provoca ataque de oportunidade). Se o ar acabar, a criatura dentro da esfera começa a sufocar após um número de rodadas igual a 1 + seu modificador de Constituição (mínimo de 1 rodada). Quando a magia termina, a esfera cai no chão e extingue chamas abertas a até 30 ft. dela.'
    },
    {
        id: 'sp_storm_sphere', name: 'Esfera de Tempestade', level: 4, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '2d6 Conc. / 4d6 Elét.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nUma esfera de 20 ft. de raio de ar giratório e tempestuoso ganha vida em um ponto que você escolher dentro do alcance. A esfera permanece pela duração, e a área dela é terreno difícil.\n\nQuando a esfera aparece, cada criatura dentro dela deve fazer um teste de resistência de Força. Em falha, sofre 2d6 de dano de concussão. A criatura também deve fazer esse teste de resistência sempre que encerrar seu turno dentro da esfera.\n\nComo uma ação bônus após conjurar a magia, você pode direcionar um relâmpago da esfera para uma criatura que possa ver a até 60 ft. dela. Faça um ataque mágico à distância contra o alvo. Você tem vantagem na jogada de ataque se o alvo estiver dentro da esfera. Em um acerto, o alvo sofre 4d6 de dano elétrico.\n\nCriaturas dentro da esfera não conseguem enxergar para fora dela, e ataques feitos para dentro ou para fora da esfera têm desvantagem.\n\nEm Níveis Superiores: O dano de ambos os efeitos aumenta em 1d6 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_fabricate', name: 'Fabricar', level: 4, school: 'Transmutação',
        castingTime: '10m', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Criar Objeto', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê converte matéria-prima em produtos de mesmo material. Por exemplo, você pode fabricar uma ponte de madeira a partir de um aglomerado de árvores, uma parede de pedra a partir de uma pedreira ou um barco de várias fontes de cânhamo.\n\nEscolha matérias-primas que possa ver dentro do alcance. Você pode fabricar um objeto Grande ou menor (contido em um cubo de 10 ft., ou em oito cubos contíguos de 5 ft.) se estiver trabalhando com madeira, metal ou outro material mineral. Se estiver trabalhando com um material mais simples, como vidro ou tecido, você pode fabricar qualquer objeto de tamanho que caiba em um cubo de 15 ft. A qualidade dos objetos feitos pela magia é proporcional à qualidade das matérias-primas.\n\nCriaturas ou itens mágicos não podem ser criados ou transmutados por esta magia. Você também não pode usar esta magia para criar itens que exijam um alto grau de artesanato, como joias, armas, vidro, armaduras ou outros itens elaborados, a menos que tenha proficiência com o tipo de ferramenta de artesão usada para criar tais objetos.'
    },
    {
        id: 'sp_guardian_of_nature', name: 'Guardião da Natureza', level: 4, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Forma Bestial/Árvore', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V.\n\nUm espírito da natureza responde ao seu chamado e transforma você em um guardião feroz. A transformação dura até a magia terminar. Você escolhe uma das seguintes formas ao conjurar a magia:\n• Besta Primordial: seu deslocamento aumenta em 10 ft., você ganha Visão no Escuro em um raio de 120 ft., e ataques com arma que usam Força ou Destreza têm vantagem se você não estiver usando armadura média ou pesada. Seus ataques com arma também causam 1d6 de dano de força extra em um acerto.\n• Grande Árvore: você ganha 10 pontos de vida temporários. Você tem vantagem em testes de resistência de Constituição que faz para manter sua concentração nesta magia. Enquanto estiver no chão, a área em um raio de 15 ft. ao seu redor é terreno difícil para seus inimigos. Além disso, suas jogadas de ataque com arma que usam Destreza ou Sabedoria têm vantagem.'
    },
    {
        id: 'sp_guardian_of_faith', name: 'Guardião da Fé', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'DES',
        effect: '20 Radiante (60 máx.)', notes: 'D: 8h • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nUm guardião Grande e espectral aparece e paira por 8 horas em um espaço desocupado à sua escolha que você possa ver dentro do alcance. O guardião ocupa esse espaço e é obscurecido por uma luz pálida. Ele parece uma figura majestosa de uma divindade ou de um anjo, conforme apropriado para você.\n\nQualquer criatura que seja hostil a você e que se mova para um espaço a até 10 ft. do guardião pela primeira vez em um turno deve fazer um teste de resistência de Destreza. A criatura sofre 20 de dano radiante em falha, ou metade desse dano em sucesso. O guardião desaparece quando tiver causado um total de 60 de dano.\n\nO guardião não pode ser atacado, exceto por efeitos mágicos específicos, e não pode ser movido.'
    },
    {
        id: 'sp_giant_insect', name: 'Inseto Gigante', level: 4, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê anima até dez centopeias, três aranhas, cinco vespas ou um escorpião dentro do alcance e os transforma em versões gigantescas de suas formas naturais até a magia terminar. Uma centopeia torna-se uma centopeia gigante, uma aranha torna-se uma aranha gigante, uma vespa torna-se uma vespa gigante e um escorpião torna-se um escorpião gigante.\n\nCada criatura obedece aos seus comandos e age em seu próprio turno na sua iniciativa. O Mestre tem as estatísticas dessas criaturas e resolve suas ações e movimentos.'
    },
    {
        id: 'sp_greater_invisibility', name: 'Invisibilidade Maior', level: 4, school: 'Ilusão',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Invisível', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê ou uma criatura que você tocar torna-se invisível até a magia terminar. Tudo o que o alvo estiver vestindo ou carregando fica invisível enquanto estiver na posse da criatura.\n\nAo contrário de Invisibilidade, o alvo permanece invisível mesmo se atacar ou conjurar uma magia.'
    },
    {
        id: 'sp_summon_aberration', name: 'Invocar Aberração', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (um tentáculo e um globo ocular em conserva dentro de uma jarra de platina no valor mínimo de 400 po).\n\nVocê chama um espírito aberrante de um lugar além das estrelas. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Aberrante. Quando você conjura a magia, escolha o tipo: Observador, Slaad ou Cria Estelar. A criatura assemelha-se a uma aberração da sua escolha que tenha o tipo escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_summon_construct', name: 'Invocar Constructo', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (uma caixa ornamentada de ouro e pedra no valor mínimo de 400 po).\n\nVocê chama o espírito de um constructo. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Constructo. Quando você conjura a magia, escolha um material: Argila, Metal ou Pedra. A criatura assemelha-se a um constructo da sua escolha (como um gárgula ou golem) feito do material escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_summon_greater_demon', name: 'Invocar Demônio Maior', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação (ND 5)', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (uma tigela ou frasco com sangue de humanoide morta nas últimas 24 horas).\n\nVocê pronuncia palavras arcanas, convocando um demônio das profundezas caóticas do Abismo. Você escolhe o ND do demônio, que deve ser 5 ou menor, e o Mestre escolhe o demônio, como um chasme ou um khargra. O demônio aparece em um espaço desocupado que você possa ver dentro do alcance, e desaparece quando cai a 0 PV ou quando a magia termina.\n\nRole iniciativa para o demônio, que faz seus próprios turnos. Quando você conjura a magia e no fim de cada um dos turnos do demônio, o demônio faz um teste de resistência de Carisma. A magia tem desvantagem nesse teste se você disser o verdadeiro nome do demônio. Se o demônio falhar, ele obedece aos seus comandos. Se passar, o demônio não é mais restrito por você e se torna hostil a você e a outras criaturas. Ele ataca qualquer criatura mais próxima.\n\nEm Níveis Superiores: O ND máximo aumenta em 1 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_summon_elemental', name: 'Invocar Elemental', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (ar, terra corrente, cinzas e água dentro de um frasco de vidro no valor mínimo de 400 po).\n\nVocê chama um espírito do Plano Elemental. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Elemental. Quando você conjura a magia, escolha um tipo de elemento: Ar, Terra, Fogo ou Água. A criatura assemelha-se a um elemental da sua escolha que possui o tipo escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_locate_creature', name: 'Localizar Criatura', level: 4, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Localizar 1.000 ft.', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de pelo de cão de caça).\n\nDescreva ou nomeie uma criatura que seja familiar a você. Você sente a direção para a criatura, desde que ela esteja a até 1.000 ft. de você. Se a criatura estiver em movimento, você sabe a direção do movimento dela.\n\nA magia pode localizar uma criatura específica que você conheça ou a criatura mais próxima de um tipo específico (como um humano ou um unicórnio), desde que você já tenha visto tal criatura de perto — a até 30 ft. — pelo menos uma vez. Se a criatura que você descreveu ou nomeou estiver em uma forma diferente, como sob os efeitos de uma magia Metamorfose, esta magia não localiza a criatura.\n\nEsta magia não pode localizar uma criatura se qualquer água corrente com pelo menos 10 ft. de largura bloquear um caminho direto entre você e a criatura.'
    },
    {
        id: 'sp_blight', name: 'Malogro', level: 4, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'save', saveStat: 'CON',
        effect: '8d8 Necrótico', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nOndas de energia necromântica lavam uma criatura à sua escolha que possa ver dentro do alcance, drenando umidade e vitalidade dela. O alvo deve fazer um teste de resistência de Constituição. O alvo sofre 8d8 de dano necrótico em falha, ou metade desse dano em sucesso. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nSe você mirar uma criatura planta ou uma planta mágica, ela faz o teste de resistência com desvantagem, e a magia causa o dano máximo a ela.\n\nSe você mirar uma planta não mágica que não seja uma criatura, como uma árvore ou arbusto, ela não faz o teste de resistência; ela simplesmente seca e morre.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o dano aumenta em 1d8 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_polymorph', name: 'Metamorfose', level: 4, school: 'Transmutação',
        castingTime: '1A', range: '60 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Transformação', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um casulo de lagarta).\n\nEsta magia transforma uma criatura que você possa ver dentro do alcance em uma nova forma. Uma criatura não voluntária deve fazer um teste de resistência de Sabedoria para evitar o efeito. A magia não tem efeito sobre metamorfos ou criaturas com 0 pontos de vida.\n\nA transformação dura pela duração, ou até o alvo cair a 0 pontos de vida ou morrer. A nova forma pode ser qualquer besta cujo nível de desafio seja igual ou menor que o nível do alvo (ou o ND do alvo, se ele não tiver nível). As estatísticas da criatura, incluindo tamanho e tipo de criatura, são substituídas pelas estatísticas da besta escolhida. O alvo mantém sua personalidade e alinhamento.\n\nO alvo assume os pontos de vida de sua nova forma. Quando reverte à sua forma normal, a criatura retorna ao número de pontos de vida que tinha antes de se transformar. Se reverter porque caiu a 0 PV, qualquer dano excedente da forma de besta é transferido para sua forma normal, contanto que o dano excedente não reduza os pontos de vida normais da criatura a 0 ou menos. A criatura não morre de dano excedente na forma normal a menos que esse dano reduza seus pontos de vida normais a 0.\n\nA criatura não pode realizar nenhuma ação que sua nova forma de besta não seja fisicamente capaz de realizar. Seu equipamento se funde na nova forma. O alvo não pode ativar, usar, empunhar ou se beneficiar de qualquer equipamento até reverter à sua forma normal.'
    },
    {
        id: 'sp_stone_shape', name: 'Moldar Rochas', level: 4, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Moldar 5 ft.', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (argila macia que deve ser moldada no formato aproximado do objeto de pedra desejado).\n\nVocê toca um objeto de pedra de tamanho Médio ou menor ou uma seção de pedra que não tenha mais de 5 ft. em qualquer dimensão, e a molda no formato que você desejar por sua ação. Assim, por exemplo, você pode moldar uma rocha grande em uma arma, estátua ou cofre, ou fazer uma pequena passagem através de uma parede de 5 ft. de espessura, contanto que a parede tenha menos de 5 ft. de espessura. Você também pode moldar uma porta de pedra ou sua estrutura para selar a porta fechada. O objeto criado pode ter até duas dobradiças e um trinco, mas mecanismos detalhados de dobradiça, trava e fechadura não são possíveis.'
    },
    {
        id: 'sp_freedom_of_movement', name: 'Movimentação Livre', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Restrição', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma tira de couro, envolta ao redor do braço ou de um membro semelhante).\n\nVocê toca uma criatura voluntária. Pela duração, o movimento do alvo não é afetado por terreno difícil, e magias e outros efeitos mágicos não podem reduzir o deslocamento do alvo nem fazer com que o alvo fique paralisado ou impedido.\n\nO alvo também pode gastar 5 ft. de movimento para escapar automaticamente de restrições não mágicas, como algemas ou uma criatura que esteja agarrando-o. Por fim, estar submerso não impõe nenhuma penalidade ao deslocamento ou ataques do alvo.'
    },
    {
        id: 'sp_wall_of_fire', name: 'Muralha de Fogo', level: 4, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '5d8 Fogo', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno pedaço de fósforo).\n\nVocê cria uma muralha de fogo em uma superfície sólida dentro do alcance. Você pode fazer a muralha ter até 60 ft. de comprimento, 20 ft. de altura e 1 ft. de espessura, ou criar uma muralha circular com até 20 ft. de diâmetro, 20 ft. de altura e 1 ft. de espessura. A muralha é opaca e dura pela duração.\n\nQuando a muralha aparece, cada criatura dentro de sua área deve fazer um teste de resistência de Destreza. Em falha, sofre 5d8 de dano de fogo, ou metade desse dano em sucesso.\n\nUm lado da muralha, escolhido por você quando conjura a magia, causa 5d8 de dano de fogo a cada criatura que encerre seu turno a até 10 ft. desse lado ou dentro da muralha. O outro lado não causa nenhum dano. O dano ocorre apenas uma vez por turno.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o dano aumenta em 1d8 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_arcane_eye', name: 'Olho Arcano', level: 4, school: 'Adivinhação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Sensor Móvel', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de pelo de morcego).\n\nVocê cria um olho mágico invisível dentro do alcance que paira no ar pela duração.\n\nVocê recebe mentalmente informações visuais do olho, que tem Visão no Escuro em um raio de 30 ft. O olho pode olhar em qualquer direção. Como uma ação, você pode mover o olho até 30 ft. em qualquer direção. Não há limite para a distância que o olho pode viajar de você, mas ele não pode atravessar barreiras sólidas. Uma abertura de pelo menos 1 polegada de diâmetro é suficiente para o olho passar através dela.'
    },
    {
        id: 'sp_stoneskin', name: 'Pele de Pedra', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Resist. Físico', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (pó de diamante no valor mínimo de 100 po, consumido pela magia).\n\nEsta magia transforma a carne de uma criatura voluntária que você tocar em substância semelhante a pedra. Até a magia terminar, o alvo tem resistência contra dano de concussão, cortante e perfurante não mágico.'
    },
    {
        id: 'sp_elemental_bane', name: 'Perdição Elemental', level: 4, school: 'Transmutação',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON',
        effect: '+2d6 Elemental', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nEscolha uma criatura que possa ver dentro do alcance e escolha um dos seguintes tipos de dano: ácido, frio, fogo, elétrico ou trovão.\n\nO alvo deve fazer um teste de resistência de Constituição. Em falha, ele não pode se beneficiar de resistência contra o tipo de dano escolhido até a magia terminar. Além disso, a primeira vez em cada turno em que o alvo sofrer dano do tipo escolhido, o alvo sofre 2d6 de dano extra do tipo escolhido.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, você pode mirar uma criatura adicional para cada nível de espaço acima do 4º. As criaturas devem estar a até 30 ft. umas das outras quando você as mirar.'
    },
    {
        id: 'sp_dimension_door', name: 'Porta Dimensional', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '500 ft.', hitType: 'none', saveStat: '',
        effect: 'Teleporte 500 ft.', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nVocê se teleporta do seu local atual para qualquer outro ponto dentro do alcance. Você chega exatamente no local desejado. Pode ser um local que você possa ver, um local que possa visualizar ou um local que possa descrever indicando distância e direção, como "200 ft. para baixo" ou "para cima a um ângulo de 45 graus por 300 ft.".\n\nVocê pode levar objetos consigo, desde que o peso não exceda o que você pode carregar normalmente. Você também pode levar uma criatura voluntária do seu tamanho ou menor que esteja a até 5 ft. de você. Essa criatura deve aparecer em um espaço desocupado a até 5 ft. do seu espaço de destino quando você chegar.\n\nSe você, uma criatura ou um objeto apareceria em um local que já está ocupado por um objeto ou criatura, você e qualquer criatura que esteja se movendo com você sofrem 4d6 de dano de força cada, e o teleporte falha em mover você.'
    },
    {
        id: 'sp_death_ward', name: 'Proteção contra a Morte', level: 4, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Evita 0 PV', notes: 'D: 8h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura e lhe concede uma medida de proteção contra a morte.\n\nA primeira vez que o alvo cair a 0 pontos de vida como resultado de sofrer dano antes de a magia terminar, o alvo em vez disso cai para 1 ponto de vida, e a magia termina.\n\nSe a magia ainda estiver ativa quando o alvo for submetido a um efeito que o mataria instantaneamente sem causar dano, esse efeito é anulado contra o alvo, e a magia termina.'
    },
    {
        id: 'sp_sickening_radiance', name: 'Radiância Adoecedora', level: 4, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'CON',
        effect: '4d10 Radiante', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nLuz pálida e doentia espalha-se a partir de um ponto que você escolher dentro do alcance em uma esfera de 30 ft. de raio. A luz dura até a magia terminar ou até você usá-la para dissipar a magia. A luz se espalha contornando cantos.\n\nQuando uma criatura entra na área da magia pela primeira vez em um turno ou inicia seu turno lá, essa criatura deve fazer um teste de resistência de Constituição. Em falha, sofre 4d10 de dano radiante e ganha um nível de exaustão. Além disso, pela duração, a criatura emite luz pálida em um raio de 5 ft. Essa luz torna a criatura incapaz de se beneficiar de estar invisível. Em sucesso, o alvo sofre apenas metade do dano e não sofre os outros efeitos.'
    },
    {
        id: 'sp_mordenkainens_private_sanctum', name: 'Santuário Particular de Mordenkainen', level: 4, school: 'Abjuração',
        castingTime: '10m', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Cubo 100 ft.', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um fino fio de prata, um pequeno pedaço de pergaminho, um pouco de resina e um pouco de pó de prata).\n\nVocê torna uma área dentro do alcance magicamente segura. A área é um cubo que pode ter de 5 ft. a 100 ft. de lado, centrada em um ponto dentro do alcance pela duração.\n\nQuando você conjura a magia, decide qual dos seguintes efeitos ocorrem dentro da área:\n• O som não pode atravessar a fronteira da área e nenhuma criatura fora dela pode ouvir nada que aconteça dentro.\n• A visão de criaturas fora da área é bloqueada, de modo que elas não conseguem enxergar o interior (e a área parece vazia ou sem detalhes).\n• Sensores criados por magias de adivinhação não podem aparecer dentro da área nem passar pela fronteira.\n• Criaturas na área não podem ser alvo de magias de adivinhação.\n• Nada pode teleportar para dentro ou para fora da área.\n• Viagem planar é bloqueada dentro da área.\n\nConjurar esta magia no mesmo local todos os dias por um ano torna este efeito permanente.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, você pode aumentar o tamanho do cubo em 100 ft. para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_shadow_of_moil', name: 'Sombra de Moil', level: 4, school: 'Necromancia',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '2d8 Necrótico', notes: 'D: 1m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (o olho de um morto-vivo no valor mínimo de 150 po).\n\nChamas de escuridão dançam ao seu redor até a magia terminar, tornando você densamente obscurecido para os outros. As chamas fornecem resistência a dano radiante. Além disso, sempre que uma criatura a até 10 ft. de você o atingir com um ataque, as chamas lançam uma retaliação sombria nela. O atacante sofre 2d8 de dano necrótico.'
    },
    {
        id: 'sp_ice_storm', name: 'Tempestade de Gelo', level: 4, school: 'Evocação',
        castingTime: '1A', range: '300 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d8 Conc. + 4d6 Frio', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de poeira e algumas gotas de água).\n\nUma chuva de pedras de granizo do tamanho de pedras de amolar chove do céu em um cilindro de 20 ft. de raio e 40 ft. de altura, centrado em um ponto dentro do alcance. Cada criatura no cilindro deve fazer um teste de resistência de Destreza. Uma criatura sofre 2d8 de dano de concussão e 4d6 de dano de frio em falha, ou metade desse dano em sucesso.\n\nO granizo transforma a área da magia em terreno difícil até o fim do seu próximo turno.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o dano de concussão aumenta em 1d8 para cada nível de espaço acima do 4º.'
    },
    {
        id: 'sp_hallucinatory_terrain', name: 'Terreno Alucinógeno', level: 4, school: 'Ilusão',
        castingTime: '10m', range: '300 ft.', hitType: 'none', saveStat: '',
        effect: 'Cubo 150 ft.', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pedra, um galho e um pouco de planta verde).\n\nVocê faz com que terreno natural em uma área de até 150 ft. de lado pareça, soe e cheire como outro tipo de terreno natural. Assim, campos abertos ou estradas podem ser alterados para parecerem pântanos, colinas, crevasses ou algum outro terreno difícil ou transitável. Estruturas artificiais, construções e seu conteúdo não podem ser alterados pela magia.\n\nOs efeitos táteis da magia tornam terreno difícil transitável ou vice-versa. A ilusão não esconde nada além do terreno; criaturas, estruturas e objetos na área que não façam parte da ilusão permanecem visíveis. A interação física revela a natureza ilusória de alguns elementos, e criaturas que examinarem a área com um teste de Inteligência (Investigação) contra sua CD de magia percebem a ilusão.'
    },
    {
        id: 'sp_evards_black_tentacles', name: 'Tentáculos Negros de Evard', level: 4, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d6 Conc. / Impedido', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de tentáculo de polvo ou lula gigante).\n\nTentáculos pretos e contorcidos brotam do chão em um quadrado de 20 ft. centrado em um ponto à sua escolha dentro do alcance. Pela duração, esses tentáculos cobrem o solo na área, tornando-o terreno difícil.\n\nQuando uma criatura entra na área afetada pela primeira vez em um turno ou inicia seu turno lá, a criatura deve fazer um teste de resistência de Destreza. Em falha, sofre 3d6 de dano de concussão e fica impedida pela magia até que a magia termine. Uma criatura que iniciar seu turno já impedida pelos tentáculos sofre 3d6 de dano de concussão.\n\nUma criatura impedida pelos tentáculos pode usar sua ação para fazer um teste de Força ou Destreza (à escolha dela) contra sua CD de magia. Em caso de sucesso, ela se liberta.'
    },
    {
        id: 'sp_grasping_vine', name: 'Vinha Esmagadora', level: 4, school: 'Conjuração',
        castingTime: '1BA', range: '30 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Puxar 20 ft.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê conjura uma vinha que brota do solo em um espaço desocupado que possa ver dentro do alcance. A magia dura até a concentração terminar.\n\nQuando você conjura a magia, pode fazer com que a vinha chicoteie uma criatura a até 30 ft. dela que possa ver. O alvo deve fazer um teste de resistência de Destreza. Em falha, se o alvo for de tamanho Grande ou menor, você pode puxá-lo até 20 ft. em linha reta em direção à vinha.\n\nEm cada um dos seus turnos antes de a magia terminar, você pode usar uma ação bônus para fazer com que a vinha chicoteie uma criatura a até 30 ft. dela que possa ver.'
    },
    {
        id: 'sp_divination', name: 'Adivinhação', level: 4, school: 'Adivinhação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '1 Pergunta', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (incenso e uma oferenda apropriada à sua religião, no valor mínimo de 25 po, consumidos pela magia).\n\nSeu nome e os componentes permitem que você entre em contato com uma divindade ou um servo divino. Você faz uma única pergunta sobre um evento, meta ou atividade específica que ocorrerá dentro de 7 dias. O Mestre oferece uma resposta verdadeira. A resposta pode ser uma frase curta, uma rima ou um presságio.\n\nA magia não leva em conta nenhuma circunstância possível que possa alterar o resultado, como a conjuração de magias adicionais ou a perda ou ganho de um companheiro. Se conjurar a magia duas ou mais vezes antes de concluir seu próximo descanso longo, há uma chance cumulativa de 25% para cada conjuração após a primeira de você não receber nenhuma resposta.'
    },
    {
        id: 'sp_vitriolic_sphere', name: 'Esfera Vitriólica', level: 4, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '10d4+5d4 Ácido', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (uma gota de bile de víbora).\n\nVocê aponta o dedo e uma esfera de ácido verde brilhante dispara até um ponto escolhido dentro do alcance e então explode em uma esfera de 20 ft. de raio. Cada criatura na área deve fazer um teste de resistência de Destreza. Em falha, a criatura sofre 10d4 de dano de ácido imediatamente e 5d4 de dano de ácido no fim do seu próximo turno. Em sucesso, sofre metade do dano inicial e nenhum dano no fim do próximo turno.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º círculo ou superior, o dano inicial aumenta em 2d4 para cada nível de espaço acima do 4º.'
    }
];