import type { ReactNode } from "react";
import { cn } from "../utils/cn";

type ButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const Button = ({ children, disabled, onClick, className }: ButtonProps) => {
  return (
    <button
     onClick={onClick}
     disabled = {disabled} 
     className = { cn(
        "h-12 px-8 enabled:cursor-pointer rounded-full disabled:opacity-50 disabled:cursor-not-allowed flex gap-2 items-center justify-center bg-orange-500 text-white enabled:hover:bg-orange-600",
     className,
     ) }>
          {children}
    </button>
  )
}

export default Button
