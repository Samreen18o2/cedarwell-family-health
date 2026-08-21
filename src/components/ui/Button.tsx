import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "sage";
  children: ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<"a"> &
  ComponentPropsWithoutRef<"button">;

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    variant === "primary"
      ? "btn-primary"
      : variant === "sage"
        ? "btn-sage"
        : "btn-secondary";
  const classes = `${base} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...(props as ComponentPropsWithoutRef<"a">)}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(props as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
