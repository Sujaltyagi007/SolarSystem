
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Info, Rocket, Gauge } from 'lucide-react';

interface ControlsUIProps {
  isPaused: boolean;
  speedMultiplier: number;
  showInfoPanel: boolean;
  onTogglePause: () => void;
  onSpeedChange: (speed: number) => void;
  onResetView: () => void;
  onToggleInfoPanel: () => void;
}

const ControlsUI = ({
  isPaused,
  speedMultiplier,
  showInfoPanel,
  onTogglePause,
  onSpeedChange,
  onResetView,
  onToggleInfoPanel,
}: ControlsUIProps) => {
  return (
    <motion.div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-20  "
    >
      <div className="glass-panel rounded-2xl px-4 py-3 flex items-center gap-4">
        {/* Logo/Title */}
        <div className="hidden sm:flex items-center gap-2 pr-4 border-r border-white/10">
          <Rocket className="w-5 h-5 text-primary" />
          <span className="font-orbitron font-semibold text-sm">Solar System</span>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={onTogglePause}
          className={`control-btn ${isPaused ? '' : 'control-btn-active'}`}
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? <Play size={18} /> : <Pause size={18} />}
          <span className="hidden sm:inline text-sm">
            {isPaused ? 'Play' : 'Pause'}
          </span>
        </button>

        {/* Speed Slider */}
        <div className="hidden md:flex items-center gap-3 px-2">
          <Gauge size={16} className="text-muted-foreground" />
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={speedMultiplier}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="solar-slider w-24"
          />
          <span className="text-xs text-muted-foreground w-12">
            {speedMultiplier.toFixed(1)}x
          </span>
        </div>

        {/* Reset View Button */}
        <button
          onClick={onResetView}
          className="control-btn"
          title="Reset View"
        >
          <RotateCcw size={18} />
          <span className="hidden sm:inline text-sm">Reset</span>
        </button>

        {/* Toggle Info Panel */}
        <button
          onClick={onToggleInfoPanel}
          className={`control-btn ${showInfoPanel ? 'control-btn-active' : ''}`}
          title="Toggle Info Panel"
        >
          <Info size={18} />
          <span className="hidden sm:inline text-sm">Info</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ControlsUI;
