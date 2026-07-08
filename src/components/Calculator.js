import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Display from "./Display";
import Button from "./Button";
import { increaseOperationCounter } from "../services/admob";
const buttons = [
    "C",
    "⌫",
    "%",
    "/",
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
];
export default function Calculator() {
    const [display, setDisplay] = useState("0");
    const calculate = async () => {
        try {
            const result = Function('"use strict"; return (' + display + ")")();
            setDisplay(result.toString());
            // يزيد العداد، وإذا وصل 5 عمليات
            // ومرت دقيقة، سيظهر إعلان Interstitial
            await increaseOperationCounter();
        }
        catch {
            setDisplay("Error");
        }
    };
    const handleClick = async (value) => {
        if (value === "C") {
            setDisplay("0");
            return;
        }
        if (value === "⌫") {
            if (display.length <= 1) {
                setDisplay("0");
            }
            else {
                setDisplay(display.slice(0, -1));
            }
            return;
        }
        if (value === "=") {
            await calculate();
            return;
        }
        if (display === "0" || display === "Error") {
            setDisplay(value);
        }
        else {
            setDisplay(display + value);
        }
    };
    return (_jsxs("div", { className: "calculator", children: [_jsx(Display, { value: display }), _jsx("div", { className: "buttons", children: buttons.map((btn) => (_jsx(Button, { label: btn, onClick: () => handleClick(btn) }, btn))) })] }));
}
