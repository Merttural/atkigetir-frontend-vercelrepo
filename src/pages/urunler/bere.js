import CategoryPageTemplate from '@/components/CategoryPageTemplate';

export async function getStaticProps() {
  const { loadPublicProducts } = await import('@/utils/supabaseProducts');
  return {
    props: { initialProducts: await loadPublicProducts('Bere') },
    revalidate: 60,
  };
}

export default function BerePage({ initialProducts }) {
  return (
    <CategoryPageTemplate
      initialProducts={initialProducts}
      categoryName="bere"
      categorySlug="bere"
      seoTitle="Bere Ürünleri | Kaliteli Örgü ve Modern Tasarım Bereler - Atkigetir"
      seoDescription="Kaliteli örgü ve modern tasarım bere modelleri. Kişiye ve kuruma özel bere üretimi. Kış bereberesi ve özel tasarım bereler. Hızlı kargo, güvenli alışveriş."
      seoKeywords="bere, kış beresi, örgü bere, özel bere, takım beresi, kurumsal bere, bere fiyatları, bere modelleri, örme bere, spor beresi"
      pageTitle="Bere Ürünleri"
      pageDescription="Kaliteli örgü ve modern tasarım bere modelleri. Kişiye ve kuruma özel tasarım."
    />
  );
}
