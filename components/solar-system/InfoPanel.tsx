/**
 * Info Panel Component
 * 
 * Displays detailed information about the selected/hovered planet.
 * Features glassmorphic design with smooth animations.
 * Hidden on mobile by default, toggleable.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { X, Thermometer, Globe, Clock, Moon, Sparkles } from 'lucide-react';
import { PlanetData, sunData } from '@/data/planetsData';

interface InfoPanelProps {
  planet: PlanetData | null;
  showSun: boolean;
  isOpen: boolean;
  onClose: () => void;
}

const InfoPanel = ({ planet, showSun, isOpen, onClose }: InfoPanelProps) => {
  // Show sun info when no planet is selected/hovered
  const displayData = planet || (showSun ? sunData : null);

  return (
    <AnimatePresence>
      {isOpen && displayData && (
        <motion.div
          // initial={{ opacity: 0, x: 100 }}
          // animate={{ opacity: 1, x: 0 }}
          // exit={{ opacity: 0, x: 100 }}
          // transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-4 top-[50%] -translate-y-1/2 w-80 max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide z-20"
        >
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-orbitron font-bold text-glow">
                  {displayData.name}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {displayData.description}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} className="text-muted-foreground" />
              </button>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            {/* Stats Grid */}
            <div className="space-y-3">
              {'diameter' in displayData && (
                <StatRow
                  icon={<Globe size={16} />}
                  label="Diameter"
                  value={(displayData as PlanetData).diameter}
                />
              )}

              {'distanceFromSun' in displayData && (
                <StatRow
                  icon={<Sparkles size={16} />}
                  label="Distance from Sun"
                  value={(displayData as PlanetData).distanceFromSun}
                />
              )}

              {'orbitalPeriod' in displayData && (
                <StatRow
                  icon={<Clock size={16} />}
                  label="Orbital Period"
                  value={(displayData as PlanetData).orbitalPeriod}
                />
              )}

              {'rotationPeriod' in displayData && (
                <StatRow
                  icon={<Clock size={16} />}
                  label="Rotation Period"
                  value={(displayData as PlanetData).rotationPeriod}
                />
              )}

              {'moons' in displayData && (
                <StatRow
                  icon={<Moon size={16} />}
                  label="Known Moons"
                  value={(displayData as PlanetData).moons.toString()}
                />
              )}

              {'avgTemperature' in displayData && (
                <StatRow
                  icon={<Thermometer size={16} />}
                  label="Avg. Temperature"
                  value={(displayData as PlanetData).avgTemperature}
                />
              )}

              {'temperature' in displayData && (
                <StatRow
                  icon={<Thermometer size={16} />}
                  label="Surface Temperature"
                  value={(displayData as any).temperature}
                />
              )}
            </div>

            {/* Fun Fact */}
            <div className="bg-primary/10 rounded-xl p-4 border border-primary/20">
              <p className="text-xs font-semibold text-primary mb-1">
                ✨ Fun Fact
              </p>
              <p className="text-sm text-foreground/90">
                {displayData.funFact}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface StatRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const StatRow = ({ icon, label, value }: StatRowProps) => (
  <div className="flex items-center gap-3">
    <div className="text-primary">{icon}</div>
    <div className="flex-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  </div>
);

export default InfoPanel;
