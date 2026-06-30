// Hero Background Animation
export const heroBackgroundMotion = {
  initial: { opacity: 0, scale: 1.1 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1 },
  transition: {
    duration: 0.8,
  },
};

// Hero Text Motion
export const heroTextMotion = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -40 },
  transition: {
    duration: 0.6,
  },
};

// Hero Card Motion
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
  },
};

// Slider Background Animation
export const sliderBackgroundMotion = {
  initial: { opacity: 0, scale: 1.1 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: {
    duration: 0.8,
  },
};

// Slider Text Content Animation
export const sliderTextMotion = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -40 },
  transition: {
    duration: 0.6,
  },
};

// Slider Card Animation
export const sliderCardMotion = {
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
  },
};

// Slider Dot Animation
export const sliderDotMotion = {
  active: {
    width: "2rem",
    backgroundColor: "rgb(var(--color-primary))",
  },
  inactive: {
    width: "0.5rem",
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
  transition: {
    duration: 0.3,
  },
};
