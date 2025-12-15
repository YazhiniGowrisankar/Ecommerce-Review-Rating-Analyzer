import React from "react";

export function Card({ children, className }) {
  return (
    <div className={`rounded-lg border p-4 shadow-md ${className}`}>
      {children}
    </div>
  );
}
