import {ArrowRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, SkipBack, SkipForward} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {ExecutedStep} from '../algorithms/types';

interface AnimationStageProps {
  activeExecution: ExecutedStep | null;
  activeStepIndex: number;
  totalSteps: number;
  frameIndex: number;
  isPlaying: boolean;
  speed: 0.5 | 1 | 2;
  onSetFrameIndex: (idx: number) => void;
  onTogglePlay: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onResetFrame: () => void;
  onChangeSpeed: (speed: 0.5 | 1 | 2) => void;
  onSelectStep: (idx: number) => void;
}

const SPEEDS: Array<0.5 | 1 | 2> = [0.5, 1, 2];

export function AnimationStage({
  activeExecution,
  activeStepIndex,
  totalSteps,
  frameIndex,
  isPlaying,
  speed,
  onSetFrameIndex,
  onTogglePlay,
  onStepBack,
  onStepForward,
  onResetFrame,
  onChangeSpeed,
  onSelectStep,
}: AnimationStageProps) {
  if (!activeExecution) {
    return (
      <section data-tour="animation" className="d-flex min-h-72 flex-column align-items-center justify-content-center rounded-xl border border-ctp-surface0 bg-ctp-base p-4 text-center">
        <h2 className="font-display fs-lg fw-semibold text-ctp-text">Animation Stage</h2>
        <p className="mt-2 max-w-md fs-sm text-ctp-subtext0">
          Click Add Operation in the Recipe panel above or load a saved recipe to watch text transform step by step.
        </p>
      </section>
    );
  }

  const {algorithm, trace, input, effectiveParams, isInverted} = activeExecution;
  const totalFrames = trace.frames.length;
  const safeFrameIndex = Math.min(frameIndex, Math.max(0, totalFrames - 1));
  const currentFrame = trace.frames[safeFrameIndex];
  const Visualizer = algorithm.Visualizer;

  return (
    <section data-tour="animation" className="d-flex flex-column overflow-hidden rounded-xl border border-ctp-surface0 bg-ctp-base">
      {/* Stage Header */}
      <div data-tour="stage-header" className="d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom border-ctp-surface0 px-20px py-3-5">
        <div className="min-w-0">
          <div className="d-flex align-items-center gap-2-5">
            <span className="font-monospace fs-xs fw-medium text-ctp-blue tabular-nums">
              Stage {activeStepIndex + 1} of {totalSteps}
            </span>
            <span aria-hidden="true" className="text-ctp-overlay1">·</span>
            <h2 className="font-display fs-base fw-semibold text-ctp-text">
              {algorithm.name} {isInverted ? '(Decrypt)' : ''}
            </h2>
          </div>
          <p className="mt-1 fs-xs text-ctp-subtext0">
            {algorithm.category} · {algorithm.animationPattern} · {algorithm.complexity}
          </p>
        </div>

        {/* Multi-stage quick navigation */}
        {totalSteps > 1 && (
          <div data-tour="stage-nav" className="d-flex align-items-center gap-1-5">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => onSelectStep(activeStepIndex - 1)}
              className="d-inline-flex align-items-center gap-1 rounded-2 border border-ctp-surface0 bg-ctp-base px-2-5 py-1-5 fs-xs fw-medium text-ctp-subtext1 cf-hover-mantle disabled-fade text-nowrap flex-shrink-0"
            >
              <ChevronLeft className="icon-3-5" />
              <span>Prev stage</span>
            </button>
            <button
              type="button"
              disabled={activeStepIndex >= totalSteps - 1}
              onClick={() => onSelectStep(activeStepIndex + 1)}
              className="d-inline-flex align-items-center gap-1 rounded-2 border border-ctp-surface0 bg-ctp-base px-2-5 py-1-5 fs-xs fw-medium text-ctp-subtext1 cf-hover-mantle disabled-fade text-nowrap flex-shrink-0"
            >
              <span>Next stage</span>
              <ChevronRight className="icon-3-5" />
            </button>
          </div>
        )}
      </div>

      {/* Animated Text Flow Transfer Strip: Input -> Stage -> Live Output */}
      <div className="border-bottom border-ctp-surface0 bg-ctp-mantle-70 px-20px py-12px">
        <div className="d-flex flex-column align-items-stretch gap-2 flex-sm-row align-items-sm-center justify-content-sm-between">
          <div className="d-flex min-w-0 flex-grow-1 flex-column rounded-2 border border-ctp-surface0 bg-ctp-base px-12px py-2">
            <span className="fs-2xs fw-medium text-ctp-subtext0">Entering stage {activeStepIndex + 1}</span>
            <AnimatePresence mode="wait">
              <motion.code
                key={`in-${activeStepIndex}-${input}`}
                initial={{opacity: 0, x: -8}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: 8}}
                transition={{duration: 0.2}}
                className="mt-1 text-truncate font-monospace fs-xs fw-semibold text-ctp-text"
              >
                {input || '""'}
              </motion.code>
            </AnimatePresence>
          </div>

          {/* Animated directional transfer packet */}
          <div className="d-flex align-items-center justify-content-center gap-1-5 px-2">
            <motion.div
              key={`pulse-${activeStepIndex}-${safeFrameIndex}`}
              initial={{x: -10, opacity: 0.3}}
              animate={{x: 10, opacity: 1}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="d-flex align-items-center gap-1 text-ctp-blue"
            >
              <span className="d-inline-block rounded-circle bg-ctp-blue" style={{width: 6, height: 6}} />
              <ArrowRight className="icon-4" />
            </motion.div>
          </div>

          <div className="d-flex min-w-0 flex-grow-1 flex-column rounded-2 border border-ctp-blue-30 bg-ctp-blue-10 px-12px py-2">
            <span className="fs-2xs fw-medium text-ctp-blue">
              Leaving stage {activeStepIndex + 1} (Frame {safeFrameIndex + 1})
            </span>
            <AnimatePresence mode="wait">
              <motion.code
                key={`out-${activeStepIndex}-${currentFrame.outputSoFar}`}
                initial={{opacity: 0, y: 4}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -4}}
                transition={{duration: 0.18}}
                className="mt-1 text-truncate font-monospace fs-xs fw-semibold text-ctp-blue"
              >
                {currentFrame.outputSoFar || '""'}
              </motion.code>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Main Visualization Canvas */}
      <div className="min-h-60 bg-ctp-mantle-40 px-20px py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`viz-${activeExecution.step.instanceId}-${activeStepIndex}-${isInverted}`}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.2}}
          >
            <Visualizer
              frame={currentFrame}
              frameIndex={safeFrameIndex}
              totalFrames={totalFrames}
              input={input}
              params={effectiveParams}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step Explanation & Playback Deck */}
      <div className="border-top border-ctp-surface0 bg-ctp-base px-20px py-3">
        <div className="mb-3 d-flex flex-column justify-content-between gap-2 flex-sm-row align-items-sm-baseline">
          <div className="min-w-0">
            <div className="d-flex align-items-center gap-2">
              <span className="font-monospace fs-xs fw-semibold text-ctp-blue tabular-nums">
                Frame {safeFrameIndex + 1}/{totalFrames}
              </span>
              <span aria-hidden="true" className="text-ctp-overlay1">·</span>
              <span className="fs-sm fw-semibold text-ctp-text">{currentFrame.title}</span>
            </div>
            <p className="mt-1 fs-xs lh-relaxed text-ctp-subtext0">{currentFrame.explanation}</p>
          </div>
        </div>

        {/* Scrubber + Controls */}
        <div data-tour="playback" className="d-flex flex-column gap-12px">
          <input
            type="range"
            min={0}
            max={Math.max(0, totalFrames - 1)}
            value={safeFrameIndex}
            onChange={(e) => onSetFrameIndex(Number(e.target.value))}
            aria-label="Animation frame scrubber"
            className="cf-range"
          />

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-12px">
            <div className="d-flex align-items-center gap-1-5">
              <button
                type="button"
                onClick={onResetFrame}
                aria-label="Reset to first frame"
                className="d-inline-flex btn-square-9 align-items-center justify-content-center rounded-3 border border-ctp-surface0 bg-ctp-base text-ctp-subtext1 cf-hover-mantle"
              >
                <RotateCcw className="icon-4" />
              </button>
              <button
                type="button"
                disabled={safeFrameIndex === 0}
                onClick={onStepBack}
                aria-label="Step backward"
                className="d-inline-flex btn-square-9 align-items-center justify-content-center rounded-3 border border-ctp-surface0 bg-ctp-base text-ctp-subtext1 cf-hover-mantle disabled-fade"
              >
                <SkipBack className="icon-4" />
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                className="d-inline-flex h-9 align-items-center gap-2 rounded-3 cf-btn-dark px-3 fs-xs fw-semibold text-nowrap flex-shrink-0"
              >
                {isPlaying ? <Pause className="icon-3-5" /> : <Play className="icon-3-5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                disabled={safeFrameIndex >= totalFrames - 1}
                onClick={onStepForward}
                aria-label="Step forward"
                className="d-inline-flex btn-square-9 align-items-center justify-content-center rounded-3 border border-ctp-surface0 bg-ctp-base text-ctp-subtext1 cf-hover-mantle disabled-fade"
              >
                <SkipForward className="icon-4" />
              </button>
            </div>

            {/* Playback Speed */}
            <div data-tour="speed" className="d-flex align-items-center gap-1 rounded-3 bg-ctp-surface0 p-1">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeSpeed(s)}
                  className={`rounded-2 px-2-5 py-1 font-monospace fs-xs fw-medium tabular-nums ${
                    speed === s
                      ? 'bg-ctp-base text-ctp-text shadow-sm'
                      : 'text-ctp-subtext0 cf-hover-text'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
