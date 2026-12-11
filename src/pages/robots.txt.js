function generateRobotsTxt() {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.atkigetir.com').replace(/\/$/, '');
  
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml

Disallow: /admin/
Disallow: /api/
Disallow: /checkout
Disallow: /payment/
Disallow: /success
Disallow: /basarili
Disallow: /giris
Disallow: /login
Disallow: /hesabim/
Disallow: /account/
Disallow: /register
Disallow: /sepet
Disallow: /odeme
Disallow: /seo-dashboard
`;
}

function RobotsTxt() {
  // getServerSideProps will do the heavy lifting
}

export async function getServerSideProps({ res }) {
  const robotsTxt = generateRobotsTxt();

  res.setHeader('Content-Type', 'text/plain');
  res.write(robotsTxt);
  res.end();

  return {
    props: {},
  };
}

export default RobotsTxt;
