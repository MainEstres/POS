import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: "glass" | "solid";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "glass", ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "rounded-2xl p-6",
                    variant === "glass" && "glass shadow-xl shadow-black/5",
                    variant === "solid" && "bg-white border border-neutral/20 shadow-sm",
                    className
                )}
                {...props}
            />
        );
    }
);

Card.displayName = "Card";

export { Card };
