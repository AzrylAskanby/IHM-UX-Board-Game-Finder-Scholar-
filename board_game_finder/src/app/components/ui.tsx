type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string; children?: React.ReactNode }
export function Button({ children, className = "", ...rest }: ButtonProps) {
  return (
    <button {...rest} className={`px-4 py-2 rounded ${className}`}>
      {children}
    </button>
  )
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { className?: string }
export function Input(props: InputProps) {
  const { className = "", ...rest } = props
  return <input {...rest} className={`px-3 py-2 rounded border ${className}`} />
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { className?: string }
export function Textarea(props: TextareaProps) {
  const { className = "", ...rest } = props
  return <textarea {...rest} className={`px-3 py-2 rounded border ${className}`} />
}
