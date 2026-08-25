import { Outlet } from "react-router";
import { Navbar } from "@/components/navigation/Navbar";
import { CompactWebHeader } from "@/components/navigation/CompactWebHeader";
import { DesktopFooter } from "@/components/navigation/DesktopFooter";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { RouteSeo } from "@/components/common/RouteSeo";

export function LegalLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg pt-[env(safe-area-inset-top)]">
      <div
        aria-hidden
        className="fixed top-0 right-0 left-0 z-40 h-[env(safe-area-inset-top)] bg-bg"
      />
      <ScrollToTop />
      <RouteSeo />
      <Navbar />
      <CompactWebHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <DesktopFooter />
    </div>
  );
}
