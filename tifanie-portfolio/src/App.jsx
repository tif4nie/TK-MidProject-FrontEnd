import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const pages = ["home", "about", "skills", "contact"];

  const nextPage = () => {
    setCurrentPage((prev) => (prev < pages.length - 1 ? prev + 1 : prev));
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextPage();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prevPage();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  const goToPage = (pageIndex) => {
    setCurrentPage(pageIndex);
  };

  return (
    <div className="App h-screen overflow-hidden">
      <Navigation currentPage={pages[currentPage]} onNavigate={goToPage} />

      <div
        className="h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentPage * 100}%)` }}
      >
        <div className="flex h-full">
          <div className="min-w-full h-full">
            <Home />
          </div>

          <div className="min-w-full h-full">
            <About />
          </div>

          <div className="min-w-full h-full">
            <Skills />
          </div>

          <div className="min-w-full h-full">
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
