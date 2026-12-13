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
    { ordem: "3", nome: "Sugas (Clã Aliado)", cor: "#B30000", descricao: "Aliados de confiança extrema, que caminham ao lado do Imperador." },
    { ordem: "4", nome: "Capitães", cor: "#E2531B", descricao: "Os responsáveis pelo clã enquanto os cargos acima estão off. Cada um tem a sua função dentro do Império." },
    { ordem: "5", nome: "Confiáveis", cor: "#00D8D2", descricao: "Os membros preciosos do clã, que têm a confiança de todos os cargos altos." },
    { ordem: "6", nome: "Membros", cor: "#00F8FF", descricao: "A base do Império. Aqui estão desde os mais fortes aos mais fracos, e sem eles o clã não funciona." },
    { ordem: "7", nome: "Recrutas", cor: "#9AA4AE", descricao: "Ainda não são membros oficiais. Estão em período de teste e precisam provar lealdade, atividade e respeito às regras." },
  ],

  Membros: [
    { nick: "Skyzeraaaa", discord: "skyzeraaaa", plataforma: "PC", cargo: "Imperador", frota: "Primeira Frota", funcao: "Comandante", sword: "HT5" },
    { nick: "LunnyZxzz_", discord: "lukezxzz_", plataforma: "PC Bomba", cargo: "Vice-Imperador", frota: "Primeira Frota", funcao: "Membro", sword: "HT5", crystal: "LT4", axe: "LT4", smp: "LT5", netherite_pot: "LT5", mace: "LT5", uhc: "LT5" },
    { nick: "ryzyoz", discord: "ryzyoz", plataforma: "PC", cargo: "Sugas (Clã Aliado)", frota: "Primeira Frota", funcao: "Comandante", sword: "HT5" },
    { nick: "LochyXx", discord: "lochyxx", plataforma: "PC", cargo: "Sugas (Clã Aliado)", frota: "Primeira Frota", funcao: "Membro" },
    { nick: "lenyndocapa", discord: "porque0496", plataforma: "PC", cargo: "Capitães", frota: "Segunda Frota", funcao: "Comandante" },
    { nick: "dark_trind", discord: "darak2_", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "Gatozedo", discord: ".gatozedo", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "DjThomasShelby", discord: "lgtizofx_", plataforma: "Pojav", cargo: "Confiáveis" },
    { nick: "sr_lobodri", discord: "test_feijao", plataforma: "PC", cargo: "Confiáveis", frota: "Terceira Frota", funcao: "Comandante" },
    { nick: "Itz_Castiel", discord: "thzin0008__77972", plataforma: "PC", cargo: "Membros" },
    { nick: "NoobSingularGG", discord: "lekgat4z_45380", plataforma: "PC", cargo: "Recrutas" },
    { nick: "Cekso", discord: "nerier_", plataforma: "PC", cargo: "Recrutas" },
    { nick: "tutab3nd", discord: "natan_59322", plataforma: "PC", cargo: "Recrutas" },
    { nick: "Shark_01", discord: "shark_44.", plataforma: "PC", cargo: "Recrutas" },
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
    { titulo: "Primeiro Killer da IML", evento: "Killer", data: "2026-05-10 19:25", dificuldade: "Fácil", resultado: "Vitória", premio: "Primeira vitória no Killer", descricao: "O Império conquistou a sua primeira vitória no evento Killer. Primeiro de muitos.", print: "killer-1.jpg", membros: "Skyzeraaaa" },
    { titulo: "Ovo do Dragão é da IML", evento: "Pré-evento do End", data: "2026-05-16 18:42", dificuldade: "Intensa", resultado: "Vitória", premio: "Ovo do Dragão conquistado", descricao: "A IML dominou o pré-evento do End e garantiu o Ovo do Dragão.", print: "ovo-dragao.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_, LochyXx, Gatozedo" },
    { titulo: "Os 3 Ovos do Dragão são da IML", evento: "Ovos do Dragão", data: "2026-05-16 18:43", dificuldade: "Insana", resultado: "Vitória", premio: "3 de 3 ovos do dragão", descricao: "A IML agora guarda todos os ovos do dragão do servidor na Sala da Macumba.", print: "tres-ovos.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_" },
    { titulo: "Mais um Killer para a IML", evento: "Killer", data: "2026-06-05 22:12", dificuldade: "Média", resultado: "Vitória", premio: "Vitória na conta XDanwDaniel", descricao: "Skyzeraaaa venceu mais um Killer, dessa vez jogando na conta XDanwDaniel.", print: "killer-2.jpg", membros: "Skyzeraaaa" },
    { titulo: "O Killer mais fácil da história", evento: "Killer", data: "2026-07-12 17:31", dificuldade: "Nenhuma", resultado: "Vitória", premio: "Vitória sem esforço", descricao: "A IML venceu mais um Killer, e dessa vez nem precisou suar.", print: "killer-3.jpg", membros: "Skyzeraaaa, ryzyoz, LunnyZxzz_" },
    { titulo: "O Vice-Imperador vence o Killer", evento: "Killer", data: "2026-07-12 20:56", dificuldade: "Difícil", resultado: "Vitória", premio: "Vitória do Vice-Imperador", descricao: "Nosso Vice-Imperador venceu mais um Killer para a IML, na conta LunnyZxzz_, e provou que nem precisa de skill pra ganhar.", print: "killer-lunny.jpg", membros: "LunnyZxzz_" },
    { titulo: "Mais um Killer para a aliança", evento: "Killer", data: "2026-07-19 15:28", dificuldade: "Média", resultado: "Vitória", premio: "Vitória da aliança IML e Sugas", descricao: "Sugas venceu mais um Killer, na conta LochyXxx, e somou mais uma vitória para a conta da aliança.", print: "killer-sugas.jpg", membros: "LochyXx" },
    { titulo: "IML campeã da Guerra", evento: "Guerra", data: "2026-10-11 16:10", dificuldade: "Média", resultado: "Vitória", premio: "Vitória confirmada após revisão", descricao: "Bots HT0 em cima dos nossos membros. Vitória invalidada pelo dono. Revertida pela sub-dona imparcial.", print: "guerra-1.jpg", membros: "PolloArtc" },
    { titulo: "Killer vencido pela IML", evento: "Killer", data: "2026-10-15 23:15", dificuldade: "Tutorial", resultado: "Vitória", premio: "Vitória após 2 horas de perseguição", descricao: "2 horas de perseguição. O rival correu, o Império não parou. Vitória entregue a lenyndocapa.", print: "killer-lenyn.jpg", membros: "lenyndocapa" },
    { titulo: "O End é da IML", evento: "Evento do End", data: "2026-12-06 18:26", dificuldade: "Nenhuma", resultado: "Vitória", premio: "Time rival eliminado e 4º Ovo do Dragão", descricao: "A IML eliminou todos os membros rivais no evento do End e conquistou o seu quarto Ovo do Dragão. Só dois rivais sobraram, porque abandonaram o próprio time e deixaram os companheiros morrerem para nós.", print: "end-massacre.jpg", membros: "Skyzeraaaa, LunnyZxzz_, LochyXx, lenyndocapa, dark_trind, Gatozedo, DjThomasShelby, sr_lobodri, NoobSingularGG, Cekso, Shark_01" },
  ],

  Mods: [
    { nome: "SkyLib", versao: "1.20.0", descricao: "A biblioteca principal dos mods. Tem o menu único onde ficam as opções de cada mod, com cores e temas que você pode mudar. Tecla padrão: Shift direito.", requisitos: "Nenhum", arquivo: "" },
    { nome: "Custom Hitboxes", versao: "3.0.2", descricao: "Mostra as hitboxes dos jogadores com cores e deixa você criar times pelo menu ou por comando. Fica fácil ver quem é aliado e quem é inimigo.", requisitos: "WalksyLib 2.0.2 ou mais novo", arquivo: "" },
    { nome: "Team Colors", versao: "2.3.1", descricao: "Pinta a armadura e os nomes no chat com a cor exata do time no Custom Hitboxes.", requisitos: "Custom Hitboxes e WalksyLib 2.0.2 ou mais novo", arquivo: "" },
    { nome: "Player Health & Armor Indicator", versao: "2.5.0", descricao: "Mostra em cima dos outros jogadores os corações (até 20, mais 10 de absorção).", requisitos: "SkyLib", arquivo: "" },
    { nome: "Hand Config", versao: "3.1.0", descricao: "Liga e desliga a animação de balançar a mão e o balanço da mão ao mexer a câmera. Teclas K e L.", requisitos: "SkyLib", arquivo: "" },
    { nome: "Clean Menus", versao: "2.1.0", descricao: "Tira o borrão e o escurecido do fundo dos menus: inventário, baús e menu de pausa.", requisitos: "SkyLib", arquivo: "" },
  ],

  // Músicas: arquivo é o nome do .mp3 no GitHub (dentro da pasta musicas).
  Musicas: [
    { titulo: "Império Vermelho", descricao: "O hino da IML.", arquivo: "musicas/imperio-vermelho.mp3", capa: "banner2.jpg" },
  ],
};
