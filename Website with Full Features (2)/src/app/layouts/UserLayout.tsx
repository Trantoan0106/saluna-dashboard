import { Outlet } from "react-router-dom";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer";
import { Toaster } from "sonner";

export function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-right" richColors />
    </div>
  );
}
