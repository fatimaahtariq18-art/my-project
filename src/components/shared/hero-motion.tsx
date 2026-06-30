export const heroBackgroundMotion = {
  initial: { opacity: 0, scale: 1.1 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1 },
  transition: {
    duration: 0.8,
    ease: "easeInOut",
  },
};

export const heroTextMotion = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -40 },
  transition: {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  },
};

export const heroCardMotion = {
  active: {
    scale: 1,
    opacity: 1,
  },
  inactive: {
    scale: 0.92,
    opacity: 0.5,
  },
  transition: {
    duration: 0.4,
    ease: "easeInOut",
  },
};