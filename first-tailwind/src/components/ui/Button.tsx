import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

const base =
  "w-full inline-flex justify-center items-center rounded-md text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";
const variants = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 focus:ring-blue-500",
  ghost:
    "bg-transparent text-blue-600 hover:bg-blue-50 active:bg-blue-100 focus:ring-blue-500",
};

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className} py-2`}
      {...props}
    />
  );
}
