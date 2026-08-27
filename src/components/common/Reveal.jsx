import { motion } from "framer-motion";

const revealTransition = {
  duration: 0.52,
  ease: [0.22, 1, 0.36, 1],
};

const MOTION_ELEMENTS = {
  article: motion.article,
  div: motion.div,
  li: motion.li,
  section: motion.section,
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  amount = 0.2,
  as = "div",
  ...rest
}) {
  const MotionElement = MOTION_ELEMENTS[as] ?? motion.div;

  return (
    <MotionElement
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ ...revealTransition, delay }}
      {...rest}
    >
      {children}
    </MotionElement>
  );
}
