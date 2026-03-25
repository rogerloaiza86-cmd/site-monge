import TopNavBar from "@/components/TopNavBar";
import SideNavBar from "@/components/SideNavBar";
import Footer from "@/components/Footer";

export default function InnerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNavBar />
      <SideNavBar />
      <main className="lg:ml-64 min-h-screen flex flex-col">
        {children}
        <Footer />
      </main>
    </>
  );
}
