import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import DetailPage from "./pages/DetailPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import RecommendationPage from "./pages/RecommendationPage";

function App() {
  const [page,          setPage]          = useState("home");
  const [selectedSlug,  setSelectedSlug]  = useState(null);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  const handleNavigate = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const handleSelectGame = (game) => {
    setSelectedSlug(game.slug);
    setPage("detail");
    window.scrollTo(0, 0);
  };

  // Admin pages — standalone (no Navbar/Footer)
  if (page === "admin") {
    if (!adminLoggedIn) {
      return <AdminLoginPage onLogin={() => setAdminLoggedIn(true)} />;
    }
    return <AdminDashboardPage onLogout={() => { setAdminLoggedIn(false); setPage("home"); }} />;
  }

  // Detail page — has its own Navbar/Footer
  if (page === "detail" && selectedSlug) {
    return <DetailPage gameSlug={selectedSlug} onNavigate={handleNavigate} />;
  }

  return (
    <div>
      <Navbar currentPage={page} onNavigate={handleNavigate} />
      <main>
        {page === "home"         && <HomePage    onNavigate={handleNavigate} />}
        {page === "game"         && <GamePage    onSelectGame={handleSelectGame} />}
        {page === "about"        && <AboutPage   />}
        {page === "rekomendasi"  && <RecommendationPage onNavigate={handleNavigate} onSelectGame={handleSelectGame} />}
        {page === "contact"      && <ContactPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
