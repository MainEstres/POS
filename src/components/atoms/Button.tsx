import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "accent" | "glass" | "ghost" | "danger";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95",

                    /* Variants */
                    variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20",
                    variant === "accent" && "bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20",
                    variant === "glass" && "glass text-foreground hover:bg-white/40 border-white/20",
                    variant === "ghost" && "hover:bg-black/5 text-foreground",
                    variant === "danger" && "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20",

                    /* Sizes */
                    size === "sm" && "h-9 px-3 text-xs",
                    size === "md" && "h-11 px-6 py-2",
                    size === "lg" && "h-14 px-8 text-lg",
                    size === "icon" && "h-11 w-11",

                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
