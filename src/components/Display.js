import { jsx as _jsx } from "react/jsx-runtime";
export default function Display({ value }) {
    return (_jsx("div", { className: "display", children: _jsx("span", { children: value }) }));
}
