export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] border border-[#D4AF37]/50 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-95 ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
