// Textos do site em português. en.ts segue o mesmo formato (o tipo Content obriga).
// Preço nunca aparece no site: é combinado no WhatsApp e fechado em contrato.

export const WHATSAPP = "5518997935436";

// Contatos profissionais nos cartões de co-fundador e no rodapé (iguais nos dois idiomas).
export const WILLIAM_LINKS = [
  { net: "Instagram", text: "@williammoreiradiias", href: "https://www.instagram.com/williammoreiradiias/" },
  { net: "WhatsApp", text: "(18) 99793-5436", href: "https://wa.me/5518997935436" },
];
export const JEAN_LINKS = [
  { net: "Instagram", text: "@77mdiasdev", href: "https://www.instagram.com/77mdiasdev/" },
  { net: "WhatsApp", text: "(18) 99816-8225", href: "https://wa.me/5518998168225" },
];

export const pt = {
  meta: {
    lang: "pt-BR",
    path: "/",
    ogLocale: "pt_BR",
    ogImage: "/preview-pt.jpg",
    ogImageAlt: "Nexa, Sistemas e App: sistemas, apps, automação, IA, sites e integrações. Conectamos tecnologia, processos e resultados.",
    title: "Criação de sistemas e sites em Presidente Prudente | Nexa",
    description:
      "Empresa de software em Presidente Prudente/SP: sistemas sob medida, apps, sites, automação com IA e integrações. Fale direto com quem constrói, no WhatsApp.",
  },
  nav: {
    skip: "Pular para o conteúdo",
    label: "Principal",
    items: [
      { href: "#servicos", label: "Serviços" },
      { href: "#projetos", label: "Projetos" },
      { href: "#processo", label: "Processo" },
      { href: "#quem-somos", label: "Quem somos" },
    ],
    whatsapp: "WhatsApp",
    lang: { href: "/en", short: "EN", hrefLang: "en", label: "Read this page in English" },
  },
  whatsappText: "Oi, Nexa! Quero conversar sobre um sistema para a minha empresa.",
  hero: {
    status: "atendendo agora · Presidente Prudente/SP",
    title: ["Do problema", "à solução", "em sistema."],
    keyword: "sob medida",
    lead:
      "A Nexa cria sistemas, apps, automações e sites para pequenas e médias empresas. A gente entende como o seu negócio funciona hoje e constrói a tecnologia em volta disso, sem você precisar falar \"tecniquês\".",
    ctaPrimary: "Quero conversar no WhatsApp",
    ctaSecondary: "Ver projetos",
    diagram: "Ilustração: o seu negócio ligado ao sistema certo pela Nexa",
    from: { tag: "seu-negocio.node", title: "Planilha, caderno e mensagem perdida" },
    to: { tag: "sistema.node", title: "Tudo num lugar, rodando sozinho" },
  },
  marquee: {
    items: ["sistemas sob medida", "apps", "automação com IA", "sites → whatsapp", "integrações", "dashboards"],
    sr: "O que a gente constrói: sistemas sob medida, apps, automação com IA, sites que levam ao WhatsApp, integrações e dashboards.",
  },
  services: {
    label: "serviços",
    title: ["O que a gente", "constrói."],
    lead:
      "Seis tipos de entrega e um jeito de trabalhar: entender o problema primeiro e construir só o que resolve. Abra um serviço para ver o que entra.",
    items: [
      {
        tag: "sistema.flow",
        title: "Sistemas sob medida",
        text: "Cadastro, agenda, cobrança, estoque ou controle de processos: o sistema do jeito que a sua empresa já trabalha, com acesso por perfil (dono, equipe, cliente) e funcionando no celular.",
      },
      {
        tag: "app.flow",
        title: "Apps",
        text: "App no celular para os seus clientes ou para a equipe na rua: pedidos, fotos, assinaturas e avisos, instalado direto do navegador ou pelas lojas.",
      },
      {
        tag: "auto.flow",
        title: "Automação",
        text: "Tarefas que alguém faz à mão todo dia passam a rodar sozinhas: lembrete de pagamento, confirmação de horário, relatório do mês, dados copiados entre planilhas e sistemas.",
      },
      {
        tag: "ia.flow",
        title: "Inteligência artificial",
        text: "Atendimento no WhatsApp que tira dúvidas e agenda, leitura de documentos e fotos, resumo de conversas e análise dos seus dados brutos para virar decisão.",
      },
      {
        tag: "site.flow",
        title: "Sites e landing pages",
        text: "Página que explica o que você vende e leva o cliente direto para o seu WhatsApp. Rápida no celular, achável no Google e com o seu domínio.",
      },
      {
        tag: "api.flow",
        title: "Integrações",
        text: "A gente liga o que você já usa: WhatsApp, pagamentos (Pix, cartão, boleto), planilhas, e-mail e outros sistemas, para nenhum dado ser digitado duas vezes.",
      },
    ],
    support: "Depois da entrega: suporte e manutenção mensal, combinados na conversa.",
  },
  projects: {
    label: "projetos",
    title: ["Sistemas", "no ar."],
    lead: "Três produtos construídos do zero pela Nexa. Abra e veja cada um de verdade.",
    hint: "role para ver",
    items: [
      {
        slug: "autogiro",
        name: "AutoGiro",
        tag: "autogiro.wdias.tech",
        kind: "Para lojas de carros seminovos",
        text: "O dono da garagem cadastra o carro pelo celular em cerca de um minuto e manda ao cliente um link com fotos, preço e dados. O cliente chama no WhatsApp ou pede a simulação de financiamento anexando a CNH.",
        bullets: ["Vitrine online do estoque", "Contato direto pelo WhatsApp", "Pedido de financiamento com a CNH", "Assinatura mensal com teste grátis"],
        url: "https://autogiro.wdias.tech",
        link: "Abrir o AutoGiro",
        img: "/projetos/autogiro.webp",
        imgMobile: "/projetos/autogiro-celular.webp",
        alt: "Página inicial do AutoGiro: seus carros na internet, com um link só.",
      },
      {
        slug: "central",
        name: "Central do Correspondente",
        tag: "central-correspondente.wdias.tech",
        kind: "Para correspondentes bancários",
        text: "Controle do financiamento habitacional do cadastro ao cartório: cobrança diária pelo WhatsApp, checklist de documentos por cliente, portal do corretor e VGV com taxa congelada.",
        bullets: ["10 etapas, do cadastro ao registro", "12 documentos por cliente", "Cobrança diária pelo WhatsApp", "Portal para os corretores"],
        url: "https://central-correspondente.wdias.tech",
        link: "Abrir a Central",
        img: "/projetos/central.webp",
        imgMobile: "/projetos/central-celular.webp",
        alt: "Painel da Central do Correspondente com dados de exemplo: clientes parados, cobranças do dia e documentos faltando.",
      },
      {
        slug: "atrio",
        name: "Átrio",
        tag: "atrio.wdias.tech",
        kind: "Atendimento imobiliário com IA",
        text: "A Sofia, atendente virtual, responde no WhatsApp oficial da imobiliária quem procura imóvel, a qualquer hora. Ela entende o que a pessoa quer, classifica o lead, marca a visita na agenda do corretor e passa a conversa adiante quando é hora de gente.",
        bullets: ["Resposta 24 horas no WhatsApp", "Qualificação em conversa natural", "Visita marcada no Google Agenda", "Lead quente direto para o corretor"],
        url: "https://atrio.wdias.tech",
        link: "Conhecer o Átrio",
        img: "/projetos/atrio.webp",
        imgMobile: "/projetos/atrio-celular.webp",
        alt: "Página do Átrio: atendente virtual com IA para imobiliárias no WhatsApp.",
      },
    ],
  },
  process: {
    label: "processo",
    title: ["Do primeiro oi", "ao sistema no ar."],
    lead: "Tudo acontece numa conversa de WhatsApp. Você fala com quem decide e com quem constrói, sem central de atendimento no meio.",
    chat: "nexa × sua-empresa",
    messages: [
      { from: "client", who: "", text: "Oi! Hoje controlo tudo em planilha e sempre esqueço de cobrar alguém." },
      { from: "william", who: "WILLIAM · NEGÓCIOS", text: "Bora entender como funciona hoje? Me mostra a planilha e me conta quem usa." },
      { from: "william", who: "WILLIAM · NEGÓCIOS", text: "Proposta pronta: o que entra, prazo e valor. Fechou? Vai para contrato." },
      { from: "jean", who: "JEAN · 77MDIASDEV", text: "Primeira prévia no ar. Testa no celular e me fala o que mudar." },
      { from: "jean", who: "JEAN · 77MDIASDEV", text: "Sistema publicado ✅ Cobrança automática ligada. Seguimos no suporte mensal." },
    ],
    steps: [
      { n: "01", title: "Conversa", text: "O William entende o problema, quem usa e o que já existe." },
      { n: "02", title: "Proposta e contrato", text: "Escopo, prazo e valor por escrito, do tamanho da sua empresa." },
      { n: "03", title: "Construção com prévias", text: "O Jean constrói e manda prévias para você testar no celular antes de ficar pronto." },
      { n: "04", title: "Entrega e suporte", text: "Sistema no ar com o seu domínio, e suporte e manutenção mensal." },
    ],
  },
  about: {
    label: "quem somos",
    title: ["Dois irmãos,", "duas pontas."],
    lead: "A Nexa junta as duas pontas que todo projeto precisa: quem entende o negócio e quem escreve o código. Você fala com os dois.",
    wire: "negocio.node ⟷ codigo.node",
    people: [
      {
        name: "William",
        role: "CO-FUNDADOR · NEGÓCIOS",
        text: "É com ele que a conversa começa. Escuta o que trava o seu dia a dia, transforma em uma proposta clara, com prazo e valor, e acompanha você até a entrega.",
        links: WILLIAM_LINKS,
        img: "/socios/william.jpg",
        alt: "William, de terno azul-marinho e braços cruzados, num escritório",
        width: 680,
        height: 906,
      },
      {
        name: "Jean",
        role: "CO-FUNDADOR · FORWARD DEPLOYED ENGINEER · AI ENGINEER",
        text: "Trabalha perto de quem usa: entende a rotina da empresa, constrói o sistema, coloca a IA para trabalhar dentro dele e acompanha depois da entrega.",
        links: JEAN_LINKS,
        img: "/socios/jean.jpg",
        alt: "Jean, de terno azul-marinho e camisa branca, em fundo claro",
        width: 900,
        height: 1200,
      },
    ],
  },
  why: {
    label: "por que a nexa",
    title: ["Fala com quem", "constrói."],
    old: "Agência grande",
    new: "Nexa",
    rows: [
      { old: "Você fala com um atendente que repassa o pedido", new: "Você fala direto com quem decide e com quem programa" },
      { old: "Pacote fechado, com o que você não precisa", new: "Só o que resolve o seu problema, feito sob medida" },
      { old: "Chamado por e-mail e fila de espera", new: "Conversa no WhatsApp, sem fila de chamado" },
      { old: "Preço de tabela pensado para empresa grande", new: "Valor combinado na conversa, do tamanho do seu negócio" },
      { old: "Entregou, sumiu", new: "Suporte e manutenção mensal depois da entrega" },
    ],
  },
  faq: {
    label: "perguntas",
    title: ["Antes de", "chamar."],
    items: [
      {
        q: "Quanto custa?",
        a: "Depende do que você precisa. A gente entende o problema na conversa, monta uma proposta com escopo, prazo e valor e fecha em contrato. Não existe tabela: o preço é do tamanho da sua empresa.",
      },
      {
        q: "Quanto tempo leva?",
        a: "Depende do tamanho do que vai ser construído. O prazo vem escrito na proposta, e você acompanha por prévias desde as primeiras semanas.",
      },
      {
        q: "Preciso entender de tecnologia?",
        a: "Não. Você explica como o seu negócio funciona; a parte técnica é com a gente. As prévias você testa no seu próprio celular.",
      },
      {
        q: "Vocês atendem fora de Presidente Prudente?",
        a: "Sim. A conversa é pelo WhatsApp e por chamada de vídeo, então dá para atender empresas de qualquer cidade.",
      },
      {
        q: "E depois que o sistema fica pronto?",
        a: "Ele fica no ar com o seu domínio. O suporte e a manutenção são mensais: correções, ajustes e pequenas melhorias, com valor combinado.",
      },
    ],
  },
  agent: {
    label: "produto",
    title: ["Átrio,", "o atendente imobiliário."],
    text: "Assistente virtual com inteligência artificial que atende pelo WhatsApp os interessados em comprar ou alugar um imóvel: a Sofia entende o que a pessoa procura, faz as perguntas de qualificação e agenda a visita com o corretor. A Nexa fornece e opera a tecnologia; o atendimento comercial é da imobiliária parceira.",
    link: "Como tratamos os dados no atendimento",
  },
  cta: {
    title: ["Bora ligar o", "seu negócio?"],
    lead: "Conta o problema numa mensagem. A gente responde e marca uma conversa.",
    button: "Chamar a Nexa no WhatsApp",
  },
  footer: {
    claim: "Conectamos tecnologia, processos e resultados.",
    signature: "Sistemas e App",
    city: "Presidente Prudente/SP",
    rights: "© 2026 Nexa",
    privacy: "Política de Privacidade",
    terms: "Termos de Uso",
    deploy: "deploy",
    live: "no ar",
  },
};

export type Content = typeof pt;

export function whatsappUrl(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}
