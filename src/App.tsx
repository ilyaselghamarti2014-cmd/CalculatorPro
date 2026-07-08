import { useEffect } from "react";
import "./App.css";
import Calculator from "./components/Calculator";
import { initializeAds, showBanner } from "./services/admob";

function App() {
  useEffect(() => {
    const init = async () => {
      try {
        await initializeAds();
        await showBanner();
      } catch (err) {
        console.error("AdMob initialization failed:", err);
      }
    };

    init();
  }, []);

  return (
      <div className="app">
        <header className="header">
          <h1>Calculator Pro</h1>
          <p>Fast • Modern • Smart</p>
        </header>

        <main>
          <Calculator />
        </main>
      </div>
  );
}

export default App;