"use client";
import { motion, MotionConfig } from "framer-motion";

export default function Reveal({ children, className }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
