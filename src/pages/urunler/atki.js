import CategoryPageTemplate from '@/components/CategoryPageTemplate';

export async function getStaticProps() {
  const { loadPublicProducts } = await import('@/utils/supabaseProducts');
  return {
    props: { initialProducts: await loadPublicProducts('Atkı') },
    revalidate: 60,
  };
}

export default function AtkiPage({ initialProducts }) {
  return (
    <CategoryPageTemplate
      initialProducts={initialProducts}
      categoryName="atkı"
      categorySlug="atki"
      seoTitle="Atkı Modelleri ve Özel Üretim 2026"
      seoDescription="2026 kış sezonu atkı modelleri: taraftar atkısı, kişiye özel tasarım, şal atkı ve dokuma atkı. Özel üretim, toptan fiyat, hızlı kargo."
      seoKeywords="atkı, atkı modelleri, atkı fiyatları, kışlık atkı, şal atkı, dokuma atkı, kişiye özel atkı, taraftar atkısı, kaliteli atkı, erkek atkı, kadın atkı"
      pageTitle="Atkı Modelleri ve Özel Üretim 2026"
      pageDescription="2026 kış sezonunun atkı modelleri Atkigetir'de. Taraftar atkısı, kişiye özel tasarım, şal atkı ve dokuma atkı."
    />
  );
}
