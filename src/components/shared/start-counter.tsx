import { animate } from "framer-motion";

export function StartCounter(
  target: number,
  duration: number,
  setValue: (value: number) => void
) {
  return animate(0, target, {
    duration,
    ease: "easeOut",
    onUpdate(value) {
      setValue(Math.floor(value));
    },
  });
}