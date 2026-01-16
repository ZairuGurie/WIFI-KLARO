interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  type = 'button'
}: ButtonProps) {
  const baseClasses = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = variant === 'primary' 
    ? 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-lg' 
    : 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500'

  return (
    <button 
      className={`${baseClasses} ${variantClasses}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  )
}