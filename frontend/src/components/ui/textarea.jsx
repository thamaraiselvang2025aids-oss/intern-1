import * as React from "react";

const Textarea = React.forwardRef(
    ({ className = "", ...props }, ref) => {
        return (
            <textarea
                ref={ref}
                className={`flex min-h-[80px] w-full rounded-md border bg-background px-3 py-2 text-sm ${className}`}
                {...props}
            />
        );
    }
);

Textarea.displayName = "Textarea";

export { Textarea };