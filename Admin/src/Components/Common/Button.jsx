import React from "react"

const Button = ({
	children,
	onClick,
	type = "button",
	className = "",
	disabled = false,
}) => {
	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={`
        w-full
        flex items-center gap-3
        px-4 py-2
        bg-orange-500
        text-white
        text-sm
        rounded-lg
        transition-colors
        hover:bg-orange-600
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
		>
			{children}
		</button>
	)
}

export default Button
