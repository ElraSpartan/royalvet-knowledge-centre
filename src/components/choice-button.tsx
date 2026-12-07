"use client";

import { useFormStatus } from "react-dom";

export function ChoiceButton({
  name,
  value,
  className,
  children,
  pressed,
  testId,
}: {
  name: string;
  value: string;
  className: string;
  children: React.ReactNode;
  pressed?: boolean;
  testId?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      name={name}
      value={value}
      className={className}
      disabled={pending}
      aria-pressed={pressed}
      data-testid={testId}
    >
      {children}
    </button>
  );
}
