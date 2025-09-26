import { DatabaseZap } from 'lucide-react';

const Header = () => {
  return (
    <header className="border-b bg-card">
      <div className="w-full max-w-7xl mx-auto flex items-center gap-3 p-4">
        <DatabaseZap className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Firestore Guide
        </h1>
      </div>
    </header>
  );
};

export default Header;
