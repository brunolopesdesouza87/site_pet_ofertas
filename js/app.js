// ============================================================
//  CATEGORIES
// ============================================================
const categories = [
  { id:'todos',   name:'Todos',    emoji:'🐾', color:'#FF6B35' },
  { id:'caes',    name:'Cães',     emoji:'🐶', color:'#8D6E63' },
  { id:'gatos',   name:'Gatos',    emoji:'🐱', color:'#9C27B0' },
  { id:'passaros',name:'Pássaros', emoji:'🦜', color:'#03A9F4' },
  { id:'peixes',  name:'Peixes',   emoji:'🐠', color:'#00BCD4' },
  { id:'roedores',name:'Roedores', emoji:'🐹', color:'#FF9800' },
  { id:'repteis', name:'Répteis',  emoji:'🦎', color:'#4CAF50' },
];

// ============================================================
//  PRODUCTS (static fallback)
// ============================================================
const products = [
  { id:'c001', name:'Ração Premium para Cães Adultos 15kg', description:'Ração super premium com proteínas de alta qualidade, vitaminas e minerais essenciais para a saúde e vitalidade do seu cão adulto. Fórmula com frango e arroz para melhor digestibilidade.', price:149.90, originalPrice:219.90, imageUrl:'https://images.unsplash.com/photo-1601758174493-e9b8b19b9b68?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=ra%C3%A7%C3%A3o+premium+c%C3%A3es+adultos+15kg&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'caes', rating:4.8, reviewCount:1240, isFeatured:true, tags:['Mais vendido','Premium'] },
  { id:'c002', name:'Coleira Antipulgas e Carrapatos 8 meses', description:'Coleira antipulgas e carrapatos de longa duração — até 8 meses de proteção contínua. Resistente à água, indicada para cães de todos os tamanhos.', price:89.90, originalPrice:129.90, imageUrl:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=coleira+antipulgas+carrapatos+c%C3%A3es&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'caes', rating:4.7, reviewCount:876, isFeatured:true, tags:['Proteção'] },
  { id:'c003', name:'Cama Ortopédica para Cães Grandes 90cm', description:'Cama ortopédica com espuma de alta densidade, ideal para cães de raças grandes e sênior. Capa removível e lavável.', price:179.90, originalPrice:249.90, imageUrl:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=cama+ortop%C3%A9dica+c%C3%A3es+grandes&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'caes', rating:4.6, reviewCount:543, isFeatured:false, tags:['Ortopédica'] },
  { id:'c004', name:'Brinquedo Kong Recheável Anti-Stress', description:'Brinquedo interativo Kong recheável que estimula mentalmente seu cão. Feito de borracha natural resistente.', price:49.90, originalPrice:69.90, imageUrl:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=brinquedo+kong+reche%C3%A1vel+c%C3%A3o&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'caes', rating:4.9, reviewCount:2100, isFeatured:true, tags:['Top rated'] },
  { id:'c005', name:'Shampoo Neutro para Cães 500ml', description:'Shampoo neutro suave, sem parabenos, com aloe vera e vitamina E. Ideal para peles sensíveis.', price:34.90, originalPrice:49.90, imageUrl:'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=shampoo+neutro+c%C3%A3es+500ml&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'caes', rating:4.5, reviewCount:789, isFeatured:false, tags:['Suave'] },
  { id:'g001', name:'Arranhador Torre Carpete para Gatos', description:'Torre arranhadora com múltiplos níveis, coberta com sisal natural e carpete para máximo conforto e diversão.', price:129.90, originalPrice:189.90, imageUrl:'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=arranhador+torre+carpete+gatos&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'gatos', rating:4.7, reviewCount:1560, isFeatured:true, tags:['Top rated','Mais vendido'] },
  { id:'g002', name:'Ração Úmida para Gatos Castrados 12 unid', description:'Pack com 12 sachês de ração úmida, especialmente formulada para gatos castrados. Sabores variados.', price:59.90, originalPrice:84.90, imageUrl:'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=ra%C3%A7%C3%A3o+%C3%BAmida+gatos+castrados+12&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'gatos', rating:4.8, reviewCount:2340, isFeatured:true, tags:['Pack 12un'] },
  { id:'g003', name:'Caixa de Areia Fechada Anti-Odor', description:'Caixa de areia fechada com filtro de carvão ativado para absorção de odores. Fácil limpeza.', price:99.90, originalPrice:139.90, imageUrl:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=caixa+areia+fechada+anti+odor+gatos&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'gatos', rating:4.6, reviewCount:980, isFeatured:false, tags:['Anti-odor'] },
  { id:'g004', name:'Bebedouro Fonte para Gatos 2L', description:'Fonte bebedouro com circulação contínua de água filtrada. Incentiva o gato a beber mais água.', price:79.90, originalPrice:119.90, imageUrl:'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=fonte+bebedouro+gatos+2+litros&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'gatos', rating:4.7, reviewCount:1120, isFeatured:true, tags:['Saúde renal'] },
  { id:'p001', name:'Gaiola Espaçosa para Calopsita 60x40cm', description:'Gaiola ampla com acabamento em epóxi anti-ferrugem, comedouros e poleiros inclusos.', price:189.90, originalPrice:269.90, imageUrl:'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=gaiola+calopsita+60cm&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'passaros', rating:4.5, reviewCount:430, isFeatured:false, tags:['Espaçosa'] },
  { id:'p002', name:'Mistura de Sementes Premium para Pássaros 1kg', description:'Mix balanceado de sementes, frutas desidratadas e grãos. Rico em nutrientes essenciais.', price:29.90, originalPrice:44.90, imageUrl:'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=sementes+p%C3%A1ssaros+premium+1kg&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'passaros', rating:4.6, reviewCount:670, isFeatured:false, tags:['Natural'] },
  { id:'pe001', name:'Aquário Completo com Filtro e Iluminação LED 60L', description:'Kit aquário completo 60 litros com filtro interno silencioso e iluminação LED.', price:299.90, originalPrice:429.90, imageUrl:'https://images.unsplash.com/photo-1520301255226-bf5f144451c1?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=aqu%C3%A1rio+completo+60+litros+led&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'peixes', rating:4.7, reviewCount:567, isFeatured:true, tags:['Kit completo'] },
  { id:'pe002', name:'Ração Tropical para Peixes Ornamentais 200g', description:'Ração em flocos para realçar as cores de peixes ornamentais tropicais.', price:24.90, originalPrice:34.90, imageUrl:'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=ra%C3%A7%C3%A3o+peixes+ornamentais+tropical&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'peixes', rating:4.5, reviewCount:890, isFeatured:false, tags:['Realça cores'] },
  { id:'r001', name:'Gaiola Habitat para Hamster com Acessórios', description:'Habitat completo com roda de exercício, bebedouro, comedouro e túnel.', price:119.90, originalPrice:169.90, imageUrl:'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=gaiola+hamster+habitat+completo&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'roedores', rating:4.6, reviewCount:340, isFeatured:false, tags:['Kit completo'] },
  { id:'r002', name:'Ração Completa para Coelhos e Roedores 1kg', description:'Pellets completos com feno, legumes desidratados e vitaminas.', price:39.90, originalPrice:54.90, imageUrl:'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=ra%C3%A7%C3%A3o+coelhos+roedores+1kg&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'roedores', rating:4.4, reviewCount:210, isFeatured:false, tags:['Completa'] },
  { id:'rep001', name:'Terrário com Tampa Tela para Répteis 40x30cm', description:'Terrário de vidro temperado com tampa de tela para ventilação ideal.', price:249.90, originalPrice:349.90, imageUrl:'https://images.unsplash.com/photo-1591825729269-caeb344f6df2?w=600&q=80', affiliateUrl:'https://www.mercadolivre.com.br/jm/search?as_word=terr%C3%A1rio+vidro+r%C3%A9pteis+40cm&publisher_id=lopesbruno20230902004821&matt_source=pet_ofertas_site&matt_word=pet_ofertas', category:'repteis', rating:4.5, reviewCount:178, isFeatured:false, tags:['Vidro temperado'] },
];

// ============================================================
//  REVIEWS
// ============================================================
const reviews = [
  { id:'rev1', author:'Maria Silva', avatar:'👩', productId:'c001', rating:5, text:'Comprei essa ração para o meu vira-lata de 8 anos e ele amou! A embalagem veio bem lacrada e o preço estava muito melhor que no pet shop. Recomendo demais!', verified:true },
  { id:'rev2', author:'João Santos', avatar:'👨', productId:'c002', rating:5, text:'Minha cadela sempre sofria com pulgas. Depois que coloquei essa coleira, nunca mais vi nenhuma. Já estou no terceiro mês e continua funcionando perfeitamente.', verified:true },
  { id:'rev3', author:'Ana Oliveira', avatar:'👩‍🦰', productId:'g001', rating:4, text:'Meus dois gatos simplesmente amaram o arranhador! Passam o dia todo brincando nele. Só não dou 5 estrelas porque a montagem é um pouco complicada.', verified:true },
  { id:'rev4', author:'Carlos Lima', avatar:'👨‍🦱', productId:'pe001', rating:5, text:'Comprei para o quarto do meu filho e ficou lindo! A iluminação LED dá um charme especial. O filtro é silencioso, não atrapalha o sono. Superou expectativas!', verified:true },
  { id:'rev5', author:'Pedro Alves', avatar:'👨‍🦳', productId:'c004', rating:5, text:'Esse brinquedo Kong salvou meus móveis! Meu pastor alemão passa horas tentando tirar a comida de dentro. Muito resistente, já tem 3 meses e nem marca.', verified:true },
  { id:'rev6', author:'Juliana Costa', avatar:'👩‍🦱', productId:'g003', rating:4, text:'A caixa de areia é ótima, o filtro de carvão realmente segura o odor. Minha casa não tem mais cheiro de gato. O tamanho é bom para gatos grandes.', verified:true },
  { id:'rev7', author:'Roberto Mendes', avatar:'👨‍🦰', productId:'c003', rating:5, text:'Minha golden retriever de 10 anos está com problemas nas articulações. Essa cama ortopédica fez muita diferença! Ela dorme a noite toda sem se mexer.', verified:true },
  { id:'rev8', author:'Lúcia Ferreira', avatar:'👩‍🦳', productId:'g004', rating:5, text:'Minha gata não bebia água suficiente e sempre tive preocupação com os rins dela. Desde que coloquei essa fonte, ela bebe o dobro! Fácil de limpar também.', verified:true },
];

// ============================================================
//  ARTICLES
// ============================================================
const articles = [
  {
    id:'art1', slug:'melhor-racao-para-caes', category:'Cães',
    title:'Qual a melhor ração para seu cão? Guia completo 2026',
    summary:'Descubra como escolher a ração ideal para o seu cachorro considerando idade, porte e necessidades específicas. Comparativo completo.',
    image:'https://images.unsplash.com/photo-1601758174493-e9b8b19b9b68?w=600&q=80',
    productId:'c001',
    date:'14/06/2026',
    content:'<p>Escolher a ração certa para o seu cão é uma das decisões mais importantes para garantir a saúde e longevidade do seu pet. Neste guia completo, vamos te ajudar a entender todos os fatores que devem ser considerados.</p><h3>Idade do cão</h3><p>Filhotes, adultos e idosos têm necessidades nutricionais diferentes. Rações para filhotes têm mais proteínas e calorias para o crescimento. Já as rações para cães idosos têm menos calorias e mais fibras.</p><h3>Porte</h3><p>Raças pequenas, médias e grandes precisam de diferentes tamanhos de grão e composições nutricionais. Cães de grande porte, por exemplo, precisam de níveis controlados de cálcio e fósforo.</p><h3>Necessidades específicas</h3><p>Cães com alergias, problemas renais ou digestivos podem se beneficiar de rações específicas. Consulte sempre um veterinário.</p><p>A <strong>Ração Premium para Cães Adultos 15kg</strong> é uma excelente opção custo-benefício, com proteínas de alta qualidade e vitaminas essenciais.</p>'
  },
  {
    id:'art2', slug:'como-escolher-aquario-ideal', category:'Peixes',
    title:'Como escolher o aquário ideal para seu peixe',
    summary:'Guia definitivo para montar o aquário perfeito: tamanho, filtragem, iluminação e os melhores acessórios para iniciantes e experts.',
    image:'https://images.unsplash.com/photo-1520301255226-bf5f144451c1?w=600&q=80',
    productId:'pe001',
    date:'12/06/2026',
    content:'<p>Montar um aquário é um hobby recompensador, mas requer planejamento. Aqui está tudo que você precisa saber para começar.</p><h3>Tamanho ideal</h3><p>Para iniciantes, recomendamos aquários de pelo menos 40 litros. Quanto maior, mais estável é o ecossistema. O <strong>Aquário Completo 60L</strong> é perfeito para começar.</p><h3>Filtragem</h3><p>Um bom filtro é essencial para manter a água limpa e saudável. Prefira filtros internos silenciosos e de fácil manutenção.</p><h3>Iluminação</h3><p>A iluminação LED não só valoriza o aquário como é essencial para plantas aquáticas. Opte por luzes com timer automático.</p>'
  },
  {
    id:'art3', slug:'brinquedos-para-gatos-ativos', category:'Gatos',
    title:'Guia de brinquedos para gatos: mantenha seu felino ativo',
    summary:'Gatos precisam de estímulos diários. Veja os melhores brinquedos para entreter seu gato e evitar problemas de comportamento.',
    image:'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
    productId:'g001',
    date:'10/06/2026',
    content:'<p>Gatos são caçadores por natureza e precisam de estímulos diários para se manterem saudáveis física e mentalmente.</p><h3>Arranhadores</h3><p>Arranhar é um instinto felino. Um bom arranhador, como a <strong>Torre Carpete para Gatos</strong>, protege seus móveis e diverte seu gato.</p><h3>Brinquedos interativos</h3><p>Bolinhas, varinhas e brinquedos com catnip são ótimos para gastar energia. Alterne os brinquedos para não cair no tédio.</p><h3>Fontes de água</h3><p>Gatos preferem água corrente. Uma fonte bebedouro incentiva a hidratação e previne problemas renais.</p>'
  },
  {
    id:'art4', slug:'coleira-antipulgas-protecao', category:'Cães',
    title:'Tudo sobre coleiras antipulgas: proteção contínua para seu pet',
    summary:'Saiba como funcionam as coleiras antipulgas, quanto tempo duram e qual a melhor opção para seu cão se livrar de parasitas.',
    image:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
    productId:'c002',
    date:'08/06/2026',
    content:'<p>Pulgas e carrapatos são um problema comum que pode causar desde coceira até doenças graves. As coleiras antipulgas são uma solução prática e eficiente.</p><h3>Como funciona</h3><p>A coleira libera gradualmente substâncias que repelem e matam pulgas e carrapatos. A <strong>Coleira Antipulgas 8 meses</strong> oferece proteção contínua.</p><h3>Duração</h3><p>Existem coleiras com duração de 2 a 8 meses. As de 8 meses são as melhores custo-benefício e garantem proteção durante toda a temporada de parasitas.</p><h3>Resistência à água</h3><p>Escolha coleiras resistentes à água para manter a proteção mesmo após banhos ou dias de chuva.</p>'
  },
  {
    id:'art5', slug:'habitat-ideal-para-hamster', category:'Roedores',
    title:'Como montar o habitat perfeito para seu hamster',
    summary:'Aprenda a criar um lar completo e confortável para seu hamster com gaiola, acessórios, alimentação e enriquecimento ambiental.',
    image:'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&q=80',
    productId:'r001',
    date:'05/06/2026',
    content:'<p>Hamsters são animais pequenos mas que precisam de espaço e estímulos para viver bem. Veja como montar o habitat ideal.</p><h3>Gaiola</h3><p>Escolha gaiolas com espaço horizontal (não apenas vertical). A <strong>Gaiola Habitat para Hamster</strong> vem com todos os acessórios necessários.</p><h3>Roda de exercício</h3><p>Hamsters precisam correr! Uma roda silenciosa é essencial. Verifique se o tamanho é adequado para a espécie do seu hamster.</p><h3>Alimentação</h3><p>A <strong>Ração Completa para Roedores 1kg</strong> oferece todos os nutrientes necessários. Complemente com frutas e vegetais frescos.</p>'
  },
];

// ============================================================
//  HELPERS
// ============================================================
function formatPrice(v) { return v?.toLocaleString('pt-BR', { style:'currency', currency:'BRL' }) ?? ''; }

function getDiscountPercent(p) {
  if (!p.originalPrice || p.originalPrice <= p.price) return null;
  return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
}

function renderStars(r) {
  const f = Math.floor(r), h = r - f >= 0.5 ? 1 : 0, e = 5 - f - h;
  return '★'.repeat(f) + (h ? '½' : '') + '☆'.repeat(e);
}

function getProductById(id) { return products.find(p => p.id === id); }

function filterProducts(list, categoryId, query) {
  let result = list;
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  } else if (categoryId && categoryId !== 'todos') {
    result = result.filter(p => p.category === categoryId);
  }
  return result;
}

function updateMeta(title, desc) {
  document.getElementById('page-title').textContent = title;
  document.getElementById('page-desc').setAttribute('content', desc);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', desc);
}

// ============================================================
//  STATE
// ============================================================
let state = {
  selectedCategory: 'todos',
  searchQuery: '',
  products: [],
  isLoading: false,
  hasMore: false,
  offset: 0,
  featuredIndex: 0,
  featuredInterval: null,
  currentPage: 'home',
};

// ============================================================
//  DOM
// ============================================================
const els = {
  catScroll: document.getElementById('categories-scroll'),
  revScroll: document.getElementById('reviews-scroll'),
  articlesGrid: document.getElementById('articles-grid'),
  featCar: document.getElementById('featured-carousel'),
  featDots: document.getElementById('featured-dots'),
  grid: document.getElementById('products-grid'),
  count: document.getElementById('products-count'),
  revCount: document.getElementById('reviews-count'),
  artCount: document.getElementById('articles-count'),
  search: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  modal: document.getElementById('modal-overlay'),
  modalContent: document.getElementById('modal-content'),
};

// ============================================================
//  RENDER CATEGORIES
// ============================================================
function renderCategories() {
  els.catScroll.innerHTML = categories.map(c =>
    `<button class="category-chip${state.selectedCategory === c.id ? ' active' : ''}"
            data-category="${c.id}"
            style="${state.selectedCategory === c.id ? `background:${c.color};border-color:${c.color}` : ''}">
      <span class="emoji">${c.emoji}</span> ${c.name}
    </button>`
  ).join('');

  els.catScroll.querySelectorAll('.category-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedCategory = btn.dataset.category;
      state.searchQuery = '';
      els.search.value = '';
      els.searchClear.style.display = 'none';
      renderCategories();
      loadProducts();
    });
  });
}

// ============================================================
//  RENDER REVIEWS
// ============================================================
function renderReviews() {
  els.revScroll.innerHTML = reviews.map(r => {
    const p = getProductById(r.productId);
    return `<div class="review-card" data-review-id="${r.id}">
      <div class="review-header">
        <div class="review-avatar">${r.avatar}</div>
        <div class="review-author">
          <h4>${r.author}</h4>
          <span class="verified">${r.verified ? '✓ Compra verificada' : ''}</span>
        </div>
      </div>
      <div class="review-stars">${renderStars(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      ${p ? `<div class="review-product-info">
        <img src="${p.imageUrl}" alt="${p.name}" loading="lazy">
        <div>
          <div class="rp-name">${p.name}</div>
          <div class="rp-price">${formatPrice(p.price)}</div>
        </div>
      </div>` : ''}
    </div>`;
  }).join('');

  els.revCount.textContent = reviews.length;

  els.revScroll.querySelectorAll('.review-card').forEach(card => {
    card.addEventListener('click', () => {
      const r = reviews.find(x => x.id === card.dataset.reviewId);
      if (r) {
        const p = getProductById(r.productId);
        if (p) openModal(p);
      }
    });
  });
}

// ============================================================
//  RENDER ARTICLES
// ============================================================
function renderArticles() {
  els.articlesGrid.innerHTML = articles.slice(0, 3).map(a => {
    const p = getProductById(a.productId);
    return `<article class="article-card" data-article-id="${a.id}">
      <div class="article-card-image">
        <img src="${a.image}" alt="${a.title}" loading="lazy">
        <span class="article-card-category">${a.category}</span>
      </div>
      <div class="article-card-body">
        <div class="article-card-meta">📅 ${a.date}</div>
        <h3>${a.title}</h3>
        <p>${a.summary}</p>
        <div class="article-card-footer">
          <span>Ler artigo completo →</span>
          ${p ? `<span style="color:var(--price-color);font-size:11px;">💰 ${formatPrice(p.price)}</span>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  els.artCount.textContent = articles.length;

  els.articlesGrid.querySelectorAll('.article-card').forEach(card => {
    card.addEventListener('click', () => {
      const a = articles.find(x => x.id === card.dataset.articleId);
      if (a) openArticle(a);
    });
  });

  document.getElementById('articles-view-all-link').addEventListener('click', e => {
    e.preventDefault();
    showAllArticles();
  });
}

// ============================================================
//  ARTICLE OPEN
// ============================================================
function openArticle(a) {
  const p = getProductById(a.productId);
  const affUrl = p?.affiliateUrl || '#';

  const container = document.getElementById('main-content');
  container.innerHTML = `
    <div class="article-full">
      <button class="article-back" id="article-back">← Voltar</button>
      <article>
        <div class="article-full-image" style="background-image:url('${a.image}')"></div>
        <div class="article-full-body">
          <span class="article-card-category">${a.category}</span>
          <h1>${a.title}</h1>
          <div class="article-full-meta">📅 ${a.date} • Por Equipe PetOfertas</div>
          <div class="article-full-content">${a.content}</div>
          ${p ? `
            <div class="article-cta">
              <h3>🛒 Produto recomendado</h3>
              <div class="article-cta-card">
                <img src="${p.imageUrl}" alt="${p.name}">
                <div>
                  <strong>${p.name}</strong>
                  <div class="article-cta-price">${formatPrice(p.price)}</div>
                  ${getDiscountPercent(p) ? `<span class="discount-badge" style="display:inline-block;margin-top:4px;">-${getDiscountPercent(p)}%</span>` : ''}
                </div>
              </div>
              <a class="modal-affiliate-btn" href="${affUrl}" target="_blank" rel="noopener noreferrer">
                Ver Oferta no Mercado Livre
              </a>
            </div>
          ` : ''}
        </div>
      </article>
    </div>
  `;

  document.getElementById('article-back').addEventListener('click', () => {
    location.reload();
  });

  updateMeta(`${a.title} | PetOfertas`, a.summary);
  document.getElementById('featured-section').style.display = 'none';
  document.getElementById('reviews-section').style.display = 'none';
  document.getElementById('articles-section').style.display = 'none';
  document.querySelector('.categories-section').style.display = 'none';
  document.querySelector('.products-header').style.display = 'none';
  document.getElementById('products-grid').style.display = 'none';
  document.querySelector('.ml-banner').style.display = 'none';
}

function showAllArticles() {
  const grid = els.articlesGrid;
  grid.innerHTML = articles.map(a => {
    const p = getProductById(a.productId);
    return `<article class="article-card" data-article-id="${a.id}">
      <div class="article-card-image">
        <img src="${a.image}" alt="${a.title}" loading="lazy">
        <span class="article-card-category">${a.category}</span>
      </div>
      <div class="article-card-body">
        <div class="article-card-meta">📅 ${a.date}</div>
        <h3>${a.title}</h3>
        <p>${a.summary}</p>
        <div class="article-card-footer">
          <span>Ler artigo completo →</span>
          ${p ? `<span style="color:var(--price-color);font-size:11px;">💰 ${formatPrice(p.price)}</span>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  document.getElementById('articles-view-all').style.display = 'none';
  document.getElementById('articles-section').scrollIntoView({ behavior:'smooth' });

  grid.querySelectorAll('.article-card').forEach(card => {
    card.addEventListener('click', () => {
      const a = articles.find(x => x.id === card.dataset.articleId);
      if (a) openArticle(a);
    });
  });

  updateMeta('Dicas e Guias Pet | PetOfertas', 'Artigos e guias sobre cuidados com animais de estimação, alimentação, brinquedos e acessórios.');
}

// ============================================================
//  FEATURED CAROUSEL
// ============================================================
function renderFeatured() {
  const feat = state.products.filter(p => p.isFeatured);
  const sec = document.getElementById('featured-section');
  if (!feat.length) { sec.style.display = 'none'; return; }
  sec.style.display = '';

  els.featCar.innerHTML = feat.map((p, i) => {
    const d = getDiscountPercent(p);
    return `<div class="featured-slide${i === state.featuredIndex ? ' active' : ''}" data-idx="${i}">
      <img src="${p.imageUrl}" alt="${p.name}" loading="lazy">
      <div class="featured-overlay">
        ${d !== null ? '<div class="featured-badge">OFERTA</div>' : ''}
        <h3>${p.name}</h3>
        <div class="featured-price-row">
          ${d !== null ? `<span class="featured-discount">-${d}%</span>` : ''}
          <span class="featured-price">${formatPrice(p.price)}</span>
        </div>
      </div>
    </div>`;
  }).join('');

  els.featDots.innerHTML = feat.map((_, i) =>
    `<button class="dot${i === state.featuredIndex ? ' active' : ''}" data-index="${i}"></button>`
  ).join('');

  els.featDots.querySelectorAll('.dot').forEach(d =>
    d.addEventListener('click', () => goToFeatured(+d.dataset.index)));
  els.featCar.querySelectorAll('.featured-slide').forEach(s =>
    s.addEventListener('click', () => {
      const p = feat[+s.dataset.idx];
      if (p) openModal(p);
    })
  );

  if (state.featuredInterval) clearInterval(state.featuredInterval);
  state.featuredInterval = setInterval(() => {
    const f = state.products.filter(p => p.isFeatured);
    goToFeatured((state.featuredIndex + 1) % f.length);
  }, 4000);
}

function goToFeatured(idx) {
  state.featuredIndex = idx;
  const f = state.products.filter(p => p.isFeatured);
  els.featCar.querySelectorAll('.featured-slide').forEach((s, i) => s.classList.toggle('active', i === idx));
  els.featDots.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

// ============================================================
//  PRODUCTS GRID
// ============================================================
function renderProducts() {
  if (state.isLoading) {
    els.grid.innerHTML = Array(6).fill(0).map(() =>
      `<div class="skeleton"><div class="skeleton-img"></div><div class="skeleton-body">
        <div class="skeleton-line"></div><div class="skeleton-line short"></div><div class="skeleton-line medium"></div>
      </div></div>`
    ).join('');
    els.count.textContent = '...';
    return;
  }

  const list = state.products;
  if (!list.length) {
    els.grid.innerHTML =
      `<div class="empty-state"><div class="empty-icon">🔍</div><p>Nenhum produto encontrado.</p></div>`;
    els.count.textContent = '0';
    return;
  }

  els.grid.innerHTML = list.map(p => {
    const d = getDiscountPercent(p);
    const tags = p.tags.slice(0, 2);
    return `<div class="product-card" data-id="${p.id}">
      <div class="product-card-image">
        <img src="${p.imageUrl}" alt="${p.name}" loading="lazy">
        ${d !== null ? `<span class="discount-overlay">-${d}%</span>` : ''}
      </div>
      <div class="product-card-tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="product-card-body">
        <h3>${p.name}</h3>
        <div class="product-card-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          ${p.rating} (${p.reviewCount})
        </div>
        <div class="product-card-price">
          ${d !== null ? `<span class="original">${formatPrice(p.originalPrice)}</span>` : ''}
          <span class="current">${formatPrice(p.price)}</span>
        </div>
      </div>
    </div>`;
  }).join('');

  els.count.textContent = list.length;

  els.grid.querySelectorAll('.product-card').forEach(card =>
    card.addEventListener('click', () => {
      const p = state.products.find(x => x.id === card.dataset.id);
      if (p) openModal(p);
    })
  );
}

// ============================================================
//  LOAD
// ============================================================
async function loadProducts() {
  state.isLoading = true;
  state.offset = 0;
  renderProducts();

  try {
    const params = new URLSearchParams({ offset:'0', limit:'30' });
    if (state.searchQuery) params.set('query', state.searchQuery);
    else if (state.selectedCategory !== 'todos') params.set('category', state.selectedCategory);

    const res = await fetch(`/api/search?${params}`);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    state.products = data.products || [];
    state.offset = data.products?.length || 0;
    state.hasMore = data.hasMore || false;
  } catch {
    state.hasMore = false;
    state.products = filterProducts(products, state.selectedCategory, state.searchQuery);
  }

  state.isLoading = false;
  renderProducts();
  renderFeatured();
}

// ============================================================
//  MODAL
// ============================================================
function openModal(p) {
  const d = getDiscountPercent(p);
  const affUrl = p.affiliateUrl || '#';

  els.modalContent.innerHTML = `
    <img class="modal-image" src="${p.imageUrl}" alt="${p.name}">
    <div class="modal-body">
      <div class="modal-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <h2>${p.name}</h2>
      <div class="modal-rating">
        <span class="stars">${renderStars(p.rating)}</span>
        ${p.rating} • ${p.reviewCount} avaliações
      </div>
      <div class="modal-price-section">
        ${d !== null ? `
          <span class="original-price">${formatPrice(p.originalPrice)}</span>
          <span class="current-price">${formatPrice(p.price)}</span>
          <span class="savings">Economia de ${formatPrice(p.originalPrice - p.price)}</span>
          <span class="discount-badge">-${d}%</span>
        ` : `<span class="current-price">${formatPrice(p.price)}</span>`}
      </div>
      <div class="modal-divider"></div>
      <h4>Descrição do produto</h4>
      <p class="description">${p.description}</p>
      <a class="modal-affiliate-btn" href="${affUrl}" target="_blank" rel="noopener noreferrer">
        Ver Oferta no Mercado Livre
      </a>
    </div>`;

  els.modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  els.modal.classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================================
//  SEARCH
// ============================================================
let searchTimeout = null;

function onSearchChanged() {
  const q = els.search.value.trim();
  els.searchClear.style.display = q.length > 0 ? 'flex' : 'none';
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    state.searchQuery = q;
    state.selectedCategory = 'todos';
    renderCategories();
    loadProducts();
  }, 400);
}

function clearSearch() {
  els.search.value = '';
  els.searchClear.style.display = 'none';
  state.searchQuery = '';
  state.selectedCategory = 'todos';
  renderCategories();
  loadProducts();
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderReviews();
  renderArticles();
  loadProducts();

  els.search.addEventListener('input', onSearchChanged);
  els.searchClear.addEventListener('click', clearSearch);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  els.modal.addEventListener('click', e => { if (e.target === els.modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Footer nav
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.dataset.page;
      if (page === 'home') location.reload();
      else if (page === 'reviews') document.getElementById('reviews-section').scrollIntoView({ behavior:'smooth' });
      else if (page === 'articles') document.getElementById('articles-section').scrollIntoView({ behavior:'smooth' });
    });
  });
});
