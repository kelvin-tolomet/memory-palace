export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}) {
    return (
        <label
            {...props}
            className={
                `block text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-2 ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}
