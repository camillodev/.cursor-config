import { Button as UIButton } from "@/components/ui/button";
import type { ButtonProps as UIButtonProps } from "@/components/ui/button";

/**
 * Atom: Button Component
 * Basic button component following Atomic Design principles
 */
export type ButtonProps = UIButtonProps;

export function Button(props: ButtonProps) {
  return <UIButton {...props} />;
}

