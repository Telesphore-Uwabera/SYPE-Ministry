import { ReactNode } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { checkIsBot } from "@/lib/utils/botDetection";

type RevealDirection = "up" | "down" | "left" | "right" | "fade" | "zoom" | "flip";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "section" | "article" | "li" | "span";
}

const offsets: Record<RevealDirection, { x?: number; y?: number; scale?: number; rotateX?: number }> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: -60 },
  right: { x: 60 },
  fade: {},
  zoom: { scale: 0.92 },
  flip: { rotateX: 75 },
};

export default function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 0.85,
  once = true,
  amount = 0.15,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const isBot = checkIsBot();

  if (reduceMotion || isBot) {
    const Tag = as as any;
    return <Tag className={className}>{children}</Tag>;
  }

  const offset = offsets[direction];
  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: offset.x ?? 0,
      y: offset.y ?? 0,
      scale: offset.scale ?? 1,
      rotateX: offset.rotateX ?? 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const MotionTag = motion[as] as any;

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      style={direction === "flip" ? { perspective: 900 } : undefined}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  delay?: number;
  stagger?: number;
  direction?: RevealDirection;
  once?: boolean;
}

export function StaggerReveal({
  children,
  className = "",
  itemClassName = "",
  delay = 0,
  stagger = 0.12,
  direction = "up",
  once = true,
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const isBot = checkIsBot();

  if (reduceMotion || isBot) {
    return <div className={className}>{children}</div>;
  }

  const offset = offsets[direction];

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const item: Variants = {
    hidden: {
      opacity: 0,
      x: offset.x ?? 0,
      y: offset.y ?? 0,
      scale: offset.scale ?? 1,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15 }}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={item} className={itemClassName}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
