export const slideFromBottom = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

export const flipY = (direction: "left" | "right") => ({
  hidden: {
    opacity: 0,
    rotateY: direction === "left" ? -90 : 90,
  },
  visible: {
    opacity: 1,
    rotateY: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
});

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.2 as const,
  margin: "0px 0px -50px 0px" as const,
};
