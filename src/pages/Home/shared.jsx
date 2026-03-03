import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  useInView,
} from "framer-motion";

export const COLOR = {
  indigo: {
    badge: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    icon: "bg-indigo-600",
    text: "text-indigo-500",
    border: "border-indigo-100",
    glow: "rgba(99,102,241,0.12)",
    accent: "#6366f1",
  },
  sky: {
    badge: "bg-sky-50 text-sky-600 ring-sky-100",
    icon: "bg-sky-500",
    text: "text-sky-500",
    border: "border-sky-100",
    glow: "rgba(14,165,233,0.12)",
    accent: "#0ea5e9",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    icon: "bg-emerald-500",
    text: "text-emerald-500",
    border: "border-emerald-100",
    glow: "rgba(16,185,129,0.12)",
    accent: "#10b981",
  },
  amber: {
    badge: "bg-amber-50 text-amber-600 ring-amber-100",
    icon: "bg-amber-500",
    text: "text-amber-500",
    border: "border-amber-100",
    glow: "rgba(245,158,11,0.12)",
    accent: "#f59e0b",
  },
  violet: {
    badge: "bg-violet-50 text-violet-600 ring-violet-100",
    icon: "bg-violet-500",
    text: "text-violet-500",
    border: "border-violet-100",
    glow: "rgba(139,92,246,0.12)",
    accent: "#8b5cf6",
  },
  rose: {
    badge: "bg-rose-50 text-rose-600 ring-rose-100",
    icon: "bg-rose-500",
    text: "text-rose-500",
    border: "border-rose-100",
    glow: "rgba(244,63,94,0.12)",
    accent: "#f43f5e",
  },
  salmon: {
    badge: "bg-[#fff4ee] text-[#c4563a] ring-[#ffdacf]",
    icon: "bg-[#f87171]",
    text: "text-[#ef4444]",
    border: "border-[#ffd6cd]",
    glow: "rgba(248,113,113,0.15)",
    accent: "#f87171",
  },
  tomato: {
    badge: "bg-[#ffe0de] text-[#b63724] ring-[#ffc7c1]",
    icon: "bg-[#ef4444]",
    text: "text-[#dc2626]",
    border: "border-[#ffb9b3]",
    glow: "rgba(239,68,68,0.15)",
    accent: "#ef4444",
  },
  broccoli: {
    badge: "bg-[#ecfdf3] text-[#1f9d4b] ring-[#c6f6d5]",
    icon: "bg-[#22c55e]",
    text: "text-[#16a34a]",
    border: "border-[#d9fdd4]",
    glow: "rgba(34,197,94,0.15)",
    accent: "#22c55e",
  },
  tamago: {
    badge: "bg-[#fff7cc] text-[#a16207] ring-[#ffe8a1]",
    icon: "bg-[#facc15]",
    text: "text-[#d97706]",
    border: "border-[#ffe8a0]",
    glow: "rgba(250,204,21,0.18)",
    accent: "#facc15",
  },
  edamame: {
    badge: "bg-[#ecfdf3] text-[#226c4b] ring-[#c7eed7]",
    icon: "bg-[#10b981]",
    text: "text-[#059669]",
    border: "border-[#c1f5da]",
    glow: "rgba(16,185,129,0.15)",
    accent: "#10b981",
  },
  pork: {
    badge: "bg-[#fff1f2] text-[#be185d] ring-[#ffd6e0]",
    icon: "bg-[#fb7185]",
    text: "text-[#ec4899]",
    border: "border-[#ffd4dc]",
    glow: "rgba(251,113,133,0.16)",
    accent: "#fb7185",
  },
};

export function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className = "", glow }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: "50%", y: "50%" });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 28 });
  const sy = useSpring(y, { stiffness: 280, damping: 28 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-5deg", "5deg"]);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    x.set(nx - 0.5);
    y.set(ny - 0.5);
    setMousePos({ x: `${nx * 100}%`, y: `${ny * 100}%` });
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }}
      className={className}
    >
      <AnimatePresence>
        {hovered && glow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 rounded-2xl z-0"
            style={{
              background: `radial-gradient(280px circle at ${mousePos.x} ${mousePos.y}, ${glow} 0%, transparent 70%)`,
            }}
          />
        )}
      </AnimatePresence>
      {children}
    </motion.div>
  );
}
