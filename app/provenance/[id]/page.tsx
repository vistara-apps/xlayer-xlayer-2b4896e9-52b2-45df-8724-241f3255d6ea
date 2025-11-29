import { Header } from '@/components/Header';
import { ProvenanceDetail } from '@/components/ProvenanceDetail';
import { Footer } from '@/components/Footer';

export default function ProvenancePage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <main className="max-w-screen-xl mx-auto px-4 md:px-8 py-12">
        <ProvenanceDetail productId={params.id} />
      </main>
      <Footer />
    </div>
  );
}
