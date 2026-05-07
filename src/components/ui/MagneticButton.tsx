"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  forwardRef,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

type CommonProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

type ConflictingMotionProps =
  | "ref"
  | "onMouseMove"
  | "onMouseLeave"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onDrop";

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingMotionProps> & {
    href?: undefined;
  };

type AsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, ConflictingMotionProps> & {
    href: string;
  };

type MagneticProps = AsButton | AsAnchor;

function useMagnetic(strength: number) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.6 });

  const onMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { sx, sy, onMove, onLeave };
}

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";

export const MagneticButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  MagneticProps
>(function MagneticButton(props, ref) {
  const { children, strength = 0.35, className, ...rest } = props;
  const { sx, sy, onMove, onLeave } = useMagnetic(strength);

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as AsAnchor;
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        style={{ x: sx, y: sy }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor="hover"
        className={cn(baseClass, className)}
        {...anchorRest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
      className={cn(baseClass, className)}
      {...(rest as AsButton)}
    >
      {children}
    </motion.button>
  );
});
