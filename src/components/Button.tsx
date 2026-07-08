type ButtonProps = {
    label: string;
    onClick: () => void;
};

export default function Button({ label, onClick }: ButtonProps) {
    const getClassName = () => {
        if (label === "=") return "btn equals";

        if (
            label === "+" ||
            label === "-" ||
            label === "*" ||
            label === "/" ||
            label === "%" ||
            label === "C" ||
            label === "⌫"
        ) {
            return "btn operator";
        }

        return "btn";
    };

    return (
        <button
            className={getClassName()}
            onClick={onClick}
        >
            {label}
        </button>
    );
}