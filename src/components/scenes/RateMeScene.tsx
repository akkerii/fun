import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState, useCallback, useRef, useEffect } from 'react';
import { useGameStore } from '../../stores/game-store';
import { triggerConfetti } from '../effects/Confetti';

export function RateMeScene() {
  const setScene = useGameStore((s) => s.setScene);
  const setTransitioning = useGameStore((s) => s.setTransitioning);

  const [attempts, setAttempts] = useState(0);
  const [done, setDone] = useState(false);
  const sliderValue = useMotionValue(1); // 0–1 range mapped to 1–10
  const displayValue = useTransform(sliderValue, [0, 1], [1, 10]);
  const [displayNum, setDisplayNum] = useState(10);
  const isDragging = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Sync display number
  useEffect(() => {
    const unsub = displayValue.on('change', (v) => setDisplayNum(Math.round(v)));
    return unsub;
  }, [displayValue]);

  // Spring back to 10 when user releases
  const snapBack = useCallback(() => {
    if (done) return;
    const currentVal = sliderValue.get();
    if (currentVal < 0.95) {
      setAttempts((a) => a + 1);
    }
    animate(sliderValue, 1, { type: 'spring', stiffness: 400, damping: 20 });
  }, [sliderValue, done]);

  // Handle done state
  useEffect(() => {
    if (attempts >= 3 && !done) {
      setDone(true);
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      triggerConfetti(cx, cy);

      setTimeout(() => {
        setTransitioning(true);
        setTimeout(() => {
          setScene('finale');
          setTransitioning(false);
        }, 700);
      }, 2500);
    }
  }, [attempts, done, setScene, setTransitioning]);

  // Pointer handling for the custom slider
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (done) return;
      isDragging.current = true;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    },
    [done]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current || done) return;
      updateFromPointer(e.clientX);
    },
    [done]
  );

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    snapBack();
  }, [snapBack]);

  const updateFromPointer = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    sliderValue.set(fraction);
  };

  const getMessage = () => {
    if (attempts === 0) return null;
    if (attempts === 1) return 'Nice try 😏';
    if (attempts === 2) return 'It always goes back to 10 💕';
    return "That's what I thought 😏";
  };

  const thumbX = useTransform(sliderValue, [0, 1], ['0%', '100%']);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 gap-8">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key="slider"
            className="flex flex-col items-center gap-8 w-full"
            style={{ maxWidth: 360 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <motion.h2
              className="font-nunito font-extrabold text-2xl md:text-4xl text-center text-deep-rose"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 18 }}
            >
              Rate how much you love me 💕
            </motion.h2>

            {/* Big number display */}
            <motion.div
              className="font-nunito font-extrabold text-7xl md:text-8xl text-deep-rose"
              key={displayNum}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 15 }}
            >
              {displayNum}
            </motion.div>

            {/* Custom slider track */}
            <div className="w-full px-2">
              <div
                ref={trackRef}
                className="relative h-3 rounded-full cursor-pointer touch-none"
                style={{
                  background: 'linear-gradient(90deg, rgba(255,143,171,0.3), rgba(255,143,171,0.8))',
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {/* Fill */}
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: thumbX,
                    background: 'linear-gradient(90deg, #FF8FAB, #D4A5FF)',
                  }}
                />
                {/* Thumb */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-7 h-7 rounded-full shadow-lg pointer-events-none"
                  style={{
                    left: thumbX,
                    x: '-50%',
                    background: 'linear-gradient(135deg, #FF8FAB, #D4A5FF)',
                    boxShadow: '0 2px 12px rgba(255,143,171,0.5)',
                  }}
                />
              </div>
              {/* Labels */}
              <div className="flex justify-between mt-2 font-nunito font-semibold text-sm text-[#4a3040]/50">
                <span>1</span>
                <span>10</span>
              </div>
            </div>

            {/* Message */}
            <div className="h-8 flex items-center">
              <AnimatePresence mode="wait">
                {getMessage() && (
                  <motion.p
                    key={getMessage()}
                    className="font-nunito font-bold text-lg text-rose text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {getMessage()}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            <motion.h2
              className="font-nunito font-extrabold text-4xl md:text-6xl text-center text-deep-rose"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.6, repeat: 2, ease: 'easeInOut' }}
            >
              That's what I thought 😏
            </motion.h2>
            <motion.div
              className="font-nunito font-extrabold text-8xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 12 }}
            >
              10
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
