import { Outlet, useLocation } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";
import images from "@/constants/images";

const PublicLayout = () => {
  const { pathname } = useLocation();
  const background = pathname === "/blackwall/kinet" ? images.kinet : images.blackwall;

  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${background}")` }}
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <RouteSEO />
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default PublicLayout;
