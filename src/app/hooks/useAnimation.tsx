import { Variants } from "framer-motion";

export const fadeInLeft = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
    x: -30,
  },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay,
    },
  },
});
export const fadeInRight = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
    x: 30,
  },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay,
    },
  },
});
export const fadeIn = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
  },
  whileInView: {
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay,
    },
  },
});
export const fadeInUp = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
    y: 40,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      delay,
    },
  },
});
export const slideIn = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
    y: 160,
    scale: 0.7,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 50,
      delay,
    },
  },
});
export const slideInLeft = (delay: number = 0): Variants => ({
  initial: {
    opacity: 0,
    x: 250,
    
  },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      delay,
    },
  },
});
