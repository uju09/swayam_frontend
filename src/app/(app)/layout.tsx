import { Sidebar } from "@/components/Layout/Sidebar";
import { Header } from "@/components/Layout/Header";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#F8F9FB] w-full min-h-screen flex overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Navigation */}
        <Header />

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 no-scrollbar flex flex-col pt-4">
          {children}
        </div>
      </main>
    </div>
  );
}
