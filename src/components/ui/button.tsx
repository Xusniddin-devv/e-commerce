"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "outline" | "glow";
    size?: "sm" | "md" | "lg" | "xl";
    isLoading?: boolean;
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = "primary",
            size = "md",
            isLoading = false,
            disabled,
            children,
            asChild = false,
            ...props
        },
        ref
    ) => {
        const baseStyles = `
      relative inline-flex items-center justify-center font-medium
      transition-all duration-300 ease-out
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      disabled:opacity-50 disabled:pointer-events-none
      active:scale-[0.98]
    `;

        const variants = {
            primary: `
        bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4]
        text-white
        hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]
        focus-visible:ring-[#8b5cf6]
      `,
            secondary: `
        bg-white/5 backdrop-blur-sm
        text-white
        border border-white/10
        hover:bg-white/10 hover:border-white/20
        focus-visible:ring-white/20
      `,
            ghost: `
        bg-transparent
        text-white/70
        hover:text-white hover:bg-white/5
        focus-visible:ring-white/20
      `,
            outline: `
        bg-transparent
        text-white
        border border-white/20
        hover:bg-white/5 hover:border-white/30
        focus-visible:ring-white/20
      `,
            glow: `
        bg-[#8b5cf6]
        text-white
        shadow-[0_0_20px_rgba(139,92,246,0.4)]
        hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]
        hover:bg-[#9d6ff8]
        focus-visible:ring-[#8b5cf6]
      `,
        };

        const sizes = {
            sm: "h-8 px-3 text-sm rounded-lg gap-1.5",
            md: "h-10 px-5 text-sm rounded-xl gap-2",
            lg: "h-12 px-6 text-base rounded-xl gap-2.5",
            xl: "h-14 px-8 text-lg rounded-2xl gap-3",
        };

        // If asChild is true, render Slot and pass className to the child
        if (asChild) {
            return (
                <Slot
                    ref={ref}
                    className={cn(baseStyles, variants[variant], sizes[size], className)}
                    {...props}
                >
                    {children}
                </Slot>
            );
        }

        // Regular button rendering
        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                disabled={disabled || isLoading}
                {...props}
            >
                {isLoading && (
                    <svg
                        className="animate-spin h-4 w-4 mr-2"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                )}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button, type ButtonProps };
