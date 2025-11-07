import "./App.css";
import Footer from "./components/Footer";
import MovieContent from "./components/MovieContent";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import { MoviesContextProvider } from "./context/MoviesProvider";

function App() {
  return (
    <MoviesContextProvider>
      <div className="min-h-screen text-white">
        <Navbar />
        <main>
          <MovieContent />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </MoviesContextProvider>
  );
}

export default App;
