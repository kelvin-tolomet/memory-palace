export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p
            {...props}
            className={'text-[10px] font-bold uppercase tracking-widest text-red-500 mt-2 ' + className}
        >
            {message}
        </p>
    ) : null;
}
