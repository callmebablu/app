import React from "react";

export function Card({ className = "", children }) {
  return (
    <div className={`rounded-2xl border border-gray-200 bg-white shadow-[var(--shadow-soft)] ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children }) {
  return <div className={`p-4 border-b ${className}`}>{children}</div>;
}

export function CardContent({ className = "", children }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

export function CardFooter({ className = "", children }) {
  return <div className={`p-4 border-t ${className}`}>{children}</div>;
}
