import Header from '@/components/layout/header';
import InstructionsPanel from '@/components/firestore-guide/instructions-panel';
import InteractivePanel from '@/components/firestore-guide/interactive-panel';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InstructionsPanel />
          <InteractivePanel />
        </div>
      </main>
    </div>
  );
}
