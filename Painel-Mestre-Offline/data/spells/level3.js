// ==========================================
// 3º CÍRCULO — 65 MAGIAS (PHB / XGE / TCE)
// ==========================================

export const SPELLS_LVL_3 = [
    {
        id: 'sp_plant_growth', name: 'Ampliar Plantas', level: 3, school: 'Transmutação',
        castingTime: '1A / 8h', range: '150 ft.', hitType: 'none', saveStat: '',
        effect: 'Raio 100 ft. / 0,5 mi', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEsta magia canaliza vitalidade para as plantas dentro de uma área específica. Você pode usá-la de uma das seguintes maneiras, escolhendo um dos efeitos quando conjura a magia:\n• Se conjurar a magia usando 1 ação, escolha um ponto dentro do alcance. Todas as plantas normais em um raio de 100 ft. centrado naquele ponto tornam-se espessas e frondosas. Uma criatura que se mover pela área deve gastar 4 ft. de movimento para cada 1 ft. que mover. Você pode excluir uma ou mais áreas de qualquer tamanho dentro da área da magia para que não sejam afetadas.\n• Se conjurar a magia ao longo de 8 horas, você enriquece a terra. Todas as plantas em um raio de meia milha centrado em um ponto dentro do alcance tornam-se enriquecidas por 1 ano. As plantas produzem o dobro da quantidade normal de alimento quando colhidas.'
    },
    {
        id: 'sp_animate_dead', name: 'Animar Mortos', level: 3, school: 'Necromancia',
        castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Morto-Vivo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de sangue, um pedaço de carne e uma pitada de farinha de osso).\n\nEsta magia cria um servo morto-vivo. Escolha uma pilha de ossos ou o cadáver de um humanoide Médio ou Pequeno dentro do alcance. Sua magia imbui o alvo com uma farsa de vitalidade, erguendo-o como uma criatura morta-viva. O alvo torna-se um esqueleto se você escolher ossos ou um zumbi se escolher um cadáver (o Mestre tem as estatísticas dessas criaturas).\n\nEm cada um dos seus turnos, você pode usar uma ação bônus para comandar mentalmente qualquer criatura que você tenha criado com esta magia se ela estiver a até 60 ft. de você (se controlar várias criaturas, pode comandar qualquer uma ou todas elas ao mesmo tempo, emitindo o mesmo comando para cada uma). Você decide qual ação a criatura realizará e para onde se moverá durante seu próximo turno, ou pode emitir um comando geral, como guardar uma câmara ou passagem. Se você não emitir nenhum comando, a criatura realiza apenas a ação de Esquivar e se move apenas para evitar o perigo. Uma vez dada uma ordem, a criatura continua a segui-la até que a tarefa seja concluída.\n\nA criatura fica sob seu controle por 24 horas, após o que ela para de obedecer a qualquer comando dado por você. Para manter o controle da criatura por mais 24 horas, você deve conjurar esta magia novamente sobre ela antes que o período atual de 24 horas termine. Esse uso da magia mantém o controle de até quatro criaturas que você tenha animado com ela, em vez de animar uma nova.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, você anima ou reafirma o controle de duas criaturas mortas-vivas adicionais para cada nível de espaço acima do 3º. Cada uma das criaturas deve vir de um cadáver ou pilha de ossos diferente.'
    },
    {
        id: 'sp_aura_of_vitality', name: 'Aura de Vitalidade', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: '2d6 Cura (BA)', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nEnergia curativa irradia de você em uma aura com 30 ft. de raio. Até a magia terminar, a aura se move com você, centrada em você. Você pode usar uma ação bônus para fazer com que uma criatura na aura (incluindo você) recupere 2d6 pontos de vida.'
    },
    {
        id: 'sp_fireball', name: 'Bola de Fogo', level: 3, school: 'Evocação',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '8d6 Fogo', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pequena bolinha de guano de morcego e enxofre).\n\nUm feixe brilhante dispara do seu dedo indicador até um ponto escolhido dentro do alcance e então explode com um rugido abafado em uma explosão de chamas. Cada criatura em uma esfera de 20 ft. de raio centrada naquele ponto deve fazer um teste de resistência de Destreza. Um alvo sofre 8d6 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nO fogo se espalha contornando cantos. Ele incendeia objetos inflamáveis na área que não estejam sendo vestidos ou carregados.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o dano aumenta em 1d6 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_water_walk', name: 'Caminhar sobre as Águas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Até 10 Criaturas', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de cortiça).\n\nEsta magia concede a habilidade de se mover através de qualquer superfície líquida — como água, ácido, lama, neve, areia movediça ou lava — como se fosse solo firme inofensivo (criaturas que cruzam lava derretida ainda podem sofrer dano do calor). Até dez criaturas voluntárias que você possa ver dentro do alcance ganham esse efeito pela duração.\n\nSe um alvo estiver submerso em um líquido quando a magia for conjurada, a magia o ergue imediatamente à taxa de 60 ft. por rodada até que ele possa caminhar na superfície do líquido.'
    },
    {
        id: 'sp_magic_circle', name: 'Círculo Mágico', level: 3, school: 'Abjuração',
        castingTime: '1m', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: 'Cilindro 10 ft.', notes: 'D: 1h • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (água benta ou pó de prata e ferro no valor mínimo de 100 po, consumidos pela magia).\n\nVocê cria um cilindro de energia mágica com 10 ft. de raio e 20 ft. de altura centrado em um ponto no chão que possa ver dentro do alcance. Runas luminosas marcam o cilindro e podem ter um dos seguintes efeitos (escolhidos ao conjurar):\n• Você pode criar uma ou mais barreira(s) contra celestiais, elementais, feéricos, corruptores ou mortos-vivos. O cilindro impede que criaturas do tipo escolhido entrem na área por meios não mágicos e impede que elas atinjam qualquer criatura dentro do cilindro ou miram-nas com magias ou efeitos mágicos. Criaturas que já estejam dentro ou que atravessem por teleporte/viagem planar não são bloqueadas, mas sofrem as mesmas restrições de ataque/efeito contra alvos protegidos.\n• Você pode inverter os efeitos da barreira para impedir que criaturas do tipo escolhido saiam da área.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, a duração aumenta em 1 hora para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_clairvoyance', name: 'Clarividência', level: 3, school: 'Adivinhação',
        castingTime: '10m', range: '1 milha', hitType: 'none', saveStat: '',
        effect: 'Sensor Remoto', notes: 'D: 10m • V/S/M*',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um foco no valor mínimo de 100 po, seja um chifre com joias para ouvir ou um olho de vidro para enxergar).\n\nVocê cria um sensor invisível dentro do alcance em um local que lhe seja familiar (um local que você já tenha visitado ou visto antes) ou em um local óbvio que não lhe seja familiar (como atrás de uma porta, em um corredor ou em um bosque). O sensor permanece imóvel pela duração e não pode ser atacado nem interagido fisicamente.\n\nQuando você conjura a magia, escolhe ver ou ouvir. Você pode usar o sentido escolhido através do sensor como se estivesse no espaço dele. Com uma ação, você pode alternar entre ver e ouvir.\n\nUma criatura que possa ver o sensor (como uma criatura que se beneficie de Ver o Invisível ou Visão Verdadeira) vê um globo luminoso intangível do tamanho do seu punho.'
    },
    {
        id: 'sp_catnap', name: 'Cochilo', level: 3, school: 'Encantamento',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Desc. Curto (10m)', notes: 'D: 10m • S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: S, M (um pouco de areia).\n\nVocê faz um aceno relaxante e até três criaturas voluntárias à sua escolha que você possa ver dentro do alcance caem inconscientes pela duração. A magia termina para um alvo se ele sofrer dano ou se alguém usar uma ação para sacudi-lo ou dar um tapa para acordá-lo.\n\nEnquanto estiver inconsciente dessa forma, o alvo não tem sonhos e recupera apenas os pontos de vida(s) ou habilidades que exigem um descanso curto. Este benefício não pode ser usado novamente por uma mesma criatura até que ela termine um descanso longo.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_conjure_animals', name: 'Conjurar Animais', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê invoca espíritos feéricos que assumem formas bestiais e aparecem em espaços desocupados que você possa ver dentro do alcance. Escolha uma das opções a seguir para o que aparece:\n• Uma besta de nível de desafio (ND) 2 ou menor\n• Duas bestas de ND 1 ou menor\n• Quatro bestas de ND 1/2 ou menor\n• Oito bestas de ND 1/4 ou menor\n\nCada besta também é considerada um espírito feérico e desaparece quando cai a 0 pontos de vida ou quando a magia termina. As criaturas invocadas são amigáveis a você e aos seus companheiros. Role a iniciativa para as criaturas invocadas como um grupo, que faz seus próprios turnos. Elas obedecem a quaisquer comandos verbais que você emitir (nenhuma ação é exigida). Se você não emitir nenhum comando, elas se defendem de criaturas hostis, mas não realizam nenhuma ação.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de nível superior, você pode escolher uma das opções acima, mas com um ND maior: o dobro do número de criaturas com um espaço de 5º círculo, o triplo com um espaço de 7º círculo e o quádruplo com um espaço de 9º círculo.'
    },
    {
        id: 'sp_conjure_barrage', name: 'Conjurar Saraivada', level: 3, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (60 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '3d8 Arma', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma munição de arma à distância ou uma arma de arremesso).\n\nVocê lança uma munição ou arma de arremesso da sua mão ou dispara uma munição usando uma arma à distância. Ao fazer isso, a munição ou arma se multiplica para criar uma saraivada letal. Cada criatura em um cone de 60 ft. deve fazer um teste de resistência de Destreza. Uma criatura sofre 3d8 de dano em falha, ou metade desse dano em sucesso. O tipo de dano é o mesmo do tipo da munição ou arma usada.'
    },
    {
        id: 'sp_counterspell', name: 'Contra-Mágica', level: 3, school: 'Abjuração',
        castingTime: '1R', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Anular Magia', notes: 'Instantânea • S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: S.\nGatilho: Reação quando você vê uma criatura a até 60 ft. de você conjurando uma magia.\n\nVocê tenta interromper uma criatura no processo de conjurar uma magia. Se a criatura estiver conjurando uma magia de 3º círculo ou inferior, a magia falha e não tem efeito. Se estiver conjurando uma magia de 4º círculo ou superior, faça um teste de habilidade usando seu atributo de conjuração. A CD é igual a 10 + o círculo da magia. Em sucesso, a magia da criatura falha e não tem efeito.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, a magia interrompida falha automaticamente se o círculo dela for menor ou igual ao nível do espaço de magia que você usou.'
    },
    {
        id: 'sp_call_lightning', name: 'Convocar Relâmpagos', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d10 Elétrico', notes: 'D: 10m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma nuvem de tempestade surge no formato de um cilindro com 10 ft. de altura e 60 ft. de raio, centrada em um ponto que você possa ver diretamente acima de você (a até 100 ft. no ar). A magia falha se você não puder ver o ponto onde a nuvem aparecerá.\n\nQuando você conjura a magia, escolha um ponto que possa ver dentro do alcance. Um relâmpago desce da nuvem até esse ponto. Cada criatura a até 5 ft. daquele ponto deve fazer um teste de resistência de Destreza. Uma criatura sofre 3d10 de dano elétrico em falha, ou metade desse dano em sucesso.\n\nEm cada um dos seus turnos até a magia terminar, você pode usar sua ação para convocar um relâmpago dessa forma novamente, mirando o mesmo ponto ou um diferente.\n\nSe você estiver ao ar livre em condições de tempestade quando conjurar esta magia, a magia concede controle sobre a tempestade existente em vez de criar uma nova. Sob tais condições, a magia adiciona 1d10 ao dano que os relâmpagos podem causar com ela.\n\nEm Níveis Superiores: O dano aumenta em 1d10 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_create_food_and_water', name: 'Criar Alimentos', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '15 Humanoides', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê cria 45 lb. de comida e 30 galões de água em recipientes que você cria ou no chão, o suficiente para sustentar até quinze humanoides ou cinco montarias por 24 horas. A comida é insípida, mas nutritiva, e estraga se não for consumida após 24 horas.'
    },
    {
        id: 'sp_dispel_magic', name: 'Dissipar Magia', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Dissipar', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEscolha uma criatura, objeto ou efeito mágico dentro do alcance. Qualquer magia de 3º círculo ou inferior no alvo termina. Para cada magia de 4º círculo ou superior no alvo, faça um teste de habilidade usando seu atributo de conjuração. A CD é igual a 10 + o círculo da magia. Em sucesso, a magia termina.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, você encerra automaticamente os efeitos de uma magia no alvo se o círculo dela for menor ou igual ao nível do espaço de magia que você usou.'
    },
    {
        id: 'sp_elemental_weapon', name: 'Arma Elemental', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1 Atq / +1d4 Elem.', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma arma não mágica que você tocar torna-se uma arma mágica. Escolha um tipo de dano: ácido, frio, fogo, elétrico ou trovão. Até a magia terminar, a arma tem +1 de bônus nas jogadas de ataque e causa 1d4 de dano extra do tipo escolhido em um acerto.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 5º ou 6º círculo, o bônus nas jogadas de ataque aumenta para +2 e o dano extra aumenta para 2d4. Usando um espaço de 7º círculo ou superior, o bônus aumenta para +3 e o dano extra aumenta para 3d4.'
    },
    {
        id: 'sp_sending', name: 'Enviar Mensagem', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Ilimitado', hitType: 'none', saveStat: '',
        effect: 'Mensagem (25 pal.)', notes: 'D: 1 rd • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno pedaço de fio de cobre).\n\nVocê envia uma mensagem curta de vinte e cinco palavras ou menos para uma criatura com a qual esteja familiarizado. A criatura ouve a mensagem na mente, reconhece você como o remetente se souber quem você é e pode responder imediatamente de forma semelhante.\n\nA magia permite que criaturas com Inteligência pelo menos igual a 1 compreendam o significado da sua mensagem.\n\nVocê pode enviar a mensagem a qualquer distância e até mesmo para outros planos de existência, mas se o alvo estiver em um plano diferente, há 5% de chance de a mensagem não chegar.'
    },
    {
        id: 'sp_erupting_earth', name: 'Erupção Terrestre', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '3d12 Concussão', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (um pedaço de obsidiana).\n\nEscolha um ponto no chão que possa ver dentro do alcance. Uma fonte de terra e pedra agitada irrompe em um cubo de 20 ft. centrado naquele ponto. Cada criatura na área deve fazer um teste de resistência de Destreza. Uma criatura sofre 3d12 de dano de concussão em falha, ou metade desse dano em sucesso.\n\nAlém disso, o solo na área torna-se terreno difícil até ser limpo. Cada espaço de 5 ft. na área requer pelo menos 1 minuto para ser limpo manualmente.\n\nEm Níveis Superiores: O dano aumenta em 1d12 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_spirit_guardians', name: 'Espíritos Guardiões', level: 3, school: 'Conjuração',
        castingTime: '1A', range: 'Pessoal (15 ft.)', hitType: 'save', saveStat: 'SAB',
        effect: '3d8 Radiante/Necr.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um símbolo sagrado).\n\nVocê invoca espíritos que o protegem. Eles flutuam ao seu redor em um raio de 15 ft. pela duração. Se você for bom ou neutro, a forma espectral deles é angelical ou feérica (à sua escolha). Se for mau, eles parecem diabólicos.\n\nQuando você conjura a magia, pode designar qualquer número de criaturas que possa ver para não serem afetadas por ela. A área afetada torna-se terreno difícil para outras criaturas, e quando o deslocamento de uma criatura afetada é reduzido pela magia, ele é reduzido pela metade.\n\nQuando uma criatura hostil entra na área pela primeira vez em um turno ou inicia seu turno lá, essa criatura deve fazer um teste de resistência de Sabedoria. Em falha, sofre 3d8 de dano necrótico (se for você ou se escolher necrótico) ou 3d8 de dano radiante (se escolher radiante). Em sucesso, sofre metade desse dano.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o dano aumenta em 1d8 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_speak_with_dead', name: 'Falar com os Mortos', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '10 ft.', hitType: 'none', saveStat: '',
        effect: '5 Perguntas', notes: 'D: 10m • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (incenso aceso).\n\nVocê concede a semelhança de vida e fala a um cadáver à sua escolha dentro do alcance, permitindo que você faça perguntas a ele. O cadáver deve ter boca e não pode ser um morto-vivo. A magia falha se o cadáver foi alvo desta magia nos últimos 10 dias.\n\nAté a magia terminar, você pode fazer até cinco perguntas ao cadáver. O cadáver só sabe o que sabia em vida, incluindo os idiomas que conhecia. Ele pode responder honestamente ou ser evasivo, mas não é obrigado a dizer algo que nunca soube ou que seja contrário ao seu alinhamento, e não sabe o que aconteceu após sua morte.\n\nAs respostas são geralmente breves, crípticas ou repetitivas, e o cadáver não é compelido a oferecer detalhes extras nem a explicar enigmas.'
    },
    {
        id: 'sp_speak_with_plants', name: 'Falar com Plantas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: 'Comunicação', notes: 'D: 10m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê imbui plantas dentro de 30 ft. de você com senciência limitada e capacidade de animação, permitindo que você se comunique com elas e as compreenda.\n\nVocê pode fazer perguntas sobre eventos do último dia no entorno das plantas, permitindo que elas relatem sobre criaturas que passaram, o clima e outras circunstâncias. Você também pode fazer com que plantas temporariamente tornem terreno difícil terreno normal ou vice-versa.\n\nA magia não permite que plantas sensientes (como árvores despertas) ajam como aliados, mas elas podem fazer um pequeno favor a você, a critério do Mestre.'
    },
    {
        id: 'sp_feign_death', name: 'Fingir Morte', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Estado Catatônico', notes: 'D: 1h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de terra de cemitério).\n\nVocê toca uma criatura voluntária e a coloca em um estado cataléptico que é indistinguível da morte.\n\nPela duração, o alvo parece morto para todos os sentidos externos e para magias usadas para determinar o status do alvo ou detectar sua presença no local. O alvo fica cego e incapacitado, e seu deslocamento cai para 0.\n\nO alvo tem resistência contra todo dano, exceto dano psíquico, e não pode ser afetado por doenças. Além disso, a magia remove qualquer veneno que o alvo esteja sofrendo ou o impede de sofrer seus efeitos até a magia terminar.'
    },
    {
        id: 'sp_flame_arrows', name: 'Flechas Flamejantes', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: '+1d6 Fogo (×12)', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê toca uma aljava contendo flechas ou virotes. Quando um alvo é atingido por um ataque à distância com arma usando uma munição retirada da aljava, o alvo sofre 1d6 de dano de fogo extra. A magia termina na munição após ela atingir ou errar, e a magia encerra quando doze munições forem disparadas da aljava.\n\nEm Níveis Superiores: Você pode encantar duas munições adicionais para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_lightning_arrow', name: 'Flecha Relampejante', level: 3, school: 'Transmutação',
        castingTime: '1BA', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '4d8 Elétrico + 2d8', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nNa próxima vez que você fizer um ataque à distância com arma antes de a magia terminar, a munição da arma ou a própria arma se transforma em um raio de relâmpago. Faça a jogada de ataque normalmente. O alvo sofre 4d8 de dano elétrico em um acerto, ou metade desse dano em um erro. Esse dano substitui o dano normal da arma.\n\nAcertando ou errando, cada criatura a até 10 ft. do alvo deve fazer um teste de resistência de Destreza, sofrendo 2d8 de dano elétrico em falha, ou metade desse dano em sucesso.\n\nA munição ou arma então retorna à sua forma normal.\n\nEm Níveis Superiores: O dano de ambos os efeitos aumenta em 1d8 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_hunger_of_hadar', name: 'Fome de Hadar', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Frio + 2d6 Ácido', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma esfera de vidro com uma gavinhas de doze tentáculos).\n\nVocê abre um portal para um reino sombrio e extra-planar, um ponto onde você pode ouvir o som de lambidas, sorrisos e gorgolejos. Uma esfera de 20 ft. de raio de escuridão se centra em um ponto à sua escolha dentro do alcance e dura pela duração. A esfera se espalha contornando cantos. A área está densamente obscurecida. Nenhum som pode atravessar a área, e nenhuma criatura dentro dela pode se beneficiar de visão no escuro.\n\nQualquer criatura que iniciar seu turno na área sofre 2d6 de dano de frio. Qualquer criatura que terminar seu turno na área deve fazer um teste de resistência de Destreza ou sofrerá 2d6 de dano de ácido de tentáculos viscosos e invisíveis.'
    },
    {
        id: 'sp_gaseous_form', name: 'Forma Gasosa', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Nuvem (Voo 10 ft.)', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de gaze e um chumaço de fumaça).\n\nVocê transforma uma criatura voluntária que você tocar, junto com tudo o que estiver vestindo e carregando, em uma nuvem nebulosa pela duração. A magia termina se o alvo cair a 0 pontos de vida. Uma criatura na forma de névoa é invulnerável a todo dano de ataques não mágicos, tem resistência a dano de ataques mágicos e tem vantagem em testes de resistência de Força, Destreza e Constituição.\n\nO alvo pode se mover apenas com um deslocamento de voo de 10 ft. e não pode falar nem manipular objetos. Qualquer objeto que estiver carregando ou segurando não pode ser solto, jogado ou interagido de outra forma. O alvo não pode atacar ou conjurar magias.\n\nUma criatura na forma de névoa pode entrar e ocupar o espaço de outra criatura. Ela não pode passar por nada que bloqueie o ar, mas pode passar por espaços estreitos como frestas, ranhuras de fechadura ou fendas. Ela não pode cair e permanece flutuando no ar mesmo que fique inconsciente.'
    },
    {
        id: 'sp_intellect_fortress', name: 'Fortaleza do Intelecto', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Resist. Psíquico', notes: 'D: 1h • V',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V.\n\nPela duração, você ou uma criatura voluntária que você possa ver dentro do alcance tem resistência a dano psíquico, bem como vantagem em testes de resistência de Inteligência, Sabedoria e Carisma.\n\nEm Níveis Superiores: Você pode mirar uma criatura adicional para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_glyph_of_warding', name: 'Glifo de Vigilância', level: 3, school: 'Abjuração',
        castingTime: '1h', range: 'Toque', hitType: 'save', saveStat: 'DES',
        effect: '5d8 Elemental / Magia', notes: 'Até disparar • V/S/M*',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (incenso e pó de diamante no valor mínimo de 200 po, consumidos pela magia).\n\nAo conjurar esta magia, você inscreve um glifo que protege (ou prejudica) uma superfície em um objeto (como uma porta, baú ou livro) ou dentro de uma área que não exceda 10 ft. de diâmetro. Se escolher um objeto, ele deve permanecer onde está; se o objeto for movido a mais de 10 ft. de onde você conjurou a magia, o glifo é quebrado e a magia termina sem ser disparada. O glifo é quase invisível e requer um teste bem-sucedido de Inteligência (Investigação) contra sua CD de magia para ser encontrado.\n\nVocê decide o que dispara o glifo ao conjurá-lo. Em objetos, gatilhos comuns incluem abrir, tocar ou ler o objeto. Em áreas, gatilhos comuns incluem entrar na área ou tocar um ponto. Você pode refinar o gatilho para que a magia afete apenas criaturas que atendam a certos critérios (por exemplo, alinhamento, tipo ou nome).\n\nAo ser disparado, escolha entre:\n• Glifo Explosivo: uma explosão mágica irrompe em uma esfera de 20 ft. de raio centrada no glifo. Cada criatura na área deve fazer um teste de resistência de Destreza, sofrendo 5d8 de dano de ácido, frio, fogo, elétrico ou trovão (escolhido ao criar o glifo) em falha, ou metade desse dano em sucesso.\n• Magia Armazenada: você pode armazenar uma magia preparada de até 3º círculo que afete uma única criatura ou uma área dentro do glifo (pagando os componentes dela ao criar o glifo). Quando disparado, a magia armazenada é conjurada sem exigir concentração (se tiver concentração, dura sua duração total).\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o dano de um Glifo Explosivo aumenta em 1d8 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_major_image', name: 'Imagem Maior', level: 3, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'none', saveStat: '',
        effect: 'Ilusão 20 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de lã).\n\nVocê cria a imagem de um objeto, criatura ou outro fenômeno visível que não seja maior que um cubo de 20 ft. A imagem aparece em um ponto que possa ver dentro do alcance e dura pela duração. Ela parece completamente real, incluindo sons, cheiros e temperatura apropriados ao que está sendo retratado (mas não pode causar dano ou impor condições).\n\nEnquanto estiver dentro do alcance da ilusão, você pode usar sua ação para movê-la para qualquer outro ponto dentro do alcance, fazendo o movimento parecer natural. A interação física com a imagem revela ser uma ilusão, pois objetos atravessam-na. Uma criatura que usar sua ação para examinar a imagem pode determinar que é uma ilusão com um teste de Inteligência (Investigação) contra sua CD de magia, vendo através dela em caso de sucesso.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 6º círculo ou superior, a magia dura até ser dissipada, sem exigir sua concentração.'
    },
    {
        id: 'sp_nondetection', name: 'Indetectabilidade', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Imune Adivinhação', notes: 'D: 8h • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pitada de pó de diamante no valor mínimo de 25 po, consumida pela magia).\n\nPela duração, você esconde um alvo que você tocar de magia de adivinhação. O alvo pode ser uma criatura voluntária ou um local ou objeto que não seja maior que 10 ft. em qualquer dimensão. O alvo não pode ser alvo de nenhuma magia de adivinhação ou percebido através de sensores de vidência mágica.'
    },
    {
        id: 'sp_enemies_abound', name: 'Inimigos Abundam', level: 3, school: 'Encantamento',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'INT',
        effect: 'Confusão', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê alcança a mente de uma criatura que possa ver dentro do alcance e faz com que ela veja inimigos em todos os lugares. O alvo deve fazer um teste de resistência de Inteligência. Uma criatura é automaticamente bem-sucedida se for imune a ser amedrontada. Em falha, o alvo perde a capacidade de distinguir amigo de inimigo, tratando todas as criaturas que possa ver como inimigos até a magia terminar. O alvo pode fazer um teste de resistência de Inteligência sempre que sofrer dano. Em sucesso, a magia termina.\n\nSempre que a criatura afetada fizer uma jogada de ataque enquanto estiver sob os efeitos desta magia, ela escolhe o alvo aleatoriamente entre as criaturas que pode ver dentro do alcance do ataque. Se um inimigo provocar um ataque de oportunidade da criatura afetada, a criatura deve fazer o ataque se puder.'
    },
    {
        id: 'sp_summon_fey', name: 'Invocar Feérico', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (uma flor dourada no valor mínimo de 300 po).\n\nVocê chama um espírito feérico. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Feérico. Quando você conjura a magia, escolha um temperamento: Furioso, Alegre ou Traiçoeiro. A criatura assemelha-se a uma criatura feérica da sua escolha que possui o temperamento escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_summon_lesser_demons', name: 'Invocar Demônios Menores', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (um frasco de sangue de humanoide ou besta morto nas últimas 24 horas).\n\nVocê pronuncia palavras arcanas, convocando demônios das profundezas caóticas do Abismo. Role na tabela a seguir para determinar o que aparece:\n• 1–2: Dois demônios de ND 1 ou menor\n• 3–4: Quatro demônios de ND 1/2 ou menor\n• 5–6: Oito demônios de ND 1/4 ou menor\n\nO Mestre escolhe os demônios, como manes ou dretches, e você não escolhe o tipo. As criaturas aparecem em espaços desocupados que você possa ver dentro do alcance e desaparecem quando caem a 0 PV ou quando a magia termina.\n\nOs demônios são hostis a todas as criaturas, incluindo você. Role iniciativa para os demônios como um grupo, que faz seus próprios turnos. Os demônios perseguem e atacam os alvos mais próximos que puderem ver.\n\nComo parte da conjuração da magia, você pode traçar um círculo no chão usando o sangue usado como componente material. O círculo é grande o bastante para abranger sua posição. A magia não pode ser conjurada se o sangue for derramado após a conjuração começar. Enquanto estiver dentro do círculo, você é imune a ataques feitos pelos demônios criados e não pode ser alvo de suas habilidades, embora não possa se mover para fora do círculo ou usar teleporte para sair dele.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de nível superior, o número de demônios dobra com um espaço de 6º círculo e triplica com um espaço de 8º círculo.'
    },
    {
        id: 'sp_summon_shadowspawn', name: 'Invocar Cria das Sombras', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (lágrimas dentro de um frasco de cristal no valor mínimo de 300 po).\n\nVocê invoca um espírito sombrio. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas da Cria das Sombras. Quando você conjura a magia, escolha uma emoção: Fúria, Desespero ou Medo. A criatura assemelha-se a uma criatura feita de sombras da sua escolha que possui a emoção escolhida, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_summon_undead', name: 'Invocar Morto-Vivo', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Invocação', notes: 'D: 1h • V/S/M*',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S, M (um crânio dourado no valor mínimo de 300 po).\n\nVocê invoca um espírito morto-vivo. Ele se manifesta em um espaço desocupado que possa ver dentro do alcance. Esta forma corpórea usa as estatísticas do Espírito Morto-Vivo. Quando você conjura a magia, escolha o tipo: Fantasmagórico, Pútrido ou Esquelético. A criatura assemelha-se a uma criatura morta-viva da sua escolha que tenha o tipo escolhido, o que determina certas características no bloco de estatísticas. A criatura desaparece quando cai a 0 pontos de vida ou quando a magia termina.\n\nA criatura é amigável a você e aos seus companheiros. Em combate, ela compartilha sua iniciativa, mas realiza seu turno imediatamente após o seu. Ela obedece aos comandos verbais que você emite (nenhuma ação é exigida). Se você não emitir nenhum comando, ela realiza a ação de Esquivar e usa seu movimento para evitar o perigo.\n\nEm Níveis Superiores: Use um espaço de magia de nível superior: o bloco de estatísticas usa o nível do espaço em vários lugares.'
    },
    {
        id: 'sp_slow', name: 'Lentidão', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: '-2 CA / Lento', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma gota de melaço).\n\nVocê altera o tempo ao redor de até seis criaturas à sua escolha em um cubo de 40 ft. dentro do alcance. Cada alvo deve fazer um teste de resistência de Sabedoria. Em caso de sucesso, a magia não tem efeito sobre o alvo.\n\nEm caso de falha, a criatura sofre os seguintes efeitos até o fim da magia:\n• O deslocamento do alvo é reduzido pela metade.\n• O alvo sofre -2 de penalidade na CA e em testes de resistência de Destreza.\n• O alvo não pode usar reações.\n• No turno dele, o alvo pode realizar uma ação ou uma ação bônus, não ambos. Além disso, ele não pode realizar mais de um ataque com arma ou magia durante o turno dele.\n\nUm alvo afetado por esta magia faz outro teste de resistência de Sabedoria no fim de cada um dos turnos dele. Em sucesso, o efeito termina no alvo.'
    },
    {
        id: 'sp_daylight', name: 'Luz do Dia', level: 3, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Luz 60/120 ft.', notes: 'D: 1h • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma esfera de luz com 60 ft. de raio se espalha de um ponto à sua escolha dentro do alcance. A área é iluminada com luz plena e emite penumbra por mais 60 ft. Se o ponto escolhido for em um objeto que você esteja segurando ou em um objeto que não esteja sendo vestido ou carregado, a luz segue o objeto e move-se com ele. Cobrir completamente a fonte de luz com um objeto opaco bloqueia a luz.\n\nSe qualquer parte da área desta magia sobrepor-se a uma área de escuridão criada por uma magia de 3º círculo ou inferior, a magia que criou a escuridão é dissipada.'
    },
    {
        id: 'sp_spirit_shroud', name: 'Manto Espiritual', level: 3, school: 'Necromancia',
        castingTime: '1BA', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: '+1d8 Dano', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'TCE',
        desc: 'Componentes: V, S.\n\nVocê invoca os espíritos dos mortos, fazendo-os voar ao seu redor pela duração. Eles o protegem e o auxiliam em combate. Enquanto esta magia estiver ativa, qualquer ataque que você fizer causa 1d8 de dano extra quando atingir uma criatura a até 10 ft. de você. Esse dano é radiante se você for bom, necrótico se for mau, ou frio se for neutro.\n\nAlém disso, criaturas atingidas por esse dano não podem recuperar pontos de vida até o início do seu próximo turno.\n\nAté o magia terminar, qualquer criatura que começar seu turno a até 10 ft. de você tem seu deslocamento reduzido em 10 ft. até o início do próximo turno dela.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada dois níveis de espaço acima do 3º.'
    },
    {
        id: 'sp_crusaders_mantle', name: 'Manto do Cruzado', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'none', saveStat: '',
        effect: '+1d4 Radiante', notes: 'D: 1m • V',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V.\n\nPoder radiante emana de você em uma aura com 30 ft. de raio, inspirando outros a lutar contra o mal. Até a magia terminar, a aura move-se com você, centrada em você. Enquanto estiver na aura, cada criatura não hostil (incluindo você) causa 1d4 de dano radiante extra ao acertar um alvo com um ataque com arma.'
    },
    {
        id: 'sp_tidal_wave', name: 'Maremoto', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'DES',
        effect: '4d8 Conc. + Caído', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma gota de água).\n\nVocê conjura uma onda de água que cai no chão em um ponto à sua escolha dentro do alcance, espalhando-se em uma área que tem até 30 ft. de comprimento, até 10 ft. de largura e até 10 ft. de altura. Cada criatura na área deve fazer um teste de resistência de Destreza. Em falha, uma criatura sofre 4d8 de dano de concussão e cai no chão (caída). Em sucesso, sofre metade do dano e não cai no chão.\n\nA água então se espalha pelo chão em todas as direções, extinguindo chamas desprotegidas na área e em um raio de 30 ft. dela, e então desaparece.'
    },
    {
        id: 'sp_fear', name: 'Medo', level: 3, school: 'Ilusão',
        castingTime: '1A', range: 'Pessoal (30 ft.)', hitType: 'save', saveStat: 'SAB',
        effect: 'Amedrontado', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pena branca ou o coração de uma galinha).\n\nVocê projeta uma imagem fantasmagórica dos piores medos de uma criatura. Cada criatura em um cone de 30 ft. deve fazer um teste de resistência de Sabedoria se puder ver você.\n\nSe falhar, o alvo larga o que estiver segurando e fica amedrontado pela duração.\n\nEnquanto amedrontada por esta magia, uma criatura deve usar suas ações em cada um dos seus turnos para realizar a ação de Disparada (Dash) e fugir de você pelo caminho mais seguro disponível, a menos que não haja para onde fugir. Se a criatura terminar seu turno em um local onde não possa ver você, o alvo faz um teste de resistência de Sabedoria. Em sucesso, a magia termina naquele alvo.'
    },
    {
        id: 'sp_meld_into_stone', name: 'Mesclar-se às Rochas', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Fusão em Pedra', notes: 'D: 8h • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê entra em um objeto ou superfície de pedra grande o suficiente para caber seu corpo, fundindo-se — você e todo o seu equipamento — com a pedra pela duração. Você deve tocar a pedra. Você usa seu deslocamento para entrar na pedra, de modo que não há custo adicional de movimento. Nada do seu corpo permanece visível ou detectável por sentidos externos.\n\nEnquanto fundido com a pedra, você não pode ver o que acontece fora dela e quaisquer testes de Sabedoria (Percepção) que você fizer para ouvir o que acontece fora têm desvantagem. Você permanece ciente da passagem do tempo e pode conjurar magias em si mesmo enquanto estiver fundido com a pedra. Você pode usar uma ação de movimento para sair da pedra pelo ponto por onde entrou, o que encerra a magia. Você não pode se mover dentro da pedra.\n\nPequenos danos físicos à pedra não lhe causam dano, mas sua destruição parcial ou uma mudança em seu formato (que o expulse ou esmague) causa 6d6 de dano de concussão ao ser expelido. Se a pedra for completamente destruída, você é expelido e sofre 50 de dano de concussão. Em ambos os casos, você cai no chão (caído) em um espaço desocupado.'
    },
    {
        id: 'sp_melfs_minute_meteors', name: 'Meteoros Minúsculos de Melf', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal', hitType: 'save', saveStat: 'DES',
        effect: '2d6 Fogo (×6)', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S, M (nitrato de potássio, enxofre e breu).\n\nVocê cria seis meteoros minúsculos no seu espaço. Eles flutuam ao seu redor e giram pela duração. Quando você conjura a magia — e então como uma ação bônus em cada um dos seus turnos até a magia terminar — você pode gastar um ou dois dos meteoros, enviando-os voando para um ponto ou pontos à sua escolha a até 120 ft. de você. Quando um meteoro atinge seu destino ou entra em contato com uma superfície sólida, ele explode. Cada criatura em uma esfera de 5 ft. de raio centrada no ponto de impacto deve fazer um teste de resistência de Destreza. Uma criatura sofre 2d6 de dano de fogo em falha, ou metade desse dano em sucesso.\n\nA magia termina para você se você não tiver mais meteoros restantes.\n\nEm Níveis Superiores: O número de meteoros criados aumenta em dois para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_phantom_steed', name: 'Montaria Fantasmagórica', level: 3, school: 'Ilusão',
        castingTime: '1m', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Montaria 100 ft.', notes: 'D: 1h • V/S',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nUma criatura Grande, semelhante a um cavalo, quase real aparece no chão em um espaço desocupado que você possa ver dentro do alcance. Você decide a aparência da criatura, mas ela é equipada com uma sela, freio e rédeas. A criatura desaparece quando a magia termina ou se você dispensá-la com uma ação.\n\nPela duração, você ou uma criatura que você escolher pode montar a montaria. A criatura usa as estatísticas de um cavalo de montaria, exceto que tem deslocamento de 100 ft. e pode atravessar superfícies líquidas. A montaria não pode atacar de nenhuma forma.\n\nQuando a magia estiver prestes a terminar, a montaria gradualmente desaparece, dando ao cavaleiro 1 minuto para desmontar. A magia termina se você desmontar ou se a montaria sofrer qualquer dano.'
    },
    {
        id: 'sp_wind_wall', name: 'Muralha de Vento', level: 3, school: 'Evocação',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'FOR',
        effect: '3d8 Concussão', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um leque e uma pena exótica).\n\nUma muralha de vento forte surge do chão em um ponto à sua escolha dentro do alcance. Você pode fazer a muralha ter até 50 ft. de comprimento, 15 ft. de altura e 1 ft. de espessura. A muralha pode ser reta ou curva, como você desejar. Ela permanece pela duração.\n\nQuando a muralha aparece, cada criatura na área deve fazer um teste de resistência de Força. Uma criatura sofre 3d8 de dano de concussão em falha, ou metade desse dano em sucesso.\n\nO vento forte mantém névoa, fumaça e outros gases afastados. Criaturas ou objetos Pequenos ou menores não conseguem atravessar a muralha. Flechas, virotes e outros projéteis comuns lançados contra alvos além da muralha são bloqueados e são incapazes de passar (projéteis gigantes, como pedras de catapulta ou arremessados por gigantes, não são afetados). Criaturas voadoras de tamanho Grande ou menor não conseguem passar pela muralha.'
    },
    {
        id: 'sp_wall_of_sand', name: 'Muralha de Areia', level: 3, school: 'Evocação',
        castingTime: '1A', range: '90 ft.', hitType: 'none', saveStat: '',
        effect: 'Muralha 30×10×10 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (um punhado de areia).\n\nVocê cria uma muralha de areia rodopiante no chão em um ponto que possa ver dentro do alcance. Você pode fazer a muralha ter até 30 ft. de comprimento, 10 ft. de altura e 10 ft. de espessura, e ela dura pela duração.\n\nA muralha bloqueia a linha de visão, mas criaturas podem atravessá-la. Cada pé de movimento que uma criatura faz através da muralha custa 3 ft. extra de movimento.'
    },
    {
        id: 'sp_wall_of_water', name: 'Muralha de Água', level: 3, school: 'Evocação',
        castingTime: '1A', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: 'Muralha 30×10 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'XGE',
        desc: 'Componentes: V, S, M (uma gota de água).\n\nVocê cria uma muralha de água no chão em um ponto que possa ver dentro do alcance. Você pode fazer a muralha ter até 30 ft. de comprimento, 10 ft. de altura e 1 ft. de espessura, ou criar uma muralha circular com até 20 ft. de diâmetro, 20 ft. de altura e 1 ft. de espessura. A muralha dura pela duração.\n\nA muralha bloqueia a linha de visão, mas criaturas podem atravessá-la. Uma criatura que se mover através da muralha deve gastar 2 ft. de movimento para cada 1 ft. que mover.\n\nQualquer ataque com arma à distância que entre na área da muralha tem desvantagem na jogada de ataque, e dano de fogo é reduzido pela metade se o ataque ou efeito passar pela muralha para atingir o alvo. Magias que causem dano de frio que toquem a muralha congelam uma seção da muralha que tenha até 30 ft. de largura e 10 ft. de altura, tornando essa seção um objeto não mágico com CA 5 e 15 PV por seção de 5 ft. Destruir uma seção abre um buraco na muralha.'
    },
    {
        id: 'sp_sleet_storm', name: 'Nevasca', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '150 ft.', hitType: 'save', saveStat: 'DES',
        effect: 'Cilindro 40 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pouco de areia e água).\n\nAté a magia terminar, granizo e neve congelante caem em um cilindro com 40 ft. de raio e 20 ft. de altura, centrado em um ponto dentro do alcance. A área na magia fica densamente obscurecida, e chamas abertas na área são extintas.\n\nO solo em toda a área da magia é coberto por gelo escorregadio, tornando-o terreno difícil. Quando uma criatura entra na área da magia pela primeira vez em um turno ou inicia seu turno lá, ela deve fazer um teste de resistência de Destreza. Em falha, a criatura cai no chão (caída).\n\nSe uma criatura estiver concentrando-se em uma magia na área da magia, a criatura deve fazer um teste bem-sucedido de Constituição contra sua CD de magia ou perderá a concentração.'
    },
    {
        id: 'sp_stinking_cloud', name: 'Névoa Fétida', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON',
        effect: 'Esfera 20 ft.', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um ovo podre ou várias folhas de repolho-fedido).\n\nVocê cria uma esfera de gás amarelo e nauseabundo com 20 ft. de raio centrada em um ponto dentro do alcance. A nuvem se espalha contornando cantos, e sua área fica densamente obscurecida. A nuvem permanece no ar pela duração.\n\nQualquer criatura que esteja completamente dentro da nuvem no início do seu turno deve fazer um teste de resistência de Constituição contra veneno. Em falha, a criatura gasta sua ação no turno atual cambaleando e passando mal. Criaturas que não precisam respirar ou que são imunes a veneno passam automaticamente neste teste de resistência.\n\nUm vento moderado (pelo menos 10 milhas por hora) dispersa a nuvem após 4 rodadas. Um vento forte dispersa a nuvem em 1 rodada.'
    },
    {
        id: 'sp_hypnotic_pattern', name: 'Padrão Hipnótico', level: 3, school: 'Ilusão',
        castingTime: '1A', range: '120 ft.', hitType: 'save', saveStat: 'SAB',
        effect: 'Incapacitado', notes: 'D: 1m • S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: S, M (um bastão de incenso aceso ou um frasco de cristal cheio de tinta fosforescente).\n\nVocê cria uma espiral contorcida de cores que se entrelaça através do ar em um cubo de 30 ft. dentro do alcance. O padrão aparece por um instante e desaparece. Cada criatura na área que vir o padrão deve fazer um teste de resistência de Sabedoria. Em falha, a criatura fica enfeitiçada por você pela duração. Enquanto enfeitiçada por esta magia, a criatura fica incapacitada e tem deslocamento de 0.\n\nA magia termina para uma criatura afetada se ela sofrer qualquer dano ou se alguém usar uma ação para sacudi-la e tirá-la do transe.'
    },
    {
        id: 'sp_mass_healing_word', name: 'Palavra Curativa em Massa', level: 3, school: 'Evocação',
        castingTime: '1BA', range: '60 ft.', hitType: 'none', saveStat: '',
        effect: '1d4 Cura (×6)', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V.\n\nEnquanto você profere palavras de restauração, até seis criaturas à sua escolha que você possa ver dentro do alcance recuperam cada uma pontos de vida iguais a 1d4 + seu modificador de atributo de conjuração. Esta magia não tem efeito sobre mortos-vivos ou constructos.\n\nEm Níveis Superiores: A cura aumenta em 1d4 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_thunder_step', name: 'Passo Trovejante', level: 3, school: 'Conjuração',
        castingTime: '1A', range: '90 ft.', hitType: 'save', saveStat: 'CON',
        effect: '3d10 Trovão + TP', notes: 'Instantânea • V',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V.\n\nVocê se teleporta até 90 ft. para um espaço desocupado que possa ver. Imediatamente após o seu desaparecimento, um estrondo trovejante ecoa, e cada criatura a até 10 ft. do espaço que você deixou deve fazer um teste de resistência de Constituição, sofrendo 3d10 de dano de trovão em falha, ou metade desse dano em sucesso. O trovão pode ser ouvido a até 300 ft. de distância.\n\nVocê pode levar consigo objetos que esteja carregando, desde que o peso não exceda o que você pode carregar normalmente. Você também pode teleportar uma criatura voluntária do seu tamanho ou menor que esteja a até 5 ft. de você. Essa criatura deve aparecer em um espaço desocupado a até 5 ft. do seu espaço de destino, e não pode estar usando ou carregando nenhum equipamento.'
    },
    {
        id: 'sp_blink', name: 'Piscar', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Pessoal', hitType: 'none', saveStat: '',
        effect: 'Plano Etéreo', notes: 'D: 1m • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nRole 1d20 no fim de cada um dos seus turnos pela duração. Se rolar 11 ou mais, você desaparece do seu plano de existência atual e aparece no Plano Etéreo (a magia falha e a magia termina se você já estiver nesse plano). No início do seu próximo turno, e quando a magia terminar se você estiver no Plano Etéreo, você retorna a um espaço desocupado à sua escolha que possa ver (ou o mais próximo, se o seu espaço estiver ocupado). Você pode descartar esta magia com uma ação.\n\nEnquanto estiver no Plano Etéreo, você pode ver e ouvir o plano de onde veio, o que parece cinza e em tons de preto e branco, e não pode ver nada a mais de 60 ft. de distância. Você só pode afetar e ser afetado por outras criaturas no Plano Etéreo. Criaturas que não estejam lá não podem perceber você nem interagir com você, a menos que uma habilidade especial ou magia dê a elas a capacidade de fazê-lo.'
    },
    {
        id: 'sp_protection_from_energy', name: 'Proteção contra Energia', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Resist. Elemental', notes: 'D: 1h • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nPela duração, a criatura voluntária que você tocar tem resistência contra um tipo de dano à sua escolha: ácido, frio, fogo, elétrico ou trovão.'
    },
    {
        id: 'sp_lightning_bolt', name: 'Relâmpago', level: 3, school: 'Evocação',
        castingTime: '1A', range: 'Pessoal (100 ft.)', hitType: 'save', saveStat: 'DES',
        effect: '8d6 Elétrico', notes: 'Instantânea • V/S/M',
        concentration: false, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (um pedaço de pelo e uma haste de âmbar, cristal ou vidro).\n\nUm raio forma uma linha com 100 ft. de comprimento e 5 ft. de largura que se estende a partir de você em uma direção à sua escolha. Cada criatura na linha deve fazer um teste de resistência de Destreza. Uma criatura sofre 8d6 de dano elétrico em falha, ou metade desse dano em sucesso.\n\nO raio incendeia objetos inflamáveis na área que não estejam sendo vestidos ou carregados.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o dano aumenta em 1d6 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_remove_curse', name: 'Remover Maldição', level: 3, school: 'Abjuração',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Remove Maldição', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nAo seu toque, todas as maldições que afetam uma criatura ou objeto terminam. Se o objeto for um item mágico amaldiçoado, sua maldição permanece, mas a magia quebra a sintonia do dono com o objeto para que ele possa ser removido ou descartado.'
    },
    {
        id: 'sp_water_breathing', name: 'Respirar na Água', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Até 10 Criaturas', notes: 'D: 24h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (um pequeno junco ou pedaço de cana).\n\nEsta magia concede a até dez criaturas voluntárias que você possa ver dentro do alcance a habilidade de respirar debaixo d\'água até a magia terminar. As criaturas afetadas também mantêm sua forma normal de respiração.'
    },
    {
        id: 'sp_revivify', name: 'Revivificar', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Reviver (1 PV)', notes: 'Instantânea • V/S/M*',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (diamantes no valor mínimo de 300 po, consumidos pela magia).\n\nVocê toca uma criatura que tenha morrido no último minuto. Essa criatura retorna à vida com 1 ponto de vida. Esta magia não pode devolver à vida uma criatura que tenha morrido de velhice, nem pode restaurar quaisquer partes do corpo perdidas.'
    },
    {
        id: 'sp_bestow_curse', name: 'Rogar Maldição', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Toque', hitType: 'save', saveStat: 'SAB',
        effect: 'Maldição', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nVocê toca uma criatura, e ela deve ser bem-sucedida em um teste de resistência de Sabedoria ou ficará amaldiçoada pela duração da magia. Quando você conjura esta magia, escolha a natureza da maldição a partir das opções a seguir:\n• Escolha um atributo. Enquanto estiver amaldiçoada, o alvo tem desvantagem em testes de habilidade e testes de resistência feitos com esse atributo.\n• Enquanto estiver amaldiçoada, o alvo tem desvantagem em jogadas de ataque contra você.\n• Enquanto estiver amaldiçoada, o alvo deve fazer um teste de resistência de Sabedoria no início de cada um dos seus turnos; em caso de falha, o alvo não faz nada no turno dele.\n• Enquanto estiver amaldiçoada, seus ataques e magias causam 1d8 de dano necrótico extra ao alvo.\n\nUma magia Remover Maldição conjurada no alvo encerra esta magia.\n\nEm Níveis Superiores: Se conjurar esta magia usando um espaço de magia de 4º círculo ou superior, a duração é de concentração de até 10 minutos. Usando um espaço de 5º círculo ou superior, a duração é de 8 horas. Usando um espaço de 7º círculo ou superior, a duração é de 24 horas. Usando um espaço de 9º círculo, a magia dura até ser dissipada. A duração não exige concentração quando você usa um espaço de 5º círculo ou superior.'
    },
    {
        id: 'sp_beacon_of_hope', name: 'Sinal de Esperança', level: 3, school: 'Abjuração',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: 'Cura Máx. / Vant.', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S.\n\nEsta magia concede esperança e vitalidade. Escolha qualquer número de criaturas dentro do alcance. Pela duração, cada alvo tem vantagem em testes de resistência de Sabedoria e testes de resistência contra a morte, e recupera o número máximo possível de pontos de vida de qualquer cura.'
    },
    {
        id: 'sp_tiny_servant', name: 'Servo Minúsculo', level: 3, school: 'Transmutação',
        castingTime: '1m', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Constructo Miúdo', notes: 'D: 8h • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê toca um objeto Miúdo não mágico que não esteja sendo vestido ou carregado. Ele ganha pernas e braços, tornando-se um constructo sob seu controle pela duração (a magia falha se o alvo não for um objeto Miúdo).\n\nO servo age em cada um dos seus turnos na sua iniciativa. Ele obedece aos seus comandos verbais (nenhuma ação é exigida). Se você não emitir nenhum comando, o servo não se move e não faz nada.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, você pode animar dois objetos adicionais para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_tongues', name: 'Idiomas', level: 3, school: 'Adivinhação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Todos Idiomas', notes: 'D: 1h • V/M',
        concentration: false, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, M (um pequeno modelo de zigurate de barro).\n\nEsta magia concede à criatura que você tocar a habilidade de compreender qualquer idioma falado que ela ouça. Além disso, quando o alvo fala, qualquer criatura que conheça pelo menos um idioma e possa ouvir o alvo compreende o que ele diz.'
    },
    {
        id: 'sp_vampiric_touch', name: 'Toque Vampírico', level: 3, school: 'Necromancia',
        castingTime: '1A', range: 'Pessoal', hitType: 'attack', saveStat: '',
        effect: '3d6 Necr. + Cura', notes: 'D: 1m • V/S',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S.\n\nA criação da sua mão sombria e sugadora de energia drena a força vital de outros para curar você. Faça um ataque mágico corpo a corpo contra uma criatura ao seu alcance. Em um acerto, o alvo sofre 3d6 de dano necrótico, e você recupera pontos de vida iguais à metade da quantidade de dano necrótico causado. Até a magia terminar, você pode fazer o ataque novamente em cada um dos seus turnos como sua ação.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, o dano aumenta em 1d6 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_life_transference', name: 'Transferência de Vida', level: 3, school: 'Necromancia',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '4d8 Necr. → 2× Cura', notes: 'Instantânea • V/S',
        concentration: false, ritual: false, upcast: true, source: 'XGE',
        desc: 'Componentes: V, S.\n\nVocê sacrifica alguns dos seus próprios pontos de vida para curar os ferimentos de outra criatura. Você sofre 4d8 de dano necrótico, que não pode ser reduzido de nenhuma forma, e então uma criatura à sua escolha que você possa ver dentro do alcance recupera uma quantidade de pontos de vida igual ao dobro do dano necrótico que você sofreu.\n\nEm Níveis Superiores: O dano aumenta em 1d8 para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_haste', name: 'Velocidade', level: 3, school: 'Transmutação',
        castingTime: '1A', range: '30 ft.', hitType: 'none', saveStat: '',
        effect: '+2 CA / Ação Extra', notes: 'D: 1m • V/S/M',
        concentration: true, ritual: false, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma raspagem de raiz de alcaçuz).\n\nEscolha uma criatura voluntária que você possa ver dentro do alcance. Até a magia terminar, o deslocamento do alvo é dobrado, ele ganha +2 de bônus na CA, tem vantagem em testes de resistência de Destreza e ganha uma ação adicional em cada um dos seus turnos. Essa ação pode ser usada apenas para realizar a ação de Ataque (um ataque com arma apenas), Disparada (Dash), Desengajar (Disengage), Esconder (Hide) ou Usar um Objeto.\n\nQuando a magia termina, o alvo não pode se mover nem realizar ações até o fim do seu próximo turno, pois uma onda de letargia o atinge.'
    },
    {
        id: 'sp_fly', name: 'Voo', level: 3, school: 'Transmutação',
        castingTime: '1A', range: 'Toque', hitType: 'none', saveStat: '',
        effect: 'Voo 60 ft.', notes: 'D: 10m • V/S/M',
        concentration: true, ritual: false, upcast: true, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pena de asa de qualquer pássaro).\n\nVocê toca uma criatura voluntária. O alvo ganha um deslocamento de voo de 60 ft. pela duração. Quando a magia termina, o alvo cai se ainda estiver no ar, a menos que possa impedir a queda.\n\nEm Níveis Superiores: Quando você conjura esta magia usando um espaço de magia de 4º círculo ou superior, você pode mirar uma criatura adicional para cada nível de espaço acima do 3º.'
    },
    {
        id: 'sp_leomunds_tiny_hut', name: 'Cabana de Leomund', level: 3, school: 'Evocação',
        castingTime: '1m', range: 'Pessoal (10 ft.)', hitType: 'none', saveStat: '',
        effect: 'Abrigo Seguro', notes: 'D: 8h • V/S/M',
        concentration: false, ritual: true, upcast: false, source: 'PHB',
        desc: 'Componentes: V, S, M (uma pequena pérola de cristal).\n\nUm domo de força imóvel com 10 ft. de raio surge ao seu redor e acima de você, e permanece pela duração. A magia termina se você deixar sua área.\n\nAté nove criaturas de tamanho Médio ou menor podem caber no domo com você. A magia falha se seu espaço contiver uma criatura maior ou mais de nove criaturas. Criaturas e objetos dentro do domo quando você o conjura podem sair e entrar livremente. Todas as outras criaturas e objetos estão impedidos de atravessar a cúpula.\n\nMagias e outros efeitos mágicos não podem atravessar o domo, nem ser conjurados através dele. A atmosfera dentro do espaço é confortável e seca, independente do clima lá fora. Até que a magia termine, você pode comandar que o interior se ilumine com penumbra ou escuridão. O domo é opaco do lado de fora, de qualquer cor que você escolher, mas é transparente por dentro.'
    }
];