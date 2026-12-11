import { fetchAllProducts } from '@/utils/supabaseProducts';

function generateSiteMap(products) {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.atkigetir.com').replace(/\/$/, '');
  const loc = (path) => {
    const href = new URL(path, `${baseUrl}/`).href;
    return href.replace(/&/g, '&amp;');
  };

  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
           xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
     <!-- Ana Sayfa -->
     <url>
       <loc>${loc('/')}</loc>
       <changefreq>daily</changefreq>
       <priority>1.0</priority>
     </url>
     
     <!-- Kategori Sayfaları -->
     <url>
       <loc>${loc('/urunler')}</loc>
       <changefreq>daily</changefreq>
       <priority>0.9</priority>
     </url>
     
     <url>
       <loc>${loc('/urunler/atki')}</loc>
       <changefreq>daily</changefreq>
       <priority>0.9</priority>
     </url>
     
     <url>
       <loc>${loc('/urunler/bere')}</loc>
       <changefreq>weekly</changefreq>
       <priority>0.8</priority>
     </url>
     
     <url>
       <loc>${loc('/urunler/forma')}</loc>
       <changefreq>weekly</changefreq>
       <priority>0.8</priority>
     </url>
     
     <url>
       <loc>${loc('/urunler/bayrak')}</loc>
       <changefreq>weekly</changefreq>
       <priority>0.8</priority>
     </url>
     
     ${products.map((product) => {
       const productUrl = loc(`/products/${product.slug || product.id}`);
       const imageUrl = product.image_url || product.image || '';
       const fullImageUrl = imageUrl.startsWith('http') 
         ? imageUrl 
         : imageUrl.startsWith('/') 
           ? `${baseUrl}${imageUrl}`
           : `${baseUrl}/images/${imageUrl}`;
       
       return `
     <url>
       <loc>${productUrl}</loc>
       <changefreq>weekly</changefreq>
       <priority>0.8</priority>
       ${imageUrl ? `
       <image:image>
         <image:loc>${fullImageUrl}</image:loc>
         <image:title>${(product.name || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</image:title>
         <image:caption>${(product.description || product.name || '').substring(0, 200).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</image:caption>
       </image:image>` : ''}
     </url>
   `;
     }).join('')}
     
     <!-- Blog ve İçerik Sayfaları -->
     <url>
       <loc>${loc('/blog')}</loc>
       <changefreq>weekly</changefreq>
       <priority>0.7</priority>
     </url>
     
     <url>
       <loc>${loc('/blog/2024-trend-atki-modelleri')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>
     
     <url>
       <loc>${loc('/blog/atki-seciminde-dikkat-edilecekler')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>

     <url>
       <loc>${loc('/blog/2026-kis-sezonu-atki-rehberi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>

     <url>
       <loc>${loc('/blog/taraftar-atkisi-secimi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.8</priority>
     </url>

     <url>
       <loc>${loc('/blog/kis-aylarinda-atki-kullanimi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/atki-bakimi-ve-temizligi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/taraftar-atkisi-tasarim-trendleri')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/kurumsal-atki-uretim-rehberi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/bere-modelleri-secim-rehberi')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/bayrak-uretim-kullanim-alanlari')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/toplan-atki-siparisi-avantajlar')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>

     <url>
       <loc>${loc('/blog/ozel-tasarim-atki-uretim')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>
     
     <!-- Newsletter ve Partnerlik -->
     <url>
       <loc>${loc('/newsletter')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>
     
     <url>
       <loc>${loc('/partnerlik')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.7</priority>
     </url>
     
     <url>
       <loc>${loc('/sss')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>
     
     <!-- Kurumsal Sayfalar -->
     <url>
       <loc>${loc('/hakkimizda')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.7</priority>
     </url>
     
     <url>
       <loc>${loc('/iletisim')}</loc>
       <changefreq>monthly</changefreq>
       <priority>0.6</priority>
     </url>
     
     <!-- Yasal Sayfalar -->
     <url>
       <loc>${loc('/terms')}</loc>
       <changefreq>yearly</changefreq>
       <priority>0.3</priority>
     </url>
     
     <url>
       <loc>${loc('/privacy')}</loc>
       <changefreq>yearly</changefreq>
       <priority>0.3</priority>
     </url>

     <url>
       <loc>${loc('/kvkk')}</loc>
       <changefreq>yearly</changefreq>
       <priority>0.3</priority>
     </url>

     <url>
       <loc>${loc('/cerez-politikasi')}</loc>
       <changefreq>yearly</changefreq>
       <priority>0.3</priority>
     </url>
   </urlset>
 `;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export async function getServerSideProps({ res }) {
  // Supabase'den tüm ürünleri çek
  let products = [];
  try {
    products = await fetchAllProducts();
  } catch (error) {
    console.error('Error fetching products for sitemap:', error);
    // Hata durumunda boş array kullan
  }

  // Sitemap'i generate et
  const sitemap = generateSiteMap(products);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;
