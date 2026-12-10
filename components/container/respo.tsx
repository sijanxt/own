import type { HTMLAttributes } from "react";

export default function Respo({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={`mx-auto w-full max-w-9xl px-4 ${className}`}>
      {children}
    </div>
  );
}
