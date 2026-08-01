import React from 'react';
import { Button } from '../common/Button';
import { Play, Pause, RotateCcw, SkipForward, SkipBack } from 'lucide-react';

interface StudyControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onNext: () => void;
  onPrevious: () => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
  autoPlaySpeed: number;
  onSpeedChange: (speed: number) => void;
}

export const StudyControls: React.FC<StudyControlsProps> = ({
  isPlaying,
  onPlayPause,
  onReset,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious,
  autoPlaySpeed,
  onSpeedChange,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 p-4 bg-white rounded-xl shadow-sm">
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onPrevious}
          disabled={!canGoPrevious}
        >
          <SkipBack className="w-4 h-4" />
        </Button>

        <Button
          variant={isPlaying ? 'secondary' : 'primary'}
          size="md"
          onClick={onPlayPause}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onNext}
          disabled={!canGoNext}
        >
          <SkipForward className="w-4 h-4" />
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onReset}
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm text-secondary-600">Speed:</label>
        <select
          value={autoPlaySpeed}
          onChange={(e) => onSpeedChange(parseInt(e.target.value))}
          className="px-2 py-1 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        >
          <option value={2000}>2s</option>
          <option value={3000}>3s</option>
          <option value={5000}>5s</option>
          <option value={8000}>8s</option>
        </select>
      </div>
    </div>
  );
};