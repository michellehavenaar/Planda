import type { ReactNode } from "react";

interface CardProps {
  title: string;
  children: ReactNode;
}

export default function Card({ title, children }: CardProps) {
  return (
    <div className="rounded-lg bg-gray-500 p-6 m-6 shadow-xl">
      <h2 className="mb-4">{title}</h2>
      <div>{children}</div>
    </div>
  );
}
