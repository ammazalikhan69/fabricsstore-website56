import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import Home from "@/pages/Home";
import Collection from "@/pages/Collection";
import Product from "@/pages/Product";
import OurStory from "@/pages/OurStory";
import StylingGuide from "@/pages/StylingGuide";
import Lookbook from "@/pages/Lookbook";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function toggleMenu() {
    setMobileMenuOpen((v) => !v);
  }

  function closeMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <>
      <div className="sticky top-0 z-40">
        <AnnouncementBar />
        <Header onMobileMenuToggle={toggleMenu} mobileMenuOpen={mobileMenuOpen} />
        <Navigation mobileOpen={mobileMenuOpen} onClose={closeMenu} />
      </div>

      <Switch>
        <Route path="/" component={Home} />
        <Route path="/collections/:category" component={Collection} />
        <Route path="/products/:id" component={Product} />
        <Route path="/pages/our-story" component={OurStory} />
        <Route path="/pages/styling-guide" component={StylingGuide} />
        <Route path="/pages/lookbook" component={Lookbook} />
        <Route component={NotFound} />
      </Switch>

      <Footer />
      <CartDrawer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
