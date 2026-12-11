export async function getServerSideProps() {
  return {
    redirect: {
      destination: '/terms',
      permanent: true,
    },
  };
}

export default function KosullarRedirect() {
  return null;
}
