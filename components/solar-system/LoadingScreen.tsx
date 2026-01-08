/**
 * Loading Screen Component
 * 
 * Displays while textures are being loaded.
 * Shows progress bar and loading status.
 * Uses useProgress hook from drei to track loading.
 */

import { motion } from 'framer-motion';
import { useProgress } from '@react-three/drei';
import { Rocket } from 'lucide-react';

const LoadingScreen = () => {
  const { progress, loaded, total } = useProgress();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
    >
      {/* Animated rocket icon */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mb-8"
      >
        <Rocket size={64} className="text-primary" />
      </motion.div>

      {/* Title */}
      <h1 className="font-orbitron text-3xl font-bold mb-2 text-glow">
        Solar System
      </h1>
      <p className="text-muted-foreground mb-8">
        Loading celestial bodies...
      </p>

      {/* Progress bar container */}
      <div className="w-64 h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
          style={{ width: `${progress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Progress text */}
      <p className="text-sm text-muted-foreground mt-4">
        {loaded} / {total} textures loaded ({Math.round(progress)}%)
      </p>

      {/* Tips */}
      <motion.p
        key={Math.floor(progress / 25)}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-8 text-xs text-muted-foreground max-w-sm text-center px-4"
      >
        {progress < 25 && "Tip: Click on any planet to see detailed information"}
        {progress >= 25 && progress < 50 && "Tip: Use your mouse to rotate and zoom the view"}
        {progress >= 50 && progress < 75 && "Tip: Adjust the speed slider to control orbital velocity"}
        {progress >= 75 && "Tip: Press the pause button to freeze the simulation"}
      </motion.p>
    </motion.div>
  );
};

export default LoadingScreen;
