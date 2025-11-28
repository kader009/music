import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategorySection from '@/components/CategorySection';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-4 ml-64 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            <Hero />
            <CategorySection />
          </div>
        </main>
      </div>
    </div>
  );
}
