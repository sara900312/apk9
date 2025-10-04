import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-screen-lg mx-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};
