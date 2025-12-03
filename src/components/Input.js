import styles from './Input.module.css'

export default function Input({
    label,
    type = 'text',
    error,
    className = '',
    ...props
}) {
    return (
        <div className={`${styles.inputGroup} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            <input
                type={type}
                className={`${styles.input} ${error ? styles.error : ''}`}
                {...props}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    )
}

export function Textarea({ label, error, className = '', ...props }) {
    return (
        <div className={`${styles.inputGroup} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            <textarea
                className={`${styles.textarea} ${error ? styles.error : ''}`}
                {...props}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    )
}

export function Select({ label, error, children, className = '', ...props }) {
    return (
        <div className={`${styles.inputGroup} ${className}`}>
            {label && <label className={styles.label}>{label}</label>}
            <select
                className={`${styles.select} ${error ? styles.error : ''}`}
                {...props}
            >
                {children}
            </select>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    )
}
