import Sidebar from "@/components/layout/Sidebar";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-[80px] px-10 flex items-center justify-between border-b border-gray-200 bg-white sticky top-0 z-30">
          <div>
             <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Workspace / <span className="text-brand-text">Admin Panel</span></h2>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-brand-text">{session.user?.name}</p>
                  <p className="text-[10px] text-brand-primary uppercase font-bold tracking-tighter">{(session.user as any).role}</p>
               </div>
               <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary font-bold">
                  {session.user?.name?.[0]}
               </div>
            </div>
          </div>
        </header>
        <main className="p-10 flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
}
