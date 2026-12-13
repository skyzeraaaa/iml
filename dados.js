/* =====================================================================
   DADOS DO SITE DA IML
   ---------------------------------------------------------------------
   Todo o conteúdo do site fica aqui. Edite, salve e suba no GitHub.

   Regras para não quebrar o site:
   - Cada item fica entre chaves { } e termina com vírgula.
   - Todo texto fica entre aspas "assim".
   - Nunca aperte Enter no meio de um texto entre aspas.

   Membros:
   - cargo e frota: escreva igual ao nome em Cargos e Frotas.
   - funcao: "Comandante" ou "Membro" (dentro da frota).
   - entrada: data que entrou na IML, como "2026-02-08",
     ou um texto, como "Desde a aliança".
   - tiers: crystal, sword, mace, axe, netherite_pot, smp, uhc, cart
     com HT1, LT1, HT2, LT2, HT3, LT3, HT4, LT4, HT5 ou LT5.
   Conquistas:
   - data: "2026-12-06 18:26"
   - membros: nicks separados por vírgula.
   - print: nome da imagem no GitHub, como "killer-1.jpg".
   - dificuldade: Fácil, Média, Difícil, Intensa, Insana, Nenhuma ou Tutorial.
   - resultado: Vitória, Derrota ou Empate.
   Próximo evento (em Config):
   - evento_nome: "Reset do End"
   - evento_data: "2026-12-19 15:00"
   - evento_info: "Call obrigatória. Leve um inventário reserva."
   ===================================================================== */
const DADOS = {
  Config: [
    { chave: "discord", valor: "https://discord.gg/cPSfY9aDmw" },
    { chave: "horario_semana", valor: "18:00 às 22:00" },
    { chave: "horario_fds", valor: "16:00 às 00:00" },
    { chave: "destaque_nick", valor: "Skyzeraaaa" },
    // Próximo evento (aparece com contagem regressiva no início).
    // Deixe a data vazia "" quando não tiver evento marcado.
    { chave: "evento_nome", valor: "" },
    { chave: "evento_data", valor: "" },
    { chave: "evento_info", valor: "" },
  ],

  Cargos: [
    { ordem: "1", nome: "Imperador", cor: "#D4843D", descricao: "O membro de cargo mais alto da IML. Em outras palavras, o dono do Império." },
    { ordem: "2", nome: "Vice-Imperador", cor: "#D4843D", descricao: "Os braços do Imperador: um é o direito e o outro o esquerdo. Ambos são considerados Imperadores." },
    { ordem: "3", nome: "Sugas (Clã Aliado)", cor: "#FF3B30", descricao: "Aliados de confiança extrema, que caminham ao lado do Imperador." },
    { ordem: "4", nome: "Capitães", cor: "#E2531B", descricao: "Os responsáveis pelo clã enquanto os cargos acima estão off. Cada um tem a sua função dentro do Império." },
    { ordem: "5", nome: "Confiáveis", cor: "#00D8D2", descricao: "Os membros preciosos do clã, que têm a confiança de todos os cargos altos." },
    { ordem: "6", nome: "Membros", cor: "#00F8FF", descricao: "A base do Império. Aqui estão desde os mais fortes aos mais fracos, e sem eles o clã não funciona." },
    { ordem: "7", nome: "Recrutas", cor: "#9AA4AE", descricao: "Ainda não são membros oficiais. Estão em período de teste e precisam provar lealdade, atividade e respeito às regras." },
  ],

  Membros: [
    { nick: "Skyzeraaaa", entrada: "Fundador", discord: "skyzeraaaa", plataforma: "PC", cargo: "Imperador", frota: "Primeira Frota", funcao: "Comandante", sword: "HT5" },
    { nick: "LunnyZxzz_", entrada: "2026-02-08", discord: "lukezxzz_", plataforma: "PC Bomba", cargo: "Vice-Imperador", frota: "Primeira Frota", funcao: "Membro", sword: "HT5", crystal: "LT4", axe: "LT4", smp: "LT5", netherite_pot: "LT5", mace: "LT5", uhc: "LT5" },
    { nick: "ryzyoz", entrada: "Desde a aliança", discord: "ryzyoz", plataforma: "PC", cargo: "Sugas (Clã Aliado)", frota: "Primeira Frota", funcao: "Comandante", sword: "HT5" },
    { nick: "LochyXx", entrada: "Desde a aliança", discord: "lochyxx", plataforma: "PC", cargo: "Sugas (Clã Aliado)", frota: "Primeira Frota", funcao: "Membro" },
    { nick: "lenyndocapa", discord: "porque0496", plataforma: "PC", cargo: "Capitães", frota: "Segunda Frota", funcao: "Comandante" },
    { nick: "dark_trind", entrada: "2026-06-06", discord: "darak2_", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "Gatozedo", entrada: "Desde a fundação", discord: ".gatozedo", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "DjThomasShelby", entrada: "2026-05-17", discord: "lgtizofx_", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "sr_lobodri", entrada: "2026-05-02", discord: "test_feijao", plataforma: "PC", cargo: "Confiáveis", frota: "Terceira Frota", funcao: "Comandante" },
    { nick: "Itz_Castiel", entrada: "2026-10-04", discord: "thzin0008__77972", plataforma: "PC", cargo: "Membros" },
    { nick: "NoobSingularGG", entrada: "2026-11-24", discord: "lekgat4z_45380", plataforma: "PC", cargo: "Recrutas" },
    { nick: "Cekso", entrada: "2026-11-26", discord: "nerier_", plataforma: "PC", cargo: "Recrutas" },
    { nick: "tutab3nd", discord: "natan_59322", plataforma: "PC", cargo: "Recrutas" },
    { nick: "Shark_01", entrada: "2026-12-05", discord: "shark_44.", plataforma: "PC", cargo: "Recrutas" },
  ],

  Frotas: [
    { ordem: "1", nome: "Primeira Frota", apelido: "A linha de frente", missao: "Os mais fortes do Império, com mais skill e os melhores em PvP. São responsáveis pelo objetivo principal de cada evento, como conquistar o ovo do dragão, e eliminam todos que estiverem no caminho." },
    { ordem: "2", nome: "Segunda Frota", apelido: "Os caçadores", missao: "Responsáveis por atrapalhar e eliminar os jogadores dos clãs rivais, impedindo que cheguem ao nosso objetivo. Sempre que a Primeira Frota pedir ajuda, a segunda frota deve socorrê-la." },
    { ordem: "3", nome: "Terceira Frota", apelido: "O ataque aéreo", missao: "A missão principal é atacar os rivais com a maça, de preferência buscando o hitkill ou quebrando as armaduras deles. Clavar não é obrigatório o tempo todo, mas é a prioridade sempre que houver chance." },
  ],

  Regras: [
    { titulo: "Dominar os Rivais", texto: "Todo jogador que não pertença ao nosso clã é um alvo. É obrigatório eliminá-lo, não importa quão forte ele seja. Mesmo que seja seu amigo, a regra vale para todos.", lema: "Nenhum rival passa por nós sem ser abatido, nem mesmo os amigos." },
    { titulo: "Socorrer a Irmandade", texto: "Quando um membro pedir ajuda na arena ou em qualquer outro PvP, pelo menos 2 a 3 membros devem aparecer para socorrê-lo.", lema: "Nenhum irmão luta sozinho." },
    { titulo: "Obediência às Ordens", texto: "A desobediência às ordens é terminantemente proibida e será punida.", lema: "Vale para as ordens dadas por membros com cargos importantes." },
    { titulo: "Respeito aos Superiores", texto: "É proibido desrespeitar membros com cargos superiores, seja no chat, na call ou dentro do servidor. Quem desrespeitar a hierarquia do Império será punido.", lema: "Sem hierarquia, não há ordem." },
    { titulo: "Lealdade Acima de Tudo", texto: "A IML é uma irmandade, e a lealdade ao clã e aos membros deve ser absoluta. Fugas, traições e tentativas de sabotar o clã serão tratadas com severidade.", lema: "Quem trair o Império arcará com as consequências." },
    { titulo: "Uniforme de Guerra", texto: "Para identificarmos os nossos companheiros em combate, todos devem usar moldes de fluxo com redstone. Quem descumprir esta regra será punido.", lema: "O uniforme é obrigatório. Sem ele, não há identificação." },
  ],

  Conquistas: [
    { titulo: "Primeiro Killer da nova era", evento: "Killer", data: "2026-05-10 19:25", dificuldade: "Fácil", resultado: "Vitória", premio: "Primeira vitória no Killer", descricao: "Skyzeraaaa entrou no evento com apenas um membro, sr_lobodri, e um \"amigo\", Determinado_. Quando sr_lobodri caiu, Determinado_ mostrou quem era de verdade e se virou contra ele. Virou um 6 contra 1, e mesmo assim o Império saiu com a vitória.", print: "killer-1.jpg", membros: "Skyzeraaaa, sr_lobodri" },
    { titulo: "O End é nosso", evento: "Pré-evento do End", data: "2026-05-16 18:42", dificuldade: "Intensa", resultado: "Vitória", premio: "Ovo do Dragão conquistado", descricao: "A IML dominou o pré-evento do End e garantiu o Ovo do Dragão.", print: "ovo-dragao.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_, LochyXx, Gatozedo" },
    { titulo: "Os 3 Ovos do Dragão são da IML", evento: "Ovos do Dragão", data: "2026-05-16 18:43", dificuldade: "Insana", resultado: "Vitória", premio: "3 de 3 ovos do dragão", descricao: "Antes do evento do End, a IML fez a macumba para garantir a vitória, e ficou comprovado que a macumba realmente funcionava. Depois do evento, voltamos à Sala da Macumba para tirar a print lendária dos 3 ovos do dragão que existiam no servidor, todos nas mãos do Império.", print: "tres-ovos.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_" },
    { titulo: "Mais um Killer para a IML", evento: "Killer", data: "2026-06-05 22:12", dificuldade: "Média", resultado: "Vitória", premio: "Vitória na conta XDanwDaniel", descricao: "Jogando na conta XDanwDaniel, Skyzeraaaa venceu um Killer sem skills. Sem os membros bons de CPvP do clã ao lado, essa vitória não teria acontecido.", print: "killer-2.jpg", membros: "Skyzeraaaa" },
    { titulo: "O Killer mais fácil da história", evento: "Killer", data: "2026-07-12 17:31", dificuldade: "Nenhuma", resultado: "Vitória", premio: "Vitória sem esforço", descricao: "Com o clã inteiro em campo, a IML venceu o Killer com skills e só uma baixa, e ainda foi fogo amigo: um jogador entrou na frente da besta lendária do Skyzeraaaa. Foi um marco para o Império: três membros dos rivais foram banidos por xit, e nasceu a famosa torreta voadora, com Skyzeraaaa sentado em cima de LunnyZxzz_ de elytra, atirando com a besta lendária enquanto voavam atrás dos inimigos.", print: "killer-3.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_" },
    { titulo: "O Vice-Imperador vence o Killer", evento: "Killer", data: "2026-07-12 20:56", dificuldade: "Difícil", resultado: "Vitória", premio: "Vitória do Vice-Imperador", descricao: "O segundo Killer do dia, dessa vez sem skills, e o título veio graças ao Vice-Imperador. Se a IML vencesse os dois Killers do dia, ganharia 50 reais, mas o dono do servidor mudou as regras para não pagar.", print: "killer-lunny.jpg", membros: "LunnyZxzz_" },
    { titulo: "Mais um Killer para a aliança", evento: "Killer", data: "2026-07-19 15:28", dificuldade: "Média", resultado: "Vitória", premio: "Vitória da aliança IML e Sugas", descricao: "LochyXx venceu um Killer sem skills que parecia perdido. Um suposto xiter tinha levado a vitória, mas ela foi anulada, e depois descobrimos que, na verdade, era um aliado HT3 de CPvP jogando numa conta alternativa.", print: "killer-sugas.jpg", membros: "LochyXx" },
    { titulo: "Campeã da Guerra", evento: "Guerra", data: "2026-10-11 16:10", dificuldade: "Média", resultado: "Vitória", premio: "Vitória confirmada após revisão", descricao: "O dono do servidor estava totalmente contra nós e invocou bots HT0 de CPvP em cima dos nossos membros. Mesmo assim, graças aos nossos membros, o título veio para casa.", print: "guerra-1.jpg", membros: "PolloArtc" },
    { titulo: "Duas horas de caçada", evento: "Killer", data: "2026-10-15 23:15", dificuldade: "Tutorial", resultado: "Vitória", premio: "Vitória após 2 horas de perseguição", descricao: "Duas horas correndo atrás dos rivais. Com 4 membros ainda vivos, a IML entregou a vitória a lenyndocapa, nosso capitão, para ele ganhar a tag.", print: "killer-lenyn.jpg", membros: "lenyndocapa" },
    { titulo: "O massacre do End", evento: "Evento do End", data: "2026-12-06 18:26", dificuldade: "Nenhuma", resultado: "Vitória", premio: "Time rival eliminado e 4º Ovo do Dragão", descricao: "O clã inteiro estava preparado, com 2 bestas lendárias e 2 marretas do Thor. Matamos o dragão nos primeiros segundos do evento e conquistamos o quarto ovo da nossa história: 2 da IML e 2 da Sugas. Depois disso, o dragão continuou renascendo e duplicando ovos, e no meio de tudo a IML e os rivais travaram uma guerra. A IML teve só uma baixa, enquanto praticamente todos os rivais morreram, menos dois, que fugiram para salvar a própria vida.", print: "end-massacre.jpg", membros: "Skyzeraaaa, LunnyZxzz_, LochyXx, lenyndocapa, dark_trind, Gatozedo, DjThomasShelby, sr_lobodri, NoobSingularGG, Cekso, Shark_01" },
  ],

  Mods: [
    { nome: "SkyLib", versao: "1.20.0", descricao: "A biblioteca principal dos mods. Tem o menu único onde ficam as opções de cada mod, com cores e temas que você pode mudar. Tecla padrão: Shift direito.", requisitos: "Nenhum", arquivo: "" },
    { nome: "Custom Hitboxes", versao: "3.0.2", descricao: "Mostra as hitboxes dos jogadores com cores e deixa você criar times pelo menu ou por comando. Fica fácil ver quem é aliado e quem é inimigo.", requisitos: "WalksyLib 2.0.2 ou mais novo", arquivo: "" },
    { nome: "Team Colors", versao: "2.3.1", descricao: "Pinta a armadura e os nomes no chat com a cor exata do time no Custom Hitboxes.", requisitos: "Custom Hitboxes e WalksyLib 2.0.2 ou mais novo", arquivo: "" },
    { nome: "Player Health & Armor Indicator", versao: "2.5.0", descricao: "Mostra em cima dos outros jogadores os corações (até 20, mais 10 de absorção).", requisitos: "SkyLib", arquivo: "" },
    { nome: "Hand Config", versao: "3.1.0", descricao: "Liga e desliga a animação de balançar a mão e o balanço da mão ao mexer a câmera. Teclas K e L.", requisitos: "SkyLib", arquivo: "" },
    { nome: "Clean Menus", versao: "2.1.0", descricao: "Tira o borrão e o escurecido do fundo dos menus: inventário, baús e menu de pausa.", requisitos: "SkyLib", arquivo: "" },
  ],

  // História: os momentos da IML na linha do tempo.
  // tipo: inicio, marco, vitoria, alianca, rival, queda ou traicao.
  // conquista: título exato de uma conquista para mostrar o print dela (ou deixe "").
  // Conquistas que não estão aqui aparecem na linha do tempo sozinhas.
  Historia: [
    { data: "2025-01-21", tipo: "inicio", titulo: "O começo de tudo", texto: "Skyzeraaaa entra na RXX pela primeira vez, sem imaginar que estava prestes a fazer história. Nascia ali a IML.", conquista: "" },
    { data: "2025-02-02", tipo: "queda", titulo: "A primeira queda", texto: "A base da IML é raidada por jogadores de ESP. Foi o primeiro golpe, e não seria o último.", conquista: "" },
    { data: "2025-06-06", tipo: "marco", titulo: "De volta ao topo", texto: "A temporada reseta e a IML recomeça do zero. Pouco tempo depois, o Império já estava de volta ao top 1.", conquista: "" },
    { data: "2025-12-18", tipo: "queda", titulo: "Sem o Imperador", texto: "No Killer anual, a IML perde. O Imperador não estava presente, e o Império sentiu a falta do seu líder.", conquista: "" },
    { data: "2026-01-12", tipo: "rival", titulo: "A ascensão da ILN", texto: "O clã ILN vence o Killer totalmente no xit e passa a se achar o maior do servidor.", conquista: "" },
    { data: "2026-01-20", tipo: "alianca", titulo: "O troco", texto: "Skyzeraaaa volta de viagem e, conversando com ryzyoz, descobre a ILN se achando. No mesmo dia, a IML infiltra um jogador no clã deles, e Skyzeraaaa elimina os líderes de auto-totem. Sem saber, ali nascia a maior aliança que o servidor já viu.", conquista: "" },
    { data: "2026-04-15", tipo: "queda", titulo: "A guerra interna", texto: "Uma briga entre Skyzeraaaa e Gatozedo vira uma guerra dentro do próprio clã. No fim, metade dos spawners foi explodida e a IML ficou praticamente abandonada. Sem ninguém ao seu lado, Skyzeraaaa vai para um clã rival.", conquista: "" },
    { data: "2026-04-20", tipo: "marco", titulo: "O renascimento do Império", texto: "LunnyZxzz_ chama Skyzeraaaa no privado pedindo a farm de alquimia e leva uma bronca, porque ninguém tinha aparecido depois do que aconteceu. Então Lunny conta que o rival estava se achando com a besta lendária, e que ryzyoz e LochyXx também estavam reclamando deles. Skyzeraaaa e Lunny chamam os dois para uma reunião, e ali nasce o plano: se aliar e roubar a besta lendária do rival, à qual Skyzeraaaa tinha acesso. No fim, a IML se reconstrói mais forte do que nunca, com uma besta lendária e a aliança mais poderosa que o servidor já viu.", conquista: "" },
    { data: "2026-05-10", tipo: "vitoria", titulo: "Primeiro Killer da nova era", texto: "Skyzeraaaa entrou no evento com apenas um membro, sr_lobodri, e um \"amigo\", Determinado_. Quando sr_lobodri caiu, Determinado_ mostrou quem era de verdade e se virou contra ele. Virou um 6 contra 1, e mesmo assim o Império saiu com a vitória.", conquista: "Primeiro Killer da nova era" },
    { data: "2026-05-14", tipo: "rival", titulo: "Surge um novo rival", texto: "Aparece um novo rival fraco. No futuro, eles mostrariam que, quando perdem, apelam para o vazamento de dados.", conquista: "" },
    { data: "2026-05-16", tipo: "vitoria", titulo: "O End é nosso", texto: "A IML domina o evento do End e garante os ovos do dragão.", conquista: "O End é nosso" },
    { data: "2026-06-22", tipo: "traicao", titulo: "O infiltrado", texto: "LgtizoFx_ entra na IML como infiltrado dos rivais. A traição faz Skyzeraaaa repensar todo o jeito de recrutar, e é daí que vem o sistema de recrutamento que o Império usa hoje.", conquista: "" },
    { data: "2026-07-27", tipo: "queda", titulo: "O banimento", texto: "O dono do servidor bane todos os membros da IML sem motivo justo, por não gostar do clã, principalmente do Skyzeraaaa.", conquista: "" },
    { data: "2026-10-05", tipo: "marco", titulo: "A primeira porta", texto: "Depois de muito tempo, Skyzeraaaa finalmente consegue falar com a sub-gerente da RXX, explica a situação e pede contato com a sub-dona.", conquista: "" },
    { data: "2026-10-07", tipo: "marco", titulo: "A justiça chega", texto: "Skyzeraaaa fala com a sub-dona e consegue derrubar o próprio banimento. Aos poucos, cada membro do Império foi desbanido.", conquista: "" },
    { data: "2026-10-11", tipo: "vitoria", titulo: "Campeã da Guerra", texto: "O dono do servidor estava totalmente contra nós e invocou bots HT0 de CPvP em cima dos nossos membros. Mesmo assim, graças aos nossos membros, o título veio para casa.", conquista: "Campeã da Guerra" },
    { data: "2026-10-15", tipo: "vitoria", titulo: "Duas horas de caçada", texto: "Duas horas correndo atrás dos rivais. Com 4 membros ainda vivos, a IML entregou a vitória a lenyndocapa, nosso capitão, para ele ganhar a tag.", conquista: "Duas horas de caçada" },
    { data: "2026-10-25", tipo: "traicao", titulo: "A traição dos fiéis", texto: "Dois membros que pareciam fiéis ao Império se revelam espiões do rival e traem a IML. Mas o plano deles falhou: a IML conseguiu tirar os spawners da base a tempo e ainda saiu no lucro, com uma marreta do Thor.", conquista: "" },
    { data: "2026-12-06", tipo: "vitoria", titulo: "O massacre do End", texto: "O clã inteiro estava preparado, com 2 bestas lendárias e 2 marretas do Thor. Matamos o dragão nos primeiros segundos do evento e conquistamos o quarto ovo da nossa história: 2 da IML e 2 da Sugas. Depois disso, o dragão continuou renascendo e duplicando ovos, e no meio de tudo a IML e os rivais travaram uma guerra. A IML teve só uma baixa, enquanto praticamente todos os rivais morreram, menos dois, que fugiram para salvar a própria vida.", conquista: "O massacre do End" },
  ],

  // Músicas: arquivo é o nome do .mp3 no GitHub (dentro da pasta musicas).
  // letra é opcional: escreva a letra usando \n para pular linha.
  Musicas: [
    { titulo: "Império Vermelho", descricao: "O hino da IML. A história do Império, da fundação ao massacre do End.", arquivo: "musicas/imperio-vermelho.mp3?v=2", capa: "banner2.jpg", letra: "[Intro]\nVermelho e preto... IML!\nUm por todos... todos pelo Império!\n\n[Verso 1]\nJaneiro de vinte e cinco, entrei sem saber de nada\nUm nome, uma bandeira e uma ideia na estrada\nRaidaram nossa base, acharam que era o fim\nMas o Império não cai, o Império volta assim\nResetou a temporada, começamos do chão\nPouco tempo depois, o top 1 tava na mão\nPerdemos um Killer quando o Imperador sumiu\nMas toda derrota é lição pra quem nunca desistiu\n\n[Pré-Refrão]\nFogo no olhar, sangue na espada\nCada queda virou mais um degrau da escada\n\n[Refrão]\nÉ o Império Vermelho, ninguém segura\nVermelho e preto, essa é a nossa armadura\nCaiu? Levanta. Traiu? Paga o preço\nIML no topo, e isso é só o começo\nUm por todos, todos pelo Império\nQuem tentou parar a gente virou mistério\n\n[Verso 2]\nAbril chegou pesado, guerra dentro de casa\nMetade dos spawners virou cinza e brasa\nO clã ficou vazio, o trono sem ninguém\nAté o Lunny me chamar e dizer: \"ainda tem alguém\"\nReunião marcada, Sugas do nosso lado\nryzyoz e LochyXx, o pacto tá fechado\nTomamos a besta lendária de quem se achava\nE a maior aliança do server ali se formava\n\n[Ponte]\nTorreta voadora cortando o céu\nSky nas costas do Lunny, flecha a granel\nMacumba feita, vitória garantida\nTrês ovos na sala, a história escrita\n\n[Refrão]\nÉ o Império Vermelho, ninguém segura\nVermelho e preto, essa é a nossa armadura\nCaiu? Levanta. Traiu? Paga o preço\nIML no topo, e isso é só o começo\nUm por todos, todos pelo Império\nQuem tentou parar a gente virou mistério\n\n[Verso 3]\nInfiltrado entrou achando que ia nos derrubar\nDois \"fiéis\" viraram espiões, tentaram nos roubar\nMas a gente foi mais rápido no golpe final\nSpawner no bolso e uma marreta do Thor, lucro total\nBaniram todo mundo, sem motivo, sem razão\nCorremos atrás da justiça e trouxemos cada irmão\n\n[Verso 4]\nSeis de dezembro, o End pegou fogo\nDuas bestas lendárias, duas marretas no jogo\nDragão caiu em segundos, quarto ovo na conta\nDois da IML, dois da Sugas, a aliança apronta\nPrimeira frota na frente, terceira clavando do ar\nSegunda caçando os dois que correram pra escapar\n\n[Refrão Final]\nÉ o Império Vermelho, ninguém segura\nVermelho e preto, essa é a nossa armadura\nCaiu? Levanta. Traiu? Paga o preço\nIML no topo, e isso é só o começo\nUm por todos, todos pelo Império\nQuem tentou parar a gente virou mistério\n\n[Outro]\nUm clã... Uma irmandade... Um Império...\nIML!" },
    { titulo: "Ferro e Vermelho", descricao: "O hino da aliança entre a SUGAS e a IML. Dois impérios, um só servidor.", arquivo: "musicas/ferro-e-vermelho.mp3", capa: "end-massacre.jpg", letra: "[Intro]\nDurante anos\nSó existiu um trono\nE todo mundo sabia\nOnde se ajoelhar\n(SUGAS)\n\n[Verso 1]\nAnos de reinado, ninguém ousava olhar\nPassava a SUGAS e o servidor ia se curvar\nUm por um de joelho, cabeça no chão\nEra lei, era rotina, era sem discussão\nRyzyoz no comando, a palma sempre erguida\nArmadura que quebra, e quem fica sem vida\nClã nenhum tentava, clã nenhum contestava\nQuem tinha coroa era quem mandava\n\n[Pré-Refrão]\nMas um dia\nO chão tremeu diferente\nNão era o medo de sempre\nEra o vermelho chegando\n\n[Refrão]\nDois impérios, um só servidor (um só)\nUm mandava ajoelhar, o outro mandava o terror (o terror)\nSUGAS e IML, ferro e vermelho\nO que um não derruba, o outro derruba no joelho\nDois impérios, uma só aliança (aliança)\nQuem sobrou de pé viu que o respeito não se cansa (não se cansa)\nEles fizeram todos baixarem a cabeça\nNós fizemos todos caírem, sem pedir promessa\n\n[Verso 2]\nA IML chegou e não pediu reverência\nNão queria joelho, não queria obediência\nNão ia dominar quem já estava rendido\nA gente não aceita o que já foi vencido\nEntramos no spawn e o silêncio pesou\nUm por um caindo, e o chat se calou\nNão teve cerimônia, não teve discurso\nCada rival no chão, cada nome no curso\n\n[Pré-Refrão]\nQuem tava de joelho\nFoi pro chão de vez\nO Império não domina\nEle executa, de uma vez\n\n[Refrão]\nDois impérios, um só servidor (um só)\nUm mandava ajoelhar, o outro mandava o terror (o terror)\nSUGAS e IML, ferro e vermelho\nO que um não derruba, o outro derruba no joelho\nDois impérios, uma só aliança (aliança)\nQuem sobrou de pé viu que o respeito não se cansa (não se cansa)\nEles fizeram todos baixarem a cabeça\nNós fizemos todos caírem, sem pedir promessa\n\n[Beat Switch]\nAí os dois se olharam\n\n[Verso 3]\nDois que mandam se encontram no mesmo chão\nUm que reina há anos, um que veio com a mão\nPoderiam se matar, poderiam guerrear\nMas dois reis que se entendem não precisam lutar\nRyzyoz levantou a mão, o Imperador sorriu\nArmadura quebrada, espada que não partiu\nSem tratado, sem papel, sem assinar nada\nSó um olhar, e a aliança foi selada\n\n[Ponte]\nEu não preciso do seu joelho\nVocê não precisa do meu\nQuem é forte de verdade\nReconhece quem venceu\nUm tapa que quebra tudo\nUma espada que não erra\nJuntos somos o que sobra\nQuando o resto vai pra terra\n\n[Build-up]\nSobe\nSobe\nSobe\n\n[Drop]\nSUGAS! IML!\n\n[Refrão Final]\nDois impérios, um só servidor (um só)\nUm mandava ajoelhar, o outro mandava o terror (o terror)\nSUGAS e IML, ferro e vermelho\nO que um não derruba, o outro derruba no joelho\nDois impérios, uma só aliança (aliança)\nQuem sobrou de pé viu que o respeito não se cansa (não se cansa)\nNinguém mais ajoelha, o trono é dividido\nFerro e vermelho juntos, o servidor está rendido\n\n[Outro]\nUm trono de ferro\nUm trono de sangue\nUma aliança\nE o resto\nDe joelho" },
    { titulo: "O Macrado Vai Chorar", descricao: "Para o LochyXx, que entrou para a staff do servidor em 1º de dezembro.", arquivo: "musicas/o-macrado-vai-chorar.mp3", capa: "thumbs/killer-sugas.jpg", letra: "[Intro]\nAêêê\nO macrado vai chorar\n(Lochy)\nAêêê\nHoje é dia de comemorar\n\n[Verso 1]\nPrimeiro de dezembro, guarda bem essa data\nLochy de crachá e a inveja não disfarça\nAjudante mais, mas já chega com moral\nEntrou pra staff direto pro painel principal\nQuem dizia que não dava tá calado no canto\nVê o nome dele subindo e já cai no pranto\nChegou a mensagem, todo mundo entendeu\nLochy subiu e o macrado se perdeu\n\n[Pré-Refrão]\nEscuta o barulho\nDo choro lá fora\nChegou a hora\nE não vai embora\n\n[Refrão]\nAêêê, o macrado vai chorar (vai chorar)\nLochy na staff, ninguém pode segurar\nAêêê, o macrado vai chorar (vai chorar)\nEle chegou e veio pra ficar\nAêêê, pode espernear (espernear)\nCrachá no peito e o nome no lugar\nAêêê, o macrado vai chorar (vai chorar)\nQuem riu dele agora vai ter que aguentar\n\n[Verso 2]\nNão pediu favor, não precisou de atalho\nChegou no cargo pelo próprio trabalho\nEnquanto uns falavam, ele foi lá e fez\nE agora o macrado chora mais uma vez\nAjudante mais, mas o futuro é maior\nCada degrau que ele sobe, o macrado fica pior\nDe Ajudante a Mod, de Mod pra mais além\nE o macrado chorando sem ajuda de ninguém\n\n[Pré-Refrão]\nEscuta o barulho\nDo choro lá fora\nChegou a hora\nE não vai embora\n\n[Refrão]\nAêêê, o macrado vai chorar (vai chorar)\nLochy na staff, ninguém pode segurar\nAêêê, o macrado vai chorar (vai chorar)\nEle chegou e veio pra ficar\nAêêê, pode espernear (espernear)\nCrachá no peito e o nome no lugar\nAêêê, o macrado vai chorar (vai chorar)\nQuem riu dele agora vai ter que aguentar\n\n[Beat Switch]\nAgora escuta\n\n[Verso 3]\nMacrado, macrado, cadê tua moral?\nFalou demais e agora tá passando mal\nLochy na staff e o crachá no topo\nTu fica no chat chorando igual um bobo\nPrint tá no canal, com data e horário marcado\nQuem duvidou dele hoje tá calado\nRespira, macrado, segura esse pranto\nQue isso é só o começo e tu ainda vai chorar tanto\n\n[Ponte]\nQuem trabalha sobe\nQuem fala fica\nO crachá brilha\nE o macrado se complica\n\n[Build-up]\nChora\nChora\nChora\n\n[Drop]\nLochy.\n\n[Refrão Final]\nAêêê, o macrado vai chorar (vai chorar)\nLochy na staff, ninguém pode segurar\nAêêê, o macrado vai chorar (vai chorar)\nEle chegou e veio pra ficar\nAêêê, pode espernear (espernear)\nCrachá no peito e o nome no lugar\nAêêê, o macrado vai chorar (vai chorar)\nQuem riu dele agora vai ter que aguentar\n\n[Outro]\nAêêê\nO macrado chorou\n(Lochy)\nPrimeiro de dezembro\nO crachá chegou" },
  ],
};
