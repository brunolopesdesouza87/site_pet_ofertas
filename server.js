const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// ML credentials (do app Flutter original)
const ML_CLIENT_ID = '4848435453616171';
const ML_CLIENT_SECRET = '7k9N3WfGPPNJLGfgIVqzmhDWDcwoaNK9';
const ML_AFFILIATE_ID = 'lopesbruno20230902004821';

let cachedToken = null;
let tokenExpiry = 0;

// ─── Get ML access token ─────────────────────────────────────
async function getToken() {
  if (cachedToken && Date.now() < tokenExpiry - 300000) return cachedToken;

  const res = await fetch('https://api.mercadolibre.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: ML_CLIENT_ID,
      client_secret: ML_CLIENT_SECRET,
    }),
  });

  if (!res.ok) throw new Error(`Token error: ${res.status}`);
  const data = await res.json();
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000;
  return cachedToken;
}

// ─── ML category mapping ─────────────────────────────────────
const CATEGORY_MAP = {
  caes:    { name: 'caes',    mlCat: 'MLB1577' },
  gatos:   { name: 'gatos',   mlCat: 'MLB1585' },
  passaros:{ name: 'passaros',mlCat: 'MLB1603' },
  peixes:  { name: 'peixes',  mlCat: 'MLB1605' },
  roedores:{ name: 'roedores',mlCat: 'MLB1606' },
  repteis: { name: 'repteis', mlCat: 'MLB1608' },
};

const ML_CAT_NAME = {
  'MLB1577':'caes','MLB1585':'gatos','MLB1603':'passaros',
  'MLB1605':'peixes','MLB1606':'roedores','MLB1608':'repteis',
};

// ─── Detect category from title ──────────────────────────────
function detectCategory(title) {
  const t = title.toLowerCase();
  if (/cachorro|caes?[\sç]|c[aã]es|canino/.test(t)) return 'caes';
  if (/gato|felino|arranhador/.test(t)) return 'gatos';
  if (/passaro|calopsita|periquito|gaiola/.test(t)) return 'passaros';
  if (/peixe|aquario|ornamental/.test(t)) return 'peixes';
  if (/hamster|roedor|chinchila|coelho/.test(t)) return 'roedores';
  if (/reptil|terrario|lagarto|serpente/.test(t)) return 'repteis';
  return 'caes';
}

// ─── Build tags ──────────────────────────────────────────────
function buildTags(item) {
  const t = [];
  if (item.original_price) t.push('Oferta');
  if (item.shipping?.free_shipping) t.push('Frete grátis');
  if (item.shipping?.logistic_type === 'fulfillment') t.push('Full');
  if (item.installments) t.push(`${item.installments.quantity}x`);
  return t.length ? t : ['Pet'];
}

// ─── Map ML item to our format ───────────────────────────────
function mapItem(item) {
  const cat = ML_CAT_NAME[item.category_id] || detectCategory(item.title);
  const img = item.thumbnail?.replace(/^http:/, 'https:') || '';
  return {
    id: item.id,
    name: item.title,
    description: item.title,
    price: item.price,
    originalPrice: item.original_price || null,
    imageUrl: img,
    permalink: item.permalink,
    category: cat,
    rating: 4.5,
    reviewCount: item.sold_quantity || 0,
    isFeatured: !!item.original_price,
    tags: buildTags(item),
  };
}

// ─── API proxy ───────────────────────────────────────────────
app.get('/api/search', async (req, res) => {
  try {
    const token = await getToken();
    const { category, query, offset = '0', limit = '30' } = req.query;

    const params = new URLSearchParams({
      category: 'MLB1576',
      limit,
      offset,
    });
    if (query) params.set('q', query);
    else if (category && category !== 'todos' && CATEGORY_MAP[category]) {
      params.set('q', CATEGORY_MAP[category].name);
    }

    const apiRes = await fetch(`https://api.mercadolibre.com/sites/MLB/search?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!apiRes.ok) {
      const txt = await apiRes.text();
      return res.status(apiRes.status).json({ error: txt });
    }

    const data = await apiRes.json();
    const products = (data.results || []).map(mapItem);
    const affProducts = products.map(p => ({
      ...p,
      affiliateUrl: buildAffiliateUrl(p),
    }));

    res.json({
      products: affProducts,
      total: data.paging?.total || 0,
      offset: data.paging?.offset || 0,
      hasMore: (data.paging?.offset || 0) + (data.paging?.limit || 30) < (data.paging?.total || 0),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Build affiliate URL ─────────────────────────────────────
function buildAffiliateUrl(product) {
  try {
    const u = new URL(product.permalink);
    u.searchParams.set('publisher_id', ML_AFFILIATE_ID);
    u.searchParams.set('matt_source', 'pet_ofertas_site');
    u.searchParams.set('matt_word', 'pet_ofertas');
    return u.toString();
  } catch {
    return product.permalink;
  }
}

// ─── Serve static files ──────────────────────────────────────
app.use(express.static(path.join(__dirname)));

// ─── Start ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`PetOfertas rodando em http://localhost:${PORT}`);
});
