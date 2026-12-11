import CategoryPageTemplate from '@/components/CategoryPageTemplate';

export async function getStaticProps() {
  const { loadPublicProducts } = await import('@/utils/supabaseProducts');
  return {
    props: { initialProducts: await loadPublicProducts('Bayrak') },
    revalidate: 60,
  };
}

export default function BayrakPage({ initialProducts }) {
  return (
    <CategoryPageTemplate
      initialProducts={initialProducts}
      categoryName="bayrak"
      categorySlug="bayrak"
      seoTitle="Bayrak Ürünleri | Resmi ve Kurumsal Bayrak Üretimi - Atkigetir"
      seoDescription="Resmi ve kurumsal bayrak üretimi. Takım bayrakları, kurumsal bayraklar ve özel tasarım bayrak modelleri. Hızlı kargo, güvenli alışveriş."
      seoKeywords="bayrak, takım bayrağı, kurumsal bayrak, özel bayrak, spor bayrağı, firma bayrağı, bayrak fiyatları, bayrak modelleri, özel tasarım bayrak, kurumsal bayrak üretimi"
      pageTitle="Bayrak Ürünleri"
      pageDescription="Resmi ve kurumsal bayrak üretimi. Takım ve kuruma özel tasarım bayraklar."
    />
  );
}
