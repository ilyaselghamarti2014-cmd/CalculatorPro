import { jsx as _jsx } from "react/jsx-runtime";
export default function Button({ label, onClick }) {
    const getClassName = () => {
        if (label === "=")
            return "btn equals";
        if (label === "+" ||
            label === "-" ||
            label === "*" ||
            label === "/" ||
            label === "%" ||
            label === "C" ||
            label === "⌫") {
            return "btn operator";
        }
        return "btn";
    };
    return (_jsx("button", { className: getClassName(), onClick: onClick, children: label }));
}
