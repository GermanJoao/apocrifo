// Roteiro da demo: documentos, falas e eventos.
//
// Cada interação é uma função async que recebe "ctx" (ver RoomScene.makeContext):
//   ctx.say(quem, texto)         fala ou pensamento ('pensa', 'arthur', 'clara:stare', 'narr'...)
//   ctx.talk([[quem, texto], …]) várias falas em sequência
//   ctx.choose(quem, texto, [opções]) → índice escolhido
//   ctx.read(idDoDocumento)      abre o leitor de documentos
//   ctx.state                    flags, itens e contagens (ver systems/state.js)
//   ctx.sfx, ctx.wait, ctx.toast, ctx.flicker, ctx.goto, ctx.ending…
//   ctx.npc(id), ctx.spawnNpc, ctx.walkNpc, ctx.removeNpc, ctx.walkPlayer
//
// Texto entre *asteriscos* aparece destacado em vermelho.
// Decisões narrativas ainda em aberto foram mantidas como mistério de propósito.

const D = 'assets/documents/';

// ---------------------------------------------------------------------------
// DOCUMENTOS
// ---------------------------------------------------------------------------
export const DOCS = {
  clara_drawing: {
    title: 'Desenho colado na parede',
    style: 'photo',
    pages: [{ img: `${D}clara_drawing.png`, html: '<p class="note">giz de cera, papel de caderno. As bordas foram recortadas com tesoura de picotar.</p>' }],
  },
  photo_family: {
    title: 'Fotografia no corredor',
    style: 'photo',
    pages: [{
      img: `${D}photo_family.png`,
      html: '<p>A família no sofá da sala. Na ponta colaram mais uma pessoa: um corpo recortado de revista, de casaco roxo.</p><p>O rosto é o meu. Recortaram da minha carteirinha da escola.</p>',
    }],
  },
  photo_vigil: {
    title: 'Fotografia antiga',
    style: 'photo',
    pages: [{
      img: `${D}photo_vigil.png`,
      html: '<p>Duas pessoas de branco num campo, à noite. Um círculo de velas. No centro, um berço vazio.</p><p class="note">no verso, a lápis: “vigília — primeira noite. (não veio)”</p>',
    }],
  },
  shrine_photo: {
    title: 'Mural da Clara',
    style: 'photo',
    pages: [{
      img: `${D}shrine_photo.png`,
      html: '<p>Tem foto minha pra todo lado, todas tiradas de longe.</p><p>Uma linha vermelha liga uma foto na outra.</p>',
    }],
  },
  clara_diary: {
    title: 'Diário da Clara',
    style: 'diary',
    pages: [
      { html: '<p>14 de junho</p><p>Vi ele de novo no ponto. Casaco roxo, fone sem música (eu sei porque cheguei perto). Ele não olha pra ninguém. Eu gosto disso. Ninguém olha pra mim também.</p>' },
      { html: '<p>2 de agosto</p><p>Contei pro papai. Achei que ele ia brigar.</p><p>Ele ficou muito quieto. Depois foi buscar o caderno dele e me perguntou a data de aniversário do Arthur.</p><p>Eu sabia, claro.</p>' },
      { html: '<p>3 de agosto</p><p>Papai e mamãe conversaram a noite toda. Mamãe chorou. Acho que de felicidade. Me abraçou e disse: “você encontrou. você encontrou, filha.”</p><p>Eu não sei o que eu encontrei. Eu só gosto dele.</p>' },
      { html: '<p>(sem data)</p><p>Ele chegou!!! Tá dormindo no quarto de hóspedes. Papai diz que ele é especial por outro motivo, mas eu não ligo pro motivo do papai. Ele é especial pra mim.</p><p>Mamãe disse pra eu não me apegar muito.</p><p>Por quê?</p>' },
    ],
  },
  calendar: {
    title: 'Calendário da cozinha',
    style: 'photo',
    pages: [{ img: `${D}calendar.png`, html: '<p>Os dias estão riscados um a um. O dia 30 está circulado em vermelho, com um desenho dentro.</p>' }],
  },
  book_edda: {
    title: 'Edda Poética — Völuspá',
    style: 'book',
    pages: [{
      img: `${D}livros/edda_doepler.jpg`,
      html: '<p class="small center">Emil Doepler, “Depois do Ragnarök” (c. 1905)</p>'
        + '<p class="small">(marcador de fita na profecia da vidente)</p>'
        + '<p>Irmãos lutarão entre si e serão a morte um do outro… o sol escurece, a terra afunda no mar, as estrelas brilhantes caem do céu.</p>'
        + '<p class="note">escreveram com tanto cuidado</p>',
    }],
  },
  book_kojiki: {
    title: 'Kojiki — Registro de Coisas Antigas',
    style: 'book',
    pages: [{
      img: `${D}livros/kojiki_kobayashi.jpg`,
      html: '<p class="small center">Kobayashi Eitaku, “Izanami e Izanagi” (década de 1880)</p>'
        + '<p>E ao dar à luz o deus do fogo, Kagutsuchi, Izanami teve as entranhas queimadas, adoeceu e partiu para a Terra de Yomi.</p>'
        + '<p class="note">todo deus que nasce queima alguém.<br>(já sabemos.)</p>',
    }],
  },
  book_shanhaijing: {
    title: 'Clássico das Montanhas e dos Mares',
    style: 'book',
    pages: [{
      img: `${D}livros/shanhaijing_nuwa.jpg`,
      html: '<p class="small center">Nüwa, ilustração do Clássico das Montanhas e dos Mares</p>'
        + '<p>Um bestiário antigo. Montanha por montanha, rio por rio, os viajantes anotaram cada criatura: quantas cabeças, quantos olhos, que som fazem, se trazem enchente ou seca.</p>'
        + '<p class="note">procurei muito mas não achei nada<br>óbvio. ainda não existe.</p>',
    }],
  },
  book_rigveda: {
    title: 'Rigveda — Hino da Criação',
    style: 'book',
    pages: [{
      img: `${D}livros/rigveda_ms2097.jpg`,
      html: '<p class="small center">Manuscrito do Rigveda (séc. XIX)</p>'
        + '<p>Então não havia o ser nem o não-ser… Quem sabe de verdade? Quem poderia dizer de onde veio, de onde surgiu esta criação?</p>'
        + '<p>Talvez nem aquele que a vigia do mais alto céu saiba.</p>'
        + '<p class="note">nós vamos saber.<br>nós vamos estar lá.</p>',
    }],
  },
  notebook: {
    title: 'Caderno da Vigília',
    style: 'notebook',
    pages: [
      { img: `${D}notebook_cover.png`, html: '<p class="center">para quem esperar depois de nós</p>' },
      {
        img: `${D}notebook_rings.png`,
        html: '<p>Cada povo tem os seus deuses, e cada um já tem o seu fim escrito.</p><p>Estão todos rachando. Dá pra ver, se você lê com atenção. E nas rachaduras não tem deus nenhum.</p>',
      },
      {
        html: '<p><strong>Adão</strong> não tem lar, não tem nada. Ele precisa de uma casa aqui embaixo.</p><p class="small">1ª vigília: não veio.<br>2ª vigília: não veio.<br>Está faltando alguma coisa.</p>',
      },
      {
        html: '<p>A C. achou o menino. Ela acha que está apaixonada. Melhor assim, ajuda.</p><p>Ele não pode ficar com medo. O medo azeda.</p><p>Quarto limpo e arrumado. Tirar o espelho.</p>',
      },
      {
        img: `${D}notebook_house.png`,
        html: '<p>A sala de baixo está quase pronta.</p><p>Quando o relógio parar, é a noite.</p>',
      },
      {
        html: '<div class="degrade"><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span><span>Adão vai nos agradecer.</span></div>'
          + '<p class="other-hand">não machuquem ele<br>— C.</p>',
      },
    ],
  },
};

export const DOC_TITLES = Object.fromEntries(Object.entries(DOCS).map(([k, v]) => [k, v.title]));

// ---------------------------------------------------------------------------
// FUNÇÕES AUXILIARES
// ---------------------------------------------------------------------------

/** Escolhe a fala conforme quantas vezes o jogador já interagiu. */
function byTimes(ctx, id, variants) {
  const n = ctx.state.touch(id);
  return variants[Math.min(n, variants.length) - 1];
}

async function lines(ctx, list) {
  for (const [who, text] of list) await ctx.say(who, text);
}

// ---------------------------------------------------------------------------
// EVENTOS
// ---------------------------------------------------------------------------
export const EVENTS = {
  async intro(ctx) {
    if (ctx.state.flag('fase1')) return EVENTS.introBasement(ctx);
    ctx.state.set('intro_done');
    await ctx.wait(600);
    await ctx.say('narr', 'Cheiro de amaciante.');
    await ctx.say('pensa:worried', 'Meus pulsos tão em carne viva. Ninguém fica assim caindo.');
    const why = {
      mae: 'Ela falou que eu caí da escada, tão calma que eu quase acreditei.',
      clara: 'A Clara jura que ficou do meu lado a noite toda. Que foi tudo um pesadelo.',
      pai: 'Meu braço ainda tá doendo.',
    }[ctx.state.flags.pego_por];
    if (why) await ctx.say('pensa', why);
    await ctx.say('pensa:worried', 'A porta tá trancada. Por fora.');
    ctx.hint(true);
  },

  /** A Clara destranca a porta do quarto de hóspedes. */
  async claraVisit(ctx) {
    if (ctx.state.flag('door_unlocked')) return;
    ctx.state.set('door_unlocked');
    await ctx.wait(300);
    ctx.sfx('unlock');
    await ctx.wait(450);
    ctx.sfx('unlock');
    await ctx.wait(450);
    ctx.sfx('door_open');
    await ctx.wait(300);
    ctx.spawnNpc('clara', 'clara', 1440, 532, -1);
    ctx.facePlayerTo(1440);
    await ctx.walkNpc('clara', Math.min(1330, ctx.playerX() + 170), 560);
    await lines(ctx, [
      ['clara', 'Oi! Bom dia. Ou boa noite, sei lá, aqui dentro eu perco a noção.'],
      ...({
        mae: [['clara', 'A mamãe disse que você caiu da escada. Tá doendo?']],
        clara: [['clara', 'Você me deu um susto ontem. Mas tudo bem, eu já te perdoei.']],
        pai: [['clara', 'O papai disse que você teve um probleminha ontem. Ele ficou bravo, mas depois ele esquece. Ele esquece tudo.']],
      }[ctx.state.flags.pego_por] || []),
      ['arthur:worried', 'Clara, por favor. Me deixa ir embora.'],
      ['clara', 'Você sempre começa com isso. Tudo bem, eu não fico chateada.'],
      ['clara', 'A mamãe disse que hoje você já pode andar pela casa. Só pela casa.'],
      ['clara', 'As portas de fora ficam trancadas. Mas não é por mal. É pra nada lá de fora pegar você antes da hora.'],
      ['arthur:worried', 'Antes da hora de quê?'],
      ['clara:stare', '…'],
      ['clara', 'Do jantar, bobo. A mamãe tá fazendo cozido. O papai tá na sala, lendo. Ele sempre tá lendo.'],
      ['clara', 'Eu vou estar no meu quarto. Se você quiser… sei lá. Conversar.'],
    ]);
    await ctx.walkNpc('clara', 1440, 532);
    ctx.removeNpc('clara');
    ctx.sfx('door_open');
    ctx.toast('A porta do quarto está destrancada.');
    ctx.hint(false);
    ctx.save();
  },

  /** Depois de pegar a chave, a Mãe chama o Pai para a cozinha. */
  async paiCalled(ctx) {
    await lines(ctx, [
      ['mae', 'Achou alguma coisa, querido?'],
      ['arthur:worried', '…Não. Só tava olhando.'],
      ['mae', 'Pode olhar à vontade. Esta casa é sua.'],
      ['mae:open', 'Amor? …Você pode vir me ajudar com a mesa?'],
      ['voz', 'Já vou.'],
    ]);
    ctx.sfx('door_open');
    ctx.spawnNpc('pai', 'pai', 110, 540, 1);
    await ctx.walkNpc('pai', 300, 640, 130);
    ctx.state.set('pai_moved');
    await ctx.say('pai', 'Arthur.');
    await ctx.say('pensa', 'Ele saiu de lá. Ninguém de olho na estante.');
    ctx.save();
  },

  /** Final da demo, depois de ler o caderno. */
  async finale(ctx) {
    ctx.state.set('ending');
    await ctx.say('pensa:worried', 'O que tá acontecendo aqui?');
    ctx.sfx('sting');
    await ctx.flicker(4);
    ctx.spawnNpc('clara', 'clara', ctx.playerX() - 220, 560, 1);
    ctx.sfx('heartbeat');
    await ctx.wait(900);
    ctx.facePlayerTo(ctx.playerX() - 220);
    await lines(ctx, [
      ['clara:stare', 'Você achou o caderno do papai.'],
      ['arthur:worried', 'Clara… você sabe o que eles vão fazer comigo?'],
      ['clara:stare', 'Eu não entendo tudo. Eles dizem que alguém vai nascer. Que vai consertar o céu.'],
      ['clara', 'Eu só pedi uma coisa pra eles. Que não machucassem você.'],
      ['clara', '…'],
      ['clara', 'Eles prometeram.'],
    ]);
    ctx.sfx('heartbeat');
    await ctx.say('voz', 'O jantar tá pronto.');
    await ctx.ending([
      'O jantar foi servido às nove.',
      'Havia cinco pratos.',
      'Ninguém se sentou no quinto lugar.',
      'Mas, antes de comer, todos agradeceram a ele.',
    ]);
  },
};

// ---------------------------------------------------------------------------
// INTERAÇÕES
// ---------------------------------------------------------------------------
export const INTERACTIONS = {
  // ----------------------------------------------------- quarto de hóspedes
  async gr_window(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'gr_window', [
      'Tábuas pregadas. Ainda parece estar chovendo.',
      'Já tentei arrancar uma. Os pregos são muito novos.',
    ]));
  },
  async gr_nightstand(ctx) {
    await ctx.say('pensa', 'Um copo d’água e dois comprimidos.');
  },
  async gr_mirror(ctx) {
    ctx.state.touch('gr_mirror');
    await ctx.say('pensa', 'Tinha um espelho aqui. Ainda dá pra ver a marca e o furo do prego.');
    await ctx.say('pensa:worried', 'Por que alguém tira o espelho de um quarto?');
  },
  async gr_bed(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'gr_bed', [
      'Trocaram o lençol de novo. Eu não vi ninguém entrar.',
      'Não quero deitar. Toda vez que eu deito eu apago.',
    ]));
  },
  async gr_drawings(ctx) {
    ctx.state.touch('gr_drawings');
    await ctx.read('clara_drawing');
    await ctx.say('pensa', 'A Clara desenha a gente de mãos dadas. “Nós + ele.”');
    await ctx.say('pensa:worried', 'Eu achava que o “ele” era eu. Mas o que é essa coisa vermelha em cima da gente?');
  },
  async gr_wardrobe(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'gr_wardrobe', [
      'Roupas do meu tamanho. Todas novas.',
      'Lavaram meu casaco. Como ousam.',
    ]));
  },
  async gr_chair(ctx) {
    ctx.state.touch('gr_chair');
    await ctx.say('pensa', 'Roupas dobradas em cima da cadeira, com um bilhete.');
    await ctx.say('narr', '“Para o jantar. Use a Branca de algodão. Com carinho, M.”');
  },
  async gr_door(ctx) {
    if (ctx.state.flag('door_unlocked')) return ctx.useDoor();
    ctx.state.touch('gr_door');
    ctx.sfx('door_locked');
    if (ctx.state.countSeen('gr_') >= 4) return EVENTS.claraVisit(ctx);
    await ctx.say('pensa', 'Trancada por fora. De vez em quando alguém passa no corredor e para na frente da porta.');
  },

  // ------------------------------------------------------------- corredor
  async hw_photo_family(ctx) {
    ctx.state.touch('hw_photo_family');
    await ctx.read('photo_family');
    await ctx.say('pensa:worried', '“Nossa família. Finalmente.”');
  },
  async hw_photo_old(ctx) {
    ctx.state.touch('hw_photo_old');
    await ctx.read('photo_vigil');
    await ctx.say('pensa', 'São os pais da Clara, mais novos. “Primeira noite. Não veio.”');
    await ctx.say('pensa:worried', 'Não veio… quem?');
  },
  async hw_sampler(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'hw_sampler', [
      'Um bordado: “Que Ele encontre a casa pronta.” Com E maiúsculo.',
      'Os pontos são perfeitos, menos os do final, parece que a mão começou a tremer.',
    ]));
  },
  async hw_clock(ctx) {
    ctx.state.touch('hw_clock');
    await ctx.say('pensa', 'Está parado. Tem um terceiro ponteiro, vermelho, que não aponta pra número nenhum.');
    await ctx.say('pensa:worried', 'Eu ainda escuto o tique-taque, acho que tô perdendo a cabeça.');
  },
  async hw_door_bath(ctx) {
    ctx.sfx('door_locked');
    await ctx.say('pensa', byTimes(ctx, 'hw_door_bath', [
      'Trancada. Tem uma torneira pingando lá dentro.',
      'Nunca vi ninguém entrar aí.',
    ]));
  },
  async hw_phone(ctx) {
    ctx.state.touch('hw_phone');
    await ctx.say('pensa', 'Sem linha. Cortaram o fio…');
    await ctx.say('pensa:worried', '…e deram um lacinho vermelho na ponta. Que idiota.');
  },

  // ------------------------------------------------------ quarto da Clara
  async cr_bed(ctx) {
    ctx.state.touch('cr_bed');
    await ctx.say('pensa', 'Bichos de pelúcia. Um coelho tem um remendo roxo na barriga.');
    await ctx.say('pensa:worried', 'É do meu capuz. Essa maluca cortou um pedaço do meu capuz lindo.');
    if (ctx.npc('clara')) await ctx.say('clara', 'Ele se chama Arthurzinho. Ele dorme comigo.');
  },
  async cr_window(ctx) {
    ctx.state.touch('cr_window');
    await ctx.say('pensa', 'Cortinas de renda. O vidro foi pintado de preto por fora.');
  },
  async cr_shrine(ctx) {
    const first = ctx.state.touch('cr_shrine') === 1;
    await ctx.read('shrine_photo');
    if (first) {
      await ctx.say('pensa:worried', 'Ela me seguiu. Papo de meses.');
      if (ctx.npc('clara')) await ctx.say('clara', 'Essa do ponto é a minha preferida. Você parecia tão cansado. Deu vontade de cuidar de você.');
      await ctx.say('pensa', 'Embaixo tem umas velas e uma mecha de cabelo presa com fita. Escrito “A.”');
      await ctx.say('pensa:worried', 'Quando foi que ela cortou meu cabelo?');
    }
  },
  async cr_dollhouse(ctx) {
    ctx.state.touch('cr_dollhouse');
    await ctx.say('pensa', 'Uma casa de bonecas. No quarto de hóspedes tem uma versão muito mal feita de mim.');
    await ctx.say('pensa', 'Na parte de baixo pintaram mais um cômodo, todo de vermelho.');
    await ctx.say('pensa:worried', 'Fica embaixo do porão.');
  },
  async cr_poster(ctx) {
    ctx.state.touch('cr_poster');
    await ctx.say('pensa', '“Mariposa”. Nunca ouvi falar. Essas bandas do underground.');
  },
  async cr_desk(ctx) {
    const n = ctx.state.touch('cr_desk');
    if (n === 1 && ctx.npc('clara')) {
      await ctx.say('clara', 'Pode ler. Eu não tenho segredos com você.');
    }
    await ctx.read('clara_diary');
    if (n === 1) await ctx.say('pensa:worried', '“Especial por outro motivo.” Que motivo?');
  },
  async talk_clara(ctx) {
    const n = ctx.state.touch('talk_clara');
    const talks = [
      [['clara', 'Você veio! Pode sentar, se quiser. Não repara na bagunça.'], ['arthur:worried', 'Clara, por que eu?'], ['clara', 'Porque você nunca olhava pra ninguém. Eu queria que quando olhasse… fosse pra mim.']],
      [['clara', 'Sabia que você morde a manga do casaco quando fica nervoso? Eu acho fofo.']],
      [['clara', 'O papai diz que você é especial por outro motivo. Mas eu não ligo pro motivo dele.'], ['arthur:worried', 'Que motivo?'], ['clara:stare', 'Ele não me conta tudo. Diz que eu ia ficar triste.']],
      [['clara:stare', 'Às vezes eu escuto cantarem lá embaixo, de madrugada. A mamãe diz que é o encanamento.']],
      [['clara', 'Você tá olhando pra porta de novo.']],
    ];
    await lines(ctx, talks[Math.min(n, talks.length) - 1]);
  },

  // ------------------------------------------------------------------ sala
  async lr_tv(ctx) {
    ctx.sfx('static');
    await ctx.say('pensa', byTimes(ctx, 'lr_tv', [
      'Só chuvisco. Por um segundo achei ver alguém no reflexo.',
      'Chuvisco. Só chuvisco.',
    ]));
  },
  async lr_sofa(ctx) {
    ctx.state.touch('lr_sofa');
    await ctx.say('pensa', 'O meio do sofá tá afundado, como se alguém pesado sentasse sempre ali.');
  },
  async lr_table(ctx) {
    ctx.state.touch('lr_table');
    await ctx.say('pensa', 'Chá frio e um livro de nomes para bebês.');
  },
  async lr_portrait(ctx) {
    ctx.state.touch('lr_portrait');
    await ctx.say('pensa', 'Um quadro da família. No meio tem uma cadeira vazia iluminada.');
  },
  async lr_window(ctx) {
    ctx.state.touch('lr_window');
    await ctx.say('pensa', 'Atrás da cortina, a janela foi fechada com tijolos.');
  },
  async lr_front_door(ctx) {
    ctx.sfx('door_locked');
    await ctx.say('pensa', byTimes(ctx, 'lr_front_door', [
      'Três fechaduras e uma corrente.',
      'No primeiro dia eu bati nessa porta até minha mão sangrar.',
      'Ninguém nunca vem.',
    ]));
  },
  async lr_bookshelf(ctx) {
    if (ctx.state.touch('lr_bookshelf') === 1) {
      await ctx.say('pensa', 'A estante do pai. Mitologia nórdica, japonesa, chinesa, indiana. Todas com anotações e rabiscos.');
    }
    let done = false;
    while (!done) {
      const opts = ['Edda Poética', 'Kojiki', 'Clássico das Montanhas e dos Mares', 'Rigveda', 'A gaveta trancada', 'Sair'];
      const i = await ctx.choose('pensa', 'O que eu olho?', opts);
      if (i === 0) await ctx.read('book_edda');
      else if (i === 1) await ctx.read('book_kojiki');
      else if (i === 2) await ctx.read('book_shanhaijing');
      else if (i === 3) await ctx.read('book_rigveda');
      else if (i === 4) { await INTERACTIONS.lr_drawer(ctx); done = true; }
      else done = true;
      if (i <= 3) {
        ctx.state.touch(`book_${i}`);
        if ([0, 1, 2, 3].every((k) => ctx.state.times(`book_${k}`) > 0) && !ctx.state.flag('books_all')) {
          ctx.state.set('books_all');
          await ctx.say('pensa:worried', 'Ele sublinhou o fim do mundo de cada um. Parece até que tá estudando.');
        }
      }
    }
  },
  async lr_drawer(ctx) {
    if (!ctx.state.has('key')) {
      ctx.sfx('door_locked');
      await ctx.say('pensa', 'Uma gaveta embaixo da estante. Trancada com um cadeado pequeno.');
      if (ctx.npc('pai')) await ctx.say('pai:stare', 'A gaveta não, Arthur.');
      return;
    }
    if (ctx.npc('pai')) {
      await ctx.say('pai:stare', 'Já disse. A gaveta não.');
      return;
    }
    ctx.sfx('unlock');
    await ctx.wait(500);
    await ctx.say('pensa', 'A chavinha serviu. Um caderno costurado à mão enrolado num pano branco.');
    ctx.state.set('notebook_found');
    await ctx.read('notebook');
    await EVENTS.finale(ctx);
  },
  async talk_pai(ctx) {
    const n = ctx.state.touch('talk_pai');
    const talks = [
      [
        ...(ctx.state.flags.pego_por === 'pai'
          ? [['pai:stare', 'Sobre ontem à noite. Não aconteceu nada. Certo?']]
          : [['pai', 'Nathália disse que você andou sonâmbulo.']]),
        ['pai', 'Pode sentar.'],
        ['arthur:worried', 'Vocês não podem me manter aqui.'],
        ['pai', 'Você está fora de si.'],
        ['pai', 'Tenho muitos livros. Ajudam a passar o tempo.'],
        ['pai', 'Fique à vontade com a minha estante. Só não mexa na gaveta.'],
      ],
      [['pai', 'A Clara gosta de você.'], ['pai', '…'], ['pai', 'Não sei o que pensar sobre.']],
      [['pai', 'Tá chovendo desde que você chegou.']],
      [['pai', 'Leia o que quiser, filho.'], ['arthur:worried', 'Eu não sou seu filho.'], ['pai:stare', 'Não. Não é.']],
    ];
    await lines(ctx, talks[Math.min(n, talks.length) - 1]);
  },

  // --------------------------------------------------------------- cozinha
  async kt_drawer(ctx) {
    if (ctx.state.has('key')) {
      await ctx.say('pensa', 'Talheres, barbante, fósforos. Mais nada.');
      return;
    }
    await ctx.say('pensa', 'Talheres, barbante, fósforos… e uma chavinha de latão com uma etiqueta.');
    await ctx.say('narr', '“estante — P.”');
    ctx.give('key');
    ctx.sfx('item');
    ctx.toast('Você pegou a chave pequena.');
    if (!ctx.state.flag('pai_moved')) await EVENTS.paiCalled(ctx);
  },
  async kt_stove(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'kt_stove', [
      'Uma panela enorme no fogo. Tá cheirando bem, e eu tô com fome. Odeio isso.',
      'A colher tá parada dentro da panela.',
    ]));
  },
  async kt_table(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'kt_table', [
      'Mesa posta pra cinco.',
      'Tive que recontar pra garantir. Contando comigo estamos em quatro.',
    ]));
  },
  async kt_jars(ctx) {
    ctx.state.touch('kt_jars');
    await ctx.say('pensa', 'Arruda, mirra e muito sal grosso. O último pote não tem nome.');
    await ctx.say('pensa:worried', 'Meu Deus. É meu cabelo dentro.');
  },
  async kt_calendar(ctx) {
    ctx.state.touch('kt_calendar');
    await ctx.read('calendar');
    await ctx.say('pensa:worried', 'Começaram a riscar no dia que me trouxeram. Faltam quatro dias.');
  },
  async kt_fridge(ctx) {
    ctx.state.touch('kt_fridge');
    await ctx.say('pensa', 'Desenhos da Clara presos com ímã.');
  },
  async kt_basement(ctx) {
    ctx.sfx('door_locked');
    const n = ctx.state.touch('kt_basement');
    if (n === 1) {
      await ctx.say('pensa', 'Uma corrente e um cadeado. Por baixo da porta sai uma luz avermelhada e um ar quente.');
      await ctx.say('pensa:worried', 'Aquele zumbido insuportável. Parece gente cantando de boca fechada.');
      if (ctx.npc('mae')) await ctx.say('mae:open', 'Aí não, querido. Lá embaixo ainda estamos arrumando.');
    } else {
      await ctx.say('pensa:worried', 'Quando eu encosto o ouvido, o zumbido para. Como se soubessem que eu tô aqui.');
    }
  },
  async talk_mae(ctx) {
    const n = ctx.state.touch('talk_mae');
    const talks = [
      [
        ['mae', 'Ah… você levantou. Melhor da febre?'],
        ['arthur:worried', 'Vocês me amarraram no porão.'],
        ['mae', 'Você caiu da escada, querido. Eu tava lá. A cabeça inventa coisas quando precisa. Eu sei como é.'],
        ['mae', 'Tá com fome? Aqui ainda vai demorar.'],
        ['arthur:worried', 'Eu não sou seu filho.'],
        ['mae', 'Eu sei, querido. Eu sei que não é.'],
        ['mae', 'Pode pegar o que quiser na cozinha. Esta casa é sua.'],
        ['mae:open', 'Só não desce lá embaixo, tá? Por favor.'],
      ],
      [['mae', 'Você precisa comer mais, querido. Vai precisar de forças.']],
      [['mae', 'A Clara sempre quis um irmão.'], ['mae', '…Desculpa. Não sei por que eu falei isso.'], ['pensa', 'Ela deixa cair uma lágrima.']],
      [['mae:open', 'Faltam poucos dias.'], ['mae', 'Tô feliz que você tá aqui.']],
    ];
    await lines(ctx, talks[Math.min(n, talks.length) - 1]);
  },
};

// ===========================================================================
// FASE 1 — noite, porão e fuga (textos-rascunho: serão reescritos pelo autor)
// ===========================================================================
const QUEM_PEGOU = {
  mae: [
    ['mae', 'Arthur? …por que você tá acordado?'],
    ['arthur:worried', 'Vocês me amarraram. Num porão.'],
    ['mae', 'Ninguém te amarrou, meu amor. Você caiu da escada do porão. Bateu a cabeça.'],
    ['mae:open', 'Seus pulsos tão assim porque eu tive que te segurar. Você se debatia muito.'],
    ['arthur:worried', 'Eu sei o que aconteceu.'],
    ['mae', 'Shhh. Ninguém tá bravo com você. Vem. Vamos pra *sua* cama.'],
  ],
  clara: [
    ['clara:stare', '…Arthur?'],
    ['clara', 'Você saiu! Você veio me ver, né? Eu sabia que você ia vir.'],
    ['arthur:worried', 'Clara, eles me amarraram lá embaixo. Me ajuda a sair daqui.'],
    ['clara:stare', 'Ninguém te amarrou.'],
    ['clara', 'Você dormiu no sofá e teve um pesadelo. Eu fiquei do seu lado o tempo todo. Você não lembra? Eu lembro.'],
    ['clara', 'Mamãe! Papai! Ele acordou!'],
  ],
  pai: [
    ['pai', 'Solta a porta.'],
    ['arthur:worried', 'Me deixa sair. Eu não conto pra ninguém, eu juro—'],
    ['pai:stare', 'Solta.'],
    ['narr', 'Ele agarra meu braço muito forte, parecia querer arrancar.'],
    ['pai', 'Você está com febre. Ninguém trancou você em lugar nenhum.'],
    ['pai:stare', 'Agora volta pra cama.'],
  ],
};

const DE_ONDE = { mae: 1, clara: 1, pai: -1 }; // de que lado a pessoa chega

Object.assign(EVENTS, {
  /** Novo jogo: o Arthur acorda amarrado no porão. */
  async introBasement(ctx) {
    await ctx.wait(900);
    await ctx.say('narr', 'Escuro. Cheiro de mofo e de cera derretida.');
    await ctx.say('pensa:worried', 'Não consigo mexer as mãos.');
    await ctx.say('pensa', 'Um porão. A última coisa que eu lembro é o ponto de ônibus. E uma mão no meu ombro.');
    await ctx.say('pensa:worried', 'Preciso sair daqui antes que alguém desça.');
    ctx.toast('Aperte E para forçar as cordas.');
  },

  /** Barulho demais enquanto ainda está amarrado: a Mãe desce para ver. */
  async maeDesce(ctx) {
    ctx.state.touch('mae_desceu');
    for (let i = 0; i < 4; i++) { ctx.sfx('step_wood'); await ctx.wait(420); }
    ctx.sfx('door_open');
    ctx.spawnNpc('mae', 'mae', 1300, 540, -1);
    await ctx.walkNpc('mae', ctx.playerX() + 140, 600, 110);
    await lines(ctx, [
      ['mae', 'Shhh. Shhh. Tá tudo bem.'],
      ['arthur:worried', 'Me solta. Por favor.'],
      ['mae', 'Você tá com febre, querido. Tá falando dormindo.'],
      ['narr', 'Ela aperta os nós de novo, com cuidado.'],
      ['mae:open', 'Pronto. Assim você não cai da cadeira.'],
    ]);
    ctx.state.set('cordas', 0);
    await ctx.walkNpc('mae', 1300, 540, 120);
    ctx.removeNpc('mae');
    ctx.sfx('door_close');
    ctx.noise(-2);
  },

  /** Alguém pega o Arthur fora da cadeira. Muda a história, não é derrota. */
  async caught(ctx, who, roomId) {
    ctx.state.set('pego_por', who);
    ctx.state.set('pego_em', roomId);
    ctx.sfx('heartbeat');
    const from = DE_ONDE[who] || 1;
    const x = ctx.playerX() + from * 320;
    ctx.spawnNpc(who, who, x, 600, -from);
    ctx.facePlayerTo(x);
    await ctx.walkNpc(who, ctx.playerX() + from * 130, 610, 150);
    for (const [w, t] of QUEM_PEGOU[who] || QUEM_PEGOU.mae) await ctx.say(w, t);
    ctx.sfx('heartbeat');
    await ctx.darken(1, 1400);
    await ctx.say('narr', 'Não lembro de ter subido as escadas. Não lembro de mais nada.');
    // vai para a Fase 2
    ctx.setPhase2();
    ctx.state.items = [];
    ctx.state.set('door_unlocked', false);
    await ctx.goto('guestroom', { x: 720, y: 660, face: 1 }, { intro: true });
  },
});

// ------------------------------------------------------------- porão
Object.assign(INTERACTIONS, {
  async bs_ropes(ctx) {
    const res = await ctx.struggle({
      start: ctx.state.flags.cordas || 0,
      onHit: (p) => { ctx.jolt(false); if (Math.random() < 0.25) ctx.sfx('creak'); ctx.state.set('cordas', p); },
      onMiss: () => { ctx.jolt(true); ctx.sfx('creak'); return ctx.noise(0.16); },
    });
    if (res.result === 'ouvido') return EVENTS.maeDesce(ctx);
    ctx.state.set('amarrado', false);
    ctx.state.set('cordas', 100);
    await ctx.freePlayer();
    await ctx.say('pensa', 'Soltou. Meus pulsos tão ardendo muito.');
    await ctx.say('pensa:worried', 'Devagar. Se eu fizer barulho, alguém desce. (Shift: andar em silêncio.)');
    ctx.save();
  },
  async bs_boxes(ctx) {
    if (!ctx.state.has('jornal') && !ctx.state.flag('porao_aberto')) {
      await ctx.say('pensa', 'Caixas de enfeites de Natal. Embaixo, uma pilha de jornais velhos.');
      ctx.give('jornal');
      ctx.sfx('page');
      ctx.toast('Jornal velho');
      return;
    }
    await ctx.say('pensa', 'Enfeites de Natal embrulhados em jornais velhos.');
  },
  async bs_shelf(ctx) {
    if (!ctx.state.has('arame') && !ctx.state.flag('porao_aberto')) {
      await ctx.say('pensa', 'Lata de tinta e uma caixa de ferramenta vazia. Tiraram tudo que corta.');
      await ctx.say('pensa', 'Um cabide de arame.');
      ctx.give('arame');
      ctx.toast('Cabide de arame');
      return;
    }
    await ctx.say('pensa', 'Nem uma chave de fenda. Pensaram em tudo.');
  },
  async bs_window(ctx) {
    await ctx.say('pensa', byTimes(ctx, 'bs_window', [
      'Tem grade. Tá chovendo muito lá fora e a janela é pequena, nem sem grade eu conseguiria.',
      'Se eu gritar, quem vai ouvir? As paredes parecem tão grossas que seria inútil.',
    ]));
  },
  async bs_chair(ctx) {
    await ctx.say('pensa', 'A corda é nova, parece que acabou de ser comprada.');
  },
  async bs_heater(ctx) {
    await ctx.say('pensa', 'O aquecedor tá desligado. Então por que eu tô com tanto calor?');
  },
  async bs_wall(ctx) {
    ctx.state.set('pista_subsolo');
    await ctx.say('pensa', 'Essa parte da parede é nova. Parece ter sido feita com pressa.');
    await ctx.say('pensa', 'Sai ar quente da grelha no chão e um zumbido insuportável.');
    await ctx.say('pensa:worried', 'Tem alguma coisa embaixo deste porão.');
  },
  async bs_mattress(ctx) {
    await ctx.say('pensa', 'Um colchonete, um balde, uma garrafa d’água pela metade.');
    await ctx.say('pensa:worried', 'Um balde. Quero nem pensar quanto tempo eu deveria ficar preso.');
  },
  async bs_stairs(ctx) {
    if (ctx.state.flag('porao_aberto')) { ctx.noise(0.08); return ctx.useDoor(); }
    ctx.noise(0.08);
    if (ctx.state.has('jornal') && ctx.state.has('arame')) {
      await ctx.say('pensa', 'A chave está na fechadura, do outro lado. Passo o jornal por baixo da porta…');
      ctx.sfx('page');
      await ctx.say('pensa', '…enfio o arame na fechadura e empurro, devagar…');
      ctx.sfx('unlock');
      const heard = ctx.noise(0.25);
      if (heard) return;
      await ctx.wait(500);
      await ctx.say('pensa', '…e puxo o jornal de volta. A chave veio junto.');
      ctx.take('jornal');
      ctx.take('arame');
      ctx.give('chave_porao');
      ctx.sfx('item');
      await ctx.wait(400);
      ctx.sfx('unlock');
      ctx.take('chave_porao');
      ctx.state.set('porao_aberto');
      await ctx.say('pensa:worried', 'Aberta.');
      ctx.save();
      return;
    }
    ctx.sfx('door_locked');
    await ctx.say('pensa', 'Porta trancada. Pelo buraco da fechadura dá pra ver a chave do outro lado.');
    if (ctx.state.has('jornal')) await ctx.say('pensa', 'O jornal passa por baixo da porta. Agora preciso de algo fino pra empurrar a chave.');
    else if (ctx.state.has('arame')) await ctx.say('pensa', 'Posso empurrar a chave com o arame… mas ela vai cair no chão do outro lado, longe de mim.');
    else await ctx.say('pensa', 'Se eu conseguisse derrubar a chave… e puxar ela pra cá.');
  },

  // ------------------------------------------------- casa de madrugada
  async kt_hook(ctx) {
    if (ctx.state.has('molho')) return ctx.say('pensa', 'Ganchos vazios.');
    await ctx.say('pensa', 'Um molho de chaves no gancho, ao lado da porta. Devagar. Sem fazer barulho.');
    ctx.noise(0.12);
    ctx.give('molho');
    ctx.toast('Molho de chaves');
  },
});

// portas e objetos que mudam conforme a fase
const fase2 = {
  kt_basement: INTERACTIONS.kt_basement,
  lr_front_door: INTERACTIONS.lr_front_door,
  hw_door_clara: null,
  hw_door_guest: null,
};
Object.assign(INTERACTIONS, {
  async kt_basement(ctx) {
    if (ctx.state.flag('fase1')) { ctx.noise(0.05); return ctx.useDoor(); }
    ctx.sfx('door_locked');
    await ctx.say('pensa', byTimes(ctx, 'kt_basement_f2', [
      'A porta do porão. Agora tem um cadeado novo, ainda brilhando.',
      'Eu tava lá embaixo. Eu sei que tava.',
    ]));
    if (ctx.state.flag('pista_subsolo') && ctx.state.times('kt_basement_f2') === 1) {
      await ctx.say('pensa:worried', 'E embaixo do porão, aquele zumbido. Daqui dá pra sentir no chão.');
    }
    if (ctx.npc('mae') && ctx.state.times('kt_basement_f2') === 1) await ctx.say('mae:open', 'Aí não, querido. Você já caiu daquela escada uma vez.');
  },
  async lr_front_door(ctx) {
    if (!ctx.state.flag('fase1')) return fase2.lr_front_door(ctx);
    if (!ctx.state.has('molho')) {
      ctx.sfx('door_locked');
      ctx.noise(0.2);
      await ctx.say('pensa', 'Três fechaduras e uma corrente. Preciso das chaves.');
      return;
    }
    await ctx.say('pensa', 'Primeira fechadura…');
    ctx.sfx('unlock'); ctx.noise(0.15);
    await ctx.wait(700);
    await ctx.say('pensa', '…abriu. Segunda…');
    ctx.sfx('unlock'); ctx.noise(0.15);
    await ctx.wait(700);
    await ctx.say('pensa', '…abriu. A terceira—');
    ctx.sfx('door_locked');
    await ctx.say('pensa:worried', 'Nenhuma dessas chaves entra. E a corrente tem cadeado.');
    await ctx.say('pensa:worried', 'Não. Não, não, não.');
    ctx.state.set('tentou_porta');
    ctx.sfx('door_locked');
    await ctx.wait(300);
    ctx.sfx('door_locked');
    // a porta faz barulho demais: o Pai sempre ouve
    return EVENTS.caught(ctx, 'pai', 'livingroom');
  },
  async hw_door_clara(ctx) {
    if (!ctx.state.flag('fase1')) return ctx.useDoor();
    ctx.noise(0.15);
    await ctx.say('pensa', 'Tem luz por baixo da porta. Ela está acordada.');
    await ctx.say('pensa:worried', 'Ouço ela falando baixinho. Com quem?');
  },
  async hw_door_guest(ctx) {
    if (!ctx.state.flag('fase1')) return ctx.useDoor();
    ctx.sfx('door_locked');
    ctx.noise(0.1);
    await ctx.say('pensa', 'Trancada. Pela fresta dá pra ver uma cama arrumada.');
  },
});

// ---------------------------------------------------------- paranoia
/** Pequenos acontecimentos que podem não ser reais. Ficam mais frequentes com o tempo. */
export async function PARANOIA(ctx, roomId, fase1) {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const x = ctx.playerX();
  const ev = {
    sussurro: async () => { ctx.whisper(pick(['…Arthur…', '…fica…', '…ele está ouvindo…', '…está quase…'])); },
    passos: async () => { for (let i = 0; i < 5; i++) { ctx.sfx('step_wood'); await ctx.wait(380 + Math.random() * 120); } },
    batidas: async () => { for (let i = 0; i < 3; i++) { ctx.sfx('door_locked'); await ctx.wait(420); } },
    vulto: async () => { await ctx.vulto(x + (Math.random() < 0.5 ? -420 : 300), 525, Math.random() < 0.5 ? 1 : -1); },
    luz: async () => { await ctx.flicker(2); },
    rangido: async () => { ctx.sfx('creak'); },
    tv: async () => { ctx.sfx('static'); ctx.whisper('…esta sala…'); },
  };
  const pools = {
    basement: ['passos', 'sussurro', 'luz', 'batidas', 'rangido'],
    kitchen: ['sussurro', 'vulto', 'batidas', 'rangido'],
    livingroom: ['vulto', 'tv', 'sussurro', 'rangido'],
    hallway: ['vulto', 'sussurro', 'rangido', 'passos'],
  };
  const pool = pools[roomId] || ['sussurro', 'rangido', 'luz'];
  const calm = ['rangido', 'luz', 'sussurro'];
  await ev[pick(fase1 ? pool : pool.filter((p) => calm.includes(p)).concat(['rangido']))]();
}

// Conversas com NPCs são ligadas pelo id do personagem
export const NPC_TALK = { clara: 'talk_clara', mae: 'talk_mae', pai: 'talk_pai' };

// Verificações automáticas após cada interação (eventos que "acontecem")
export async function afterInteraction(ctx, roomId) {
  if (roomId === 'guestroom' && !ctx.state.flag('door_unlocked') && ctx.state.countSeen('gr_') >= 5) {
    await EVENTS.claraVisit(ctx);
  }
}
