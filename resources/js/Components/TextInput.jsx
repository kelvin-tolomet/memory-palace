import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export default forwardRef(function TextInput(
    { type = 'text', className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                'bg-slate-950 border-white/10 text-white rounded-xl p-4 focus:ring-[#D4AF37] focus:border-[#D4AF37] placeholder-slate-700 transition-all ' +
                className
            }
            ref={localRef}
        />
    );
});
