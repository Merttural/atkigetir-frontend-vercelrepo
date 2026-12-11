/**
 * Structured Data (Schema.org) Helper Functions
 * SEO için JSON-LD formatında structured data oluşturur
 */

export function getHomePageStructuredData() {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.atkigetir.com').replace(/\/$/, '');
  
  return [
    // LocalBusiness Schema
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#organization`,
      "name": "Atkigetir",
      "image": `${baseUrl}/images/atkigetir-logo.png`,
      "url": baseUrl,
      "telephone": "+90-533-749-82-66",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "İstanbul",
        "addressRegion": "İstanbul",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "41.0082",
        "longitude": "28.9784"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "areaServed": {
        "@type": "Country",
        "name": "Turkey"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Taraftar Atkısı ve Bayrak Ürünleri",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Atkı",
            "itemListElement": {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Taraftar Atkısı"
              }
            }
          },
          {
            "@type": "OfferCatalog",
            "name": "Bayrak",
            "itemListElement": {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Taraftar Bayrağı"
              }
            }
          }
        ]
      }
    },
  ];
}

export function getFAQStructuredData(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function getProductStructuredData(products) {
  return products.slice(0, 10).map(product => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description || `${product.name} - Özel üretim taraftar atkısı`,
    "image": product.image || product.image_url || "https://www.atkigetir.com/images/placeholder.svg",
    "brand": {
      "@type": "Brand",
      "name": "Atkigetir"
    },
    "offers": {
      "@type": "Offer",
      "url": `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.atkigetir.com'}/products/${product.slug || product.id}`,
      "availability": "https://schema.org/PreOrder",
      "seller": {
        "@type": "Organization",
        "name": "Atkigetir"
      }
    },
    "category": product.category || "Taraftar Ürünleri"
  }));
}
