import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SilkBackdrop from "./components/layout/SilkBackdrop";
import Home from "./pages/Home";
import "./styles/global.css";

export default function App() {
  return (
    <>
      <SilkBackdrop />
      <div className="app-content">
        <Navbar />
        <main>
          <Home />
        </main>
        <Footer />
      </div>
    </>
  );
}
