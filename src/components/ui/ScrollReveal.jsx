"use client";
import { motion } from 'framer-motion';

/**
 * Componente reutilizável para efeito Scroll Reveal com Framer Motion.
 * Suporta direções ("up", "down", "left", "right", "zoom", "fade"),
 * atraso configurável (delay), duração, distância e suporte a stagger.
 */
export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  distance = 32,
  once = true,
  amount = 0.15,
  className = "",
  style = {},
  scale = 0.94,
  as = "div",
  ...props
}) {
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance, x: 0, scale: 1 };
      case "down":
        return { opacity: 0, y: -distance, x: 0, scale: 1 };
      case "left":
        return { opacity: 0, x: distance, y: 0, scale: 1 };
      case "right":
        return { opacity: 0, x: -distance, y: 0, scale: 1 };
      case "zoom":
        return { opacity: 0, scale, x: 0, y: 0 };
      case "fade":
      case "none":
        return { opacity: 0, x: 0, y: 0, scale: 1 };
      default:
        return { opacity: 0, y: distance, x: 0, scale: 1 };
    }
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={getInitialPosition()}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        transition: {
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      viewport={{ once, amount }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * Container para efeito Scroll Reveal em cascata (Stagger) de múltiplos elementos.
 */
export function ScrollRevealGroup({
  children,
  staggerDelay = 0.12,
  delayChildren = 0,
  once = true,
  amount = 0.15,
  className = "",
  style = {},
  as = "div",
  ...props
}) {
  const Component = motion[as] || motion.div;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <Component
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * Item individual dentro de um ScrollRevealGroup para receber a animação coordenada.
 */
export function ScrollRevealItem({
  children,
  direction = "up",
  distance = 30,
  duration = 0.6,
  scale = 0.94,
  className = "",
  style = {},
  ...props
}) {
  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance, x: 0, scale: 1 };
      case "down":
        return { opacity: 0, y: -distance, x: 0, scale: 1 };
      case "left":
        return { opacity: 0, x: distance, y: 0, scale: 1 };
      case "right":
        return { opacity: 0, x: -distance, y: 0, scale: 1 };
      case "zoom":
        return { opacity: 0, scale, x: 0, y: 0 };
      case "fade":
        return { opacity: 0, x: 0, y: 0, scale: 1 };
      default:
        return { opacity: 0, y: distance, x: 0, scale: 1 };
    }
  };

  const itemVariants = {
    hidden: getInitialPosition(),
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
