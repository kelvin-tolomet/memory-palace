export default function DangerButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center px-8 py-3 bg-red-600/10 border border-red-500/20 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] text-red-400 transition-all duration-300 hover:bg-red-600/20 hover:border-red-500/40 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-95 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
