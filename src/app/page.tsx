import { Header } from "@/components/Header";
import { Directory } from "@/components/Directory";
import { Footer } from "@/components/Footer";
import { getBusinesses } from "@/lib/business-repository";

export default async function Home() {
  const businesses = await getBusinesses();
  return <>
    <Header />
    <main className="page-shell">
      <Directory businesses={businesses} />
    </main>
    <Footer count={businesses.length} />
  </>;
}

