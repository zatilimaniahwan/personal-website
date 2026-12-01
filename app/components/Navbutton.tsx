import type { ReactNode } from "react";
import { NavLink } from "react-router";

type Props = {
  to: string;
  label: string;
  end?: boolean;
  className?: string;
  children?: ReactNode;
};
export function NavButton({
  to,
  label,
  end = false,
  className,
  children,
}: Props) {
  return (
    <NavLink to={to} end={end} className={className}>
      {label}
      {children}
    </NavLink>
  );
}
