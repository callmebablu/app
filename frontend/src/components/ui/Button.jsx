import React from "react";

export default function Button({
  as: Tag = "button",
  variant = "primary", // "primary" | "ghost" | "danger"
  size = "md", // "sm" | "md" | "lg"
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}) {
  const base = "btn inline-flex items-center justify-center rounded-2xl font-medium transition shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500";
  const variants = {
    primary: "bg-brand-500 text-white hover:bg-brand-600",
    ghost: "bg-transparent hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-5 py-2.5 text-base",
  };

  const isDisabled = disabled || loading;

  return (
    <Tag
      className={`${base} ${variants[variant]} ${sizes[size]} ${isDisabled ? "opacity-70 cursor-not-allowed" : ""} ${className}`}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      {...props}
    >
      {loading && (
        <svg
          className="mr-2 h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
          <path d="M22 12a10 10 0 0 1-10 10" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      )}
      {children}
    </Tag>
  );
}
