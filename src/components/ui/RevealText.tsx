import { motion } from 'framer-motion';

interface RevealTextProps {
  lines: string[];
  delayStart?: number;
  lineDelay?: number;
  className?: string;
}

export function RevealText({ lines, delayStart = 0, lineDelay = 1.2, className = '' }: RevealTextProps) {
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {lines.map((line, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: delayStart + i * lineDelay,
            duration: 0.8,
            ease: 'easeOut',
          }}
          className={`font-nunito text-center leading-relaxed ${
            i === 0
              ? 'text-3xl md:text-4xl font-extrabold text-deep-rose'
              : i === lines.length - 1
                ? 'text-xl md:text-2xl font-bold text-rose mt-4'
                : 'text-xl md:text-2xl font-semibold text-[#4a3040]/90'
          }`}
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}
