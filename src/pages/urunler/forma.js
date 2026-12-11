import CategoryPageTemplate from '@/components/CategoryPageTemplate';

export async function getStaticProps() {
  const { loadPublicProducts } = await import('@/utils/supabaseProducts');
  return {
    props: { initialProducts: await loadPublicProducts('Forma') },
    revalidate: 60,
  };
}

export default function FormaPage({ initialProducts }) {
  return (
    <CategoryPageTemplate
      initialProducts={initialProducts}
      categoryName="forma"
      categorySlug="forma"
      seoTitle="Forma Ürünleri | Spor Formaları ve Özel Tasarım Kıyafetler - Atkigetir"
      seoDescription="Spor formaları ve özel tasarım kıyafetler. Takım formaları, kurumsal kıyafetler ve özel tasarım spor ürünleri. Hızlı kargo, güvenli alışveriş."
      seoKeywords="forma, spor forması, takım forması, futbol forması, basketbol forması, özel forma, forma fiyatları, forma modelleri, kurumsal forma, spor kıyafetleri"
      pageTitle="Forma Ürünleri"
      pageDescription="Spor formaları ve özel tasarım kıyafetler. Takım ve kurumsal ürünler."
    />
  );
}
