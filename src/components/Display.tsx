type DisplayProps = {
    value: string;
};

export default function Display({ value }: DisplayProps) {
    return (
        <div className="display">
            <span>{value}</span>
        </div>
    );
}