/* =========================================================
   Gold Protection — catálogo e configuração
   Todos os textos, preços e especificações abaixo foram
   tirados da loja atual (goldprotection.com.br).
   Para mudar preço, foto ou texto, edite só este arquivo.
   ========================================================= */

const CONFIG = {
  // WhatsApp usado em todos os botões (formato internacional, só números)
  whatsapp: '5571984287426',
  whatsappLabel: '(71) 98428-7426',
  email: 'contato@goldprotection.com.br',
  instagram: 'https://instagram.com/goldprotection',
  instagramHandle: '@goldprotection',
  facebook: 'https://facebook.com/GoldProtectionofc',
  youtube: 'https://youtube.com/@goldprotection',
  address: 'Av. Luiz Viana Filho, 13223 · Hangar Business, Torre 5, Sala 11 · Salvador, BA · CEP 41500-300',
  company: 'GOLDPROTECTION TECNOLOGIA E COMUNICAÇÃO · CNPJ 22.952.687/0001-06',
  storeUrl: 'https://www.goldprotection.com.br',
  // Se tiver um endpoint de e-mail marketing (RD, Mailchimp, etc.), coloque aqui.
  // Vazio = o cadastro abre uma conversa no WhatsApp.
  newsletterEndpoint: '',
  logo: 'https://cdn.awsli.com.br/400x300/748/748318/logo/selogold--3--1shlnc87sw.png'
};

const IMG = (path, size = 800) => `https://cdn.awsli.com.br/${size}x${size}/748/748318/produto/${path}`;

/* Categorias de consumidor final (B2C) */
const CATEGORIES = [
  { id: 'cabos', name: 'Cabos', blurb: 'Fio trançado, metal e chip original.' },
  { id: 'carregadores', name: 'Carregadores', blurb: 'Carga rápida PD e QC 3.0.' },
  { id: 'energia', name: 'Energia portátil', blurb: 'Bateria magnética sem fio.' },
  { id: 'smart-home', name: 'Smart Home', blurb: 'Segurança com um toque.' },
  { id: 'lifestyle', name: 'Lifestyle', blurb: 'Vista a marca.' },
  { id: 'instalacao', name: 'Instalação', blurb: 'Insumos para quem aplica película.' }
];

/* Linhas de cabo: informações que valem para a linha inteira */
const CABLE_LINES = {
  ultrapro: {
    name: 'UltraPro',
    tag: 'Séries Premium',
    story: 'Produzida em fio trançado + metal, a linha UltraPro oferece resistência máxima e durabilidade, com 24 meses de garantia.',
    material: 'Fio trançado + metal',
    warranty: '24 meses'
  },
  ultraline: {
    name: 'Ultraline',
    tag: 'Séries Premium',
    story: 'Fio trançado e metal garantem resistência e durabilidade, com tecnologia 2.4A para carregamento rápido e eficiente.',
    material: 'Fio trançado + metal',
    warranty: '24 meses'
  },
  energy: {
    name: 'Energy',
    tag: 'Séries Premium',
    story: 'Produzido em TPE avançado com tecnologia PowerLine: carregamento rápido e estável, combinando estilo e funcionalidade.',
    material: 'TPE avançado original · Super Soft PowerLine',
    warranty: '18 meses'
  },
  flexpower: {
    name: 'Flex Power',
    tag: 'Séries Premium',
    story: 'Desenvolvido em TPE avançado original, é sinônimo de durabilidade e flexibilidade, com carregamento eficiente em todos os momentos.',
    material: 'TPE avançado original',
    warranty: '15 meses'
  }
};

const CABLE_NOTE = 'Existem 3 tipos de entrada: Micro USB (V8), Tipo-C e Lightning. Verifique a entrada do seu aparelho antes de comprar o cabo — Lightning é usado somente pelos iPhones até o iPhone 14.';

const PRODUCTS = [
  /* ---------- Energia ---------- */
  {
    id: 'maglight',
    name: 'MagLight',
    sub: 'Power bank magnético wireless · 5.000 mAh',
    cat: 'energia',
    price: 389.99,
    imgs: ['207333682/magligth-001-ugjext.jpg'],
    url: '/magligth-power-bank-magnetico',
    highlights: [
      'Carregamento sem fio de até 15 W',
      'Auto recarga veloz PD 20W via USB-C',
      'Super slim: 19 mm e 200 g',
      'Aviso luminoso inteligente'
    ],
    specs: [
      ['Capacidade', '5.000 mAh'],
      ['Entrada', '5V-3A, 9V-2A (USB-C)'],
      ['Saída USB-C', '5V-3A, 9V-2,2A, 12V-1,5A · PD 20W'],
      ['Saída sem fio', '15 W / 10 W / 7,5 W / 5 W'],
      ['Bateria', 'Polímero de lítio · mais de 400 ciclos'],
      ['Dimensões', '101 × 66,5 × 19 mm'],
      ['Peso', '200 g'],
      ['Material', 'PC + ABS']
    ]
  },

  /* ---------- Carregadores ---------- */
  {
    id: 'superfast-20w',
    name: 'Carregador SuperFast 2 em 1',
    sub: 'PD 20W + QC 3.0',
    cat: 'carregadores',
    price: 139.90,
    featured: 2,
    imgs: [
      '278796127/da363d95-f59b-47d1-b167-f13d425cd73e-p1x8p0vmzb.JPG',
      '278796127/photo-2024-06-28-12-34-47-2-xq6upbmzbt.jpg',
      '278796127/photo-2024-06-28-12-34-47-25yd61jn3o.jpg'
    ],
    url: '/carregador-2em1-qc3-pd20w-super-fast-gold-protection',
    story: 'Carregamento rápido e seguro para uma variedade de dispositivos. Com tecnologia PD 20W e compatibilidade QC 3.0, carrega até quatro vezes mais rápido que carregadores convencionais.',
    highlights: [
      'Até 4× mais rápido que carregadores convencionais',
      'PD 20W e QC 3.0 no mesmo carregador',
      'Proteção contra sobretensão de entrada e saída',
      'Compacto para casa, escritório e viagem'
    ],
    specs: [
      ['Modelo', 'SuperFast'],
      ['Saída', 'QC 3.0 + PD · 5V/3A · 9V/2,2A · 12V/1,66A'],
      ['Potência', '20 W'],
      ['Proteções', 'Tensão de entrada e de saída']
    ]
  },

  /* ---------- Cabos ---------- */
  {
    id: 'ultrapro-60w-cc', line: 'ultrapro', cat: 'cabos', featured: 1,
    name: 'Cabo UltraPro PD 60W', sub: 'USB-C para USB-C · 1,2 m', connector: 'USB-C → USB-C',
    price: 105.60,
    imgs: [
      '278670654/ec647da3-9170-4326-b48f-336a8ff4c90d-y8420aa5cn.JPG',
      '278670654/2e5eb8a7-92cb-41a5-9797-5d732fe003e2-cuh9i2ispv.JPG',
      '278670654/2fc6ce87-be74-4932-9b3a-9610880fb2e1-klauhgzvl6.JPG'
    ],
    url: '/cabo-ultrapro-pd-60-w-tipo-c-tipo-c-gold-protection',
    specs: [['Saída', 'Tipo-C / Tipo-C'], ['Potência', 'PD 60 W'], ['Comprimento', '1,2 m'], ['Cor', 'Preto'], ['Chip original', 'Sim'], ['Função', 'Carga e transmissão de dados']]
  },
  {
    id: 'ultrapro-27w-cl', line: 'ultrapro', cat: 'cabos',
    name: 'Cabo UltraPro PD 27W', sub: 'USB-C para Lightning · 1,2 m', connector: 'USB-C → Lightning',
    price: 119.90,
    imgs: ['278677100/6b288d8d-6bd9-41d1-8878-a64bcdb86a18-e34ma9qihi.JPG'],
    url: '/ia0ykjf6o-cabo-ultrapro-pd-60-w-tipo-c-tipo-c-gold-protection',
    specs: [['Saída', 'Tipo-C / Lightning (iPhone)'], ['Potência', 'PD 27 W'], ['Comprimento', '1,2 m'], ['Cor', 'Preto'], ['Chip original', 'Sim'], ['Função', 'Carga e transmissão de dados']]
  },
  {
    id: 'energy-60w-cc', line: 'energy', cat: 'cabos',
    name: 'Cabo Energy PD 60W', sub: 'USB-C para USB-C · Super Soft', connector: 'USB-C → USB-C',
    price: 72.90,
    imgs: ['278721506/8314a1f6-c3e6-4148-b122-47542b3cf3ab-7klpy61kcz.JPG'],
    url: '/yvd33my6t-cabo-energy-pd-20w-super-soft-powerline-tipo-c-iphone-gold-protection',
    specs: [['Saída', 'Tipo-C / Tipo-C'], ['Potência', 'PD 60 W'], ['Comprimento', '1,2 m'], ['Chip original', 'Sim']]
  },
  {
    id: 'energy-20w-cl', line: 'energy', cat: 'cabos', featured: 4,
    name: 'Cabo Energy PD 20W', sub: 'USB-C para Lightning · Super Soft', connector: 'USB-C → Lightning',
    price: 81.90,
    imgs: ['278683522/05d9d255-a798-429c-a8a5-d60e839e45b1-dkknmqsf61.JPG'],
    url: '/cabo-energy-pd-20w-super-soft-powerline-tipo-c-iphone-gold-protection',
    specs: [['Saída', 'Tipo-C / Lightning (iPhone)'], ['Potência', 'PD 20 W'], ['Comprimento', '1,2 m'], ['Cores', 'Branco / Preto'], ['Chip original', 'Sim']]
  },
  {
    id: 'ultraline-al', line: 'ultraline', cat: 'cabos',
    name: 'Cabo Ultraline', sub: 'USB-A para Lightning · trançado + metal', connector: 'USB-A → Lightning',
    price: 84.70,
    imgs: ['278488542/bc6760b1-dda9-42af-b8be-5c551659ea57-xq3mjwj5kn.JPG'],
    url: '/45ktco1ls-cabo-ultraline-fio-trancado-metal-usb-a-tipo-c-gold-protection',
    specs: [['Saída', 'USB-A / Lightning (iPhone)'], ['Corrente', '2.4A'], ['Comprimento', '1,2 m'], ['Cor', 'Preto'], ['Chip original', 'Sim']]
  },
  {
    id: 'ultraline-ac', line: 'ultraline', cat: 'cabos',
    name: 'Cabo Ultraline', sub: 'USB-A para USB-C · trançado + metal', connector: 'USB-A → USB-C',
    price: 79.50,
    imgs: ['278488152/b2357e49-bf08-4f5e-a81b-aac30be59ec0-4arxly08et.JPG'],
    url: '/cabo-ultraline-fio-trancado-metal-usb-a-tipo-c-gold-protection',
    specs: [['Saída', 'USB-A / Tipo-C'], ['Corrente', '2.4A'], ['Comprimento', '1,2 m'], ['Cor', 'Preto'], ['Chip original', 'Sim'], ['Função', 'Carga e transmissão de dados']]
  },
  {
    id: 'flexpower-al', line: 'flexpower', cat: 'cabos', featured: 3,
    name: 'Cabo Flex Power', sub: 'USB-A para Lightning · Fast Charging', connector: 'USB-A → Lightning',
    price: 69.99,
    imgs: ['278707233/457825db-9d89-4ef6-8112-92a916bec3c3-4zw4sysyzk.JPG'],
    url: '/u51bjpzi7-cabo-flex-power-fast-charging-usb-a-tipo-c-gold-protection-2024-06-28-10-45-46',
    specs: [['Saída', 'USB-A / Lightning (iPhone)'], ['Comprimento', '1,2 m'], ['Cores', 'Branco / Preto']]
  },
  {
    id: 'flexpower-ac', line: 'flexpower', cat: 'cabos',
    name: 'Cabo Flex Power', sub: 'USB-A para USB-C · Fast Charging', connector: 'USB-A → USB-C',
    price: 63.90,
    imgs: ['278462659/b74316fb-830f-4922-8e02-64c21dc62725-yfwgv89rv4.JPG'],
    url: '/cabo-flex-power-fast-charging-usb-a-tipo-c-gold-protection',
    specs: [['Saída', 'USB-A / Tipo-C'], ['Corrente', '3.1A'], ['Comprimento', '1,2 m'], ['Cores', 'Branco / Preto']]
  },

  /* ---------- Smart Home ---------- */
  {
    id: 'cadeado-biometrico',
    name: 'Cadeado Digital Biométrico',
    sub: 'Preto · desbloqueio por impressão digital',
    cat: 'smart-home',
    price: 169.90,
    imgs: ['202445081/cadeado-black001-7d5f9bad0a.jpg'],
    url: '/yd9vhwg7g-cadeado-digital-biometrico-prata',
    story: 'A sua chave é o seu dedo. Seguro e confiável, desbloqueia com um toque.',
    highlights: [
      'Leitura de digital em 360° e desbloqueio em 1 segundo',
      'Armazena até 10 impressões digitais',
      'Corpo em liga de zinco e gancho em aço inoxidável',
      'Indicador LED e alerta de bateria fraca'
    ],
    specs: [['Desbloqueio', 'Impressão digital 360°'], ['Digitais', 'Até 10'], ['Corpo', 'Liga de zinco'], ['Gancho', 'Aço inoxidável'], ['Indicador', 'LED vermelho e azul']]
  },

  /* ---------- Lifestyle ---------- */
  {
    id: 'camisa-oficial',
    name: 'Camisa Oficial',
    sub: 'Gold Protection',
    cat: 'lifestyle',
    price: 29.90,
    imgs: ['315613085/618d60cd-6162-4336-8ad2-76a0f177c6cd-10cz69vmi1.jpg'],
    url: '/camisa-oficial-gold-protection',
    specs: []
  },
  {
    id: 'camisa-revendedor',
    name: 'Camisa Revendedor Oficial',
    sub: 'Para a equipe da sua loja',
    cat: 'lifestyle',
    price: 25.00,
    oldPrice: 40.00,
    imgs: ['313942085/5752c19d-102a-45d0-92f4-548385750d4f-2-vwgtgy328c.jpg'],
    url: '/camisa-revendedor-oficial',
    specs: []
  },

  /* ---------- Instalação (insumos) ---------- */
  {
    id: 'agulha', name: 'Agulha para Máquina de Película', sub: '1 unidade', cat: 'instalacao', price: 79.90,
    imgs: ['222927985/captura-de-tela-2023-06-29-a-s-15-57-28-1jv33pvhg6.png'],
    url: '/1k9wvecbw-agulha-para-maquina-de-pelicula-3-unidades', specs: []
  },
  {
    id: 'agulha-3', name: 'Agulha para Máquina de Película', sub: 'Kit com 3 unidades', cat: 'instalacao', price: 199.99,
    imgs: ['221914334/img_2996-cvhlien90u.PNG'],
    url: '/agulha-para-maquina-de-pelicula-3-unidades', specs: []
  },
  {
    id: 'suporte-lamina', name: 'Suporte de Lâmina', sub: 'Para máquinas de películas', cat: 'instalacao', price: 159.90,
    imgs: ['221842772b535ddd6dd.jpg'],
    url: '/produto/knife-lamina.html', specs: []
  },
  {
    id: 'tapete', name: 'Tapete para Instalação de Filme', sub: 'Bancada limpa e protegida', cat: 'instalacao', price: 49.90,
    imgs: ['2229269043181f477f4.jpg'],
    url: '/produto/tapete-para-instalacao-de-filme.html', specs: []
  },
  {
    id: 'espatula-g', name: 'Espátula G', sub: 'Aplicação de película', cat: 'instalacao', price: 19.99,
    imgs: ['198439362/whatsapp-image-2023-01-18-at-16.27.02-216e25f729.jpg'],
    url: '/espatula-g', specs: []
  },
  {
    id: 'espatula-p', name: 'Espátula P', sub: 'Aplicação de película', cat: 'instalacao', price: 14.99,
    imgs: ['198437254/whatsapp-image-2023-01-18-at-16.27.02-2c2085acca.jpg'],
    url: '/espatula-p', specs: []
  }
];

/* Linha de filmes de blindagem (vendidos em caixa para lojistas) */
const FILMS = [
  {
    id: 'ultra-hd', name: 'Ultra HD', promise: 'Transparência máxima',
    text: '99% de transparência, 100% TPU Soft com nanotecnologia, mantendo o toque original da tela.',
    tags: ['99% transparente', 'Toque original', 'TPU Soft'],
    box: 'Caixa com 50 unidades', img: '196094270/hd-2001-522ce958ac.jpg', url: '/filme-de-blindagem-ultra-hd'
  },
  {
    id: 'fosca', name: 'Fosca', promise: 'Anti-reflexo, feita para gamers',
    text: 'TPU Soft com nanotecnologia, revestimento oleofóbico e função anti-reflexo.',
    tags: ['Anti-reflexo', 'Oleofóbica', 'Gamer'],
    box: 'Caixa com 50 unidades', img: '196322091/fosco001-09457e7fd3.jpg', url: '/ngct7g62g-cx-filme-de-blindagem-gold-protection-ultra-hd'
  },
  {
    id: 'privacidade', name: 'Privacidade', promise: 'Ninguém lê a sua tela',
    text: '100% TPU Soft Premium que bloqueia visualizações laterais, com revestimento oleofóbico.',
    tags: ['Bloqueio lateral', 'Oleofóbica', 'TPU Premium'],
    box: 'Caixa com 20 unidades', img: '196334578/privacidade001-94081c9d3f.jpg', url: '/mthx933ht-cx-filme-de-blindagem-gold-protection-fosco'
  },
  {
    id: 'uv-nano', name: 'UV Nano Diamond', promise: 'Linha UV de alta resistência',
    text: 'Filme de blindagem da linha UV Nano Diamond, com nível de blindagem de alta resistência.',
    tags: ['UV', 'Nano', 'Alta resistência'],
    box: 'Caixa com 20 unidades', img: '201241202/uv001-76d973c284.jpg', url: '/cx-filme-uv-nano-gold-protection'
  },
  {
    id: 'aurora', name: 'Aurora', promise: 'A edição Aurora da linha Nano Kevlar',
    text: 'Filme de blindagem Nano Kevlar da linha Aurora, com nível de blindagem de alta resistência.',
    tags: ['Aurora', 'Nano Kevlar', 'Alta resistência'],
    box: 'Caixa com 25 unidades', img: '201244890/aurora001-40edd61f3f.jpg', url: '/cx-filme-aurora-gold-protection'
  },
  {
    id: 'tablet', name: 'Nano Kevlar Ultra HD Tablet', promise: 'Para telas grandes',
    text: 'Filme de blindagem Nano Kevlar Ultra HD em tamanho para tablets.',
    tags: ['Tablet', 'Ultra HD'],
    box: 'Pack com 10 unidades', img: '221842818/-nanotablet--001-ya6nif0j3c.png', url: '/produto/filme-de-blindagem-nano-kevlar-ultra-hd-tablet-pack-10pcs.html'
  }
];

const MACHINES = [
  { id: 'maquina-preta', name: 'Máquina de Blindagem Preta', img: '221856555/img_2663-f5o3kf1hmu.jpg', url: '/981ort1ab-maquina-de-peliculas-de-blindagem' },
  { id: 'maquina-branca', name: 'Máquina de Blindagem Branca', img: '201089996/maquina001-544d16b08a.jpg', url: '/maquina-de-blindagem' }
];

const MACHINE_SPECS = [
  ['Sistema', 'Android 8.1 · Wi-Fi 5G / 2.4G'],
  ['Tela', '5,5" HD · 1920 × 1080'],
  ['Controlador', 'CPU ARM 32 de alto desempenho'],
  ['Barra de pressão', '4 camadas · eixo integrado'],
  ['Largura máx. de corte', '208 mm'],
  ['Precisão de corte', '0,02 mm'],
  ['Energia', 'AC 110 V / 220 V · 50~60 Hz'],
  ['Tamanho', '51 × 22 × 18,5 cm'],
  ['Peso', '7,8 kg']
];

const MACHINE_INCLUDES = ['2 agulhas de corte', '1 cabo de energia', '5 kits de instalação de película', 'Tapete de apoio'];

const TESTIMONIALS = [
  { name: 'Felipe Garcia', city: 'Aracaju / SE', text: 'O Power Bank Maglight é muito top. A entrega foi super rápida e a atendente muito atenciosa. Empresa top, parabéns!', b2b: false },
  { name: 'Barbara Alves', city: 'Salvador / BA', text: 'Comprei o Cabo FlexPower para o meu iPhone. Carrega muito rápido.', b2b: false },
  { name: 'Kátia Grimaldi', city: 'Salvador / BA', text: 'Não fico mais sem bateria no meu celular! Apaixonada pelo Maglight.', b2b: false },
  { name: 'Laura Parente', city: 'São Paulo / SP', text: 'Super recomendo! Comprei o localizador e estou monitorando meu cachorrinho pelo app Buscar da Apple. Tudo funcionando perfeitamente.', b2b: false },
  { name: 'Adalberto Gustavo', city: 'Feira de Santana / BA', text: 'Pesquisei muito antes de comprar a máquina de películas para minha loja. Tomei a decisão certa: os filmes de blindagem são de extrema qualidade e o suporte e pós-venda impressionam.', b2b: true },
  { name: 'Rubens Dorneles', city: 'Recife / PE', text: 'Eu usava filmes de outra marca na minha máquina antes de conhecer a Gold Protection. Agora sou cliente fiel da marca.', b2b: true }
];
