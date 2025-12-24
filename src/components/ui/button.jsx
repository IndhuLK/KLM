import React from "react";

export const Button = React.forwardRef(({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

    const variants = {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90 bg-[#EC3338] text-white hover:bg-[#d12b2f]",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 bg-red-500 text-white",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground border-gray-200 hover:bg-gray-100",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 bg-gray-100 text-gray-900",
        ghost: "hover:bg-accent hover:text-accent-foreground hover:bg-gray-100",
        link: "text-primary underline-offset-4 hover:underline text-[#EC3338]",
    };

    const sizes = {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
    };

    const variantStyles = variants[variant] || variants.default;
    const sizeStyles = sizes[size] || sizes.default;

    return (
        <button
            className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className || ""}`}
            ref={ref}
            {...props}
        />
    );
});
Button.displayName = "Button";
