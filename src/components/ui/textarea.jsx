import React from "react";

export const Textarea = React.forwardRef(({ className, ...props }, ref) => {
    return (
        <textarea
            className={`flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 border-gray-200 focus:ring-[#EC3338] ${className || ""}`}
            ref={ref}
            {...props}
        />
    );
});
Textarea.displayName = "Textarea";
