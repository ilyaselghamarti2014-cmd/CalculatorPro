import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
            }
            catch (err) {
                console.error("AdMob initialization failed:", err);
            }
        };
        init();
    }, []);
    return (_jsxs("div", { className: "app", children: [_jsxs("header", { className: "header", children: [_jsx("h1", { children: "Calculator Pro" }), _jsx("p", { children: "Fast \u2022 Modern \u2022 Smart" })] }), _jsx("main", { children: _jsx(Calculator, {}) })] }));
}
export default App;
