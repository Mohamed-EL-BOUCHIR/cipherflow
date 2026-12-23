import {AnimatePresence, motion} from 'motion/react';
import type {AlgorithmDefinition, AnimationFrame, VisualizerProps} from './types';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');


interface CaesarCharResult {
  original: string;
  shifted: string;
  isLetter: boolean;
}




interface CaesarState {
  activeIndex: number;
  shift: number;
  decode: boolean;
  currentOriginal: string | null;
  currentShifted: string | null;
  originalPos: number | null;
  targetPos: number | null;
  results: CaesarCharResult[];
}

function shiftChar(char: string, shift: number): {result: string; isLetter: boolean; origIdx: number | null; nextIdx: number | null} {
  const code = char.charCodeAt(0);
  if (code >= 65 && code <= 90) {
    const origIdx = code - 65;
    const nextIdx = ((origIdx + shift) % 26 + 26) % 26;
    return {result: String.fromCharCode(65 + nextIdx), isLetter: true, origIdx, nextIdx};
  }
  if (code >= 97 && code <= 122) {
    const origIdx = code - 97;
    const nextIdx = ((origIdx + shift) % 26 + 26) % 26;
    return {result: String.fromCharCode(97 + nextIdx), isLetter: true, origIdx, nextIdx};
  }
  return {result: char, isLetter: false, origIdx: null, nextIdx: null};
}

function computeCaesarTrace(input: string, params: Record<string, any>) {
  const rawShift = Number(params.shift ?? 3);
  const decode = Boolean(params.decode);
  const effectiveShift = decode ? -rawShift : rawShift;

  const fullOutput = input
    .split('')
    .map((ch) => shiftChar(ch, effectiveShift).result)
    .join('');

  const previewChars = input.slice(0, 18).split('');
  const results: CaesarCharResult[] = [];

  const frames: AnimationFrame<CaesarState>[] = [
    {
      title: `Align alphabet ruler (${effectiveShift >= 0 ? `+${effectiveShift}` : effectiveShift})`,
      explanation: `Prepared Caesar shift of ${effectiveShift >= 0 ? `+${effectiveShift}` : effectiveShift} positions across A–Z.`,
      outputSoFar: '',
      state: {
        activeIndex: -1,
        shift: effectiveShift,
        decode,
        currentOriginal: null,
        currentShifted: null,
        originalPos: null,
        targetPos: null,
        results: [],
      },
    },
  ];

  previewChars.forEach((ch, idx) => {
    const mapped = shiftChar(ch, effectiveShift);
    results.push({original: ch, shifted: mapped.result, isLetter: mapped.isLetter});

    frames.push({
      title: mapped.isLetter ? `Map '${ch}' to '${mapped.result}'` : `Keep '${ch === ' ' ? 'space' : ch}' unchanged`,
      explanation: mapped.isLetter
        ? `Alphabet index ${mapped.origIdx} + (${effectiveShift}) mod 26 = index ${mapped.nextIdx} ('${mapped.result}').`
        : `Non-alphabetic character '${ch === ' ' ? 'space' : ch}' passes directly to output.`,
      outputSoFar: results.map((r) => r.shifted).join(''),
      state: {
        activeIndex: idx,
        shift: effectiveShift,
        decode,
        currentOriginal: ch,
        currentShifted: mapped.result,
        originalPos: mapped.origIdx,
        targetPos: mapped.nextIdx,
        results: [...results],
      },
    });
  });

  frames.push({
    title: 'Substitution complete',
    explanation: `Transformed ${input.length} characters with shift ${effectiveShift >= 0 ? `+${effectiveShift}` : effectiveShift}.`,
    outputSoFar: fullOutput,
    state: {
      activeIndex: previewChars.length,
      shift: effectiveShift,
      decode,
      currentOriginal: null,
      currentShifted: null,
      originalPos: null,
      targetPos: null,
      results: [...results],
    },
  });

  return {frames, finalOutput: fullOutput};
}

function CaesarVisualizer({frame, input}: VisualizerProps<CaesarState>) {
  const {activeIndex, shift, originalPos, targetPos, results, currentOriginal, currentShifted} = frame.state;
  const previewChars = input.slice(0, 18).split('');
  const normalizedShift = ((shift % 26) + 26) % 26;

  if (previewChars.length === 0) {
    return (
      <div className="d-flex h-56 align-items-center justify-content-center fs-sm text-ctp-subtext0">
        Enter text in the Input box to animate the Caesar Cipher shift.
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-4 py-3">
      {/* Input vs Output Character Tape */}
      <div className="d-flex flex-column gap-2">
        <div className="d-flex align-items-center justify-content-between fs-xs text-ctp-subtext0">
          <span>Character stream</span>
          <span className="tabular-nums">Showing {previewChars.length} of {input.length} chars</span>
        </div>
        <div className="d-flex flex-wrap gap-1-5">
          {previewChars.map((ch, idx) => {
            const isCurrent = idx === activeIndex;
            const processed = results[idx];
            return (
              <motion.div
                key={idx}
                animate={{
                  y: isCurrent ? -4 : 0,
                  scale: isCurrent ? 1.05 : 1,
                }}
                transition={{duration: 0.18}}
                className={`d-flex w-10 flex-column align-items-center rounded-2 border py-1-5 font-monospace fs-xs ${
                  isCurrent
                    ? 'border-ctp-blue bg-ctp-blue-10 text-ctp-blue shadow-sm'
                    : processed
                      ? 'border-ctp-green-30 bg-ctp-green-10 text-ctp-text'
                      : 'border-ctp-surface0 bg-ctp-base text-ctp-overlay2'
                }`}
              >
                <span className="fs-11 text-ctp-subtext0">{ch === ' ' ? '␣' : ch}</span>
                <span className="my-0-5 fs-2xs text-ctp-overlay2">↓</span>
                <span className="fs-sm fw-semibold">
                  {processed ? (processed.shifted === ' ' ? '␣' : processed.shifted) : '·'}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sliding Alphabet Lookup Strip */}
      <div className="rounded-3 border border-ctp-surface0 bg-ctp-mantle-70 p-3">
        <div className="mb-12px d-flex align-items-center justify-content-between fs-xs text-ctp-subtext0">
          <span>Alphabet lookup ruler</span>
          <AnimatePresence mode="wait">
            {currentOriginal !== null && currentShifted !== null ? (
              <motion.span
                key={`${activeIndex}-${currentOriginal}`}
                initial={{opacity: 0, y: 4}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -4}}
                transition={{duration: 0.16}}
                className="font-monospace fw-medium text-ctp-blue"
              >
                '{currentOriginal === ' ' ? '␣' : currentOriginal}' → '{currentShifted === ' ' ? '␣' : currentShifted}' (shift {shift >= 0 ? `+${shift}` : shift})
              </motion.span>
            ) : (
              <span className="font-monospace text-ctp-subtext0">Shift = {shift >= 0 ? `+${shift}` : shift}</span>
            )}
          </AnimatePresence>
        </div>

        <div className="cf-caesar-grid">
          {ALPHABET.map((letter, idx) => {
            const shiftedLetter = ALPHABET[(idx + normalizedShift) % 26];
            const isSource = idx === originalPos;
            const isTarget = (idx + normalizedShift) % 26 === targetPos && isSource;

            return (
              <div
                key={letter}
                className={`d-flex flex-column align-items-center rounded-1 border py-1 font-monospace fs-11 ${
                  isSource
                    ? 'border-ctp-blue bg-ctp-blue text-ctp-base'
                    : 'border-ctp-surface0 bg-ctp-base text-ctp-subtext1'
                }`}
              >
                <span className="fw-semibold">{letter}</span>
                <span className={`fs-2xs ${isSource ? 'text-ctp-blue' : 'text-ctp-overlay2'}`}>↓</span>
                <span className={`fw-semibold ${isTarget ? 'text-ctp-yellow' : isSource ? 'text-ctp-base' : 'text-ctp-green'}`}>
                  {shiftedLetter}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const caesarAlgorithm: AlgorithmDefinition<CaesarState> = {
  id: 'caesar-cipher',
  name: 'Caesar Cipher',
  category: 'Cipher',
  summary: 'Shifts each alphabetic letter by a fixed offset around the 26-letter alphabet.',
  animationPattern: 'Character Tape + Lookup Ruler',
  complexity: 'O(n)',
  paramSchema: [
    {
      key: 'shift',
      label: 'Shift Offset',
      type: 'number',
      min: -25,
      max: 25,
      step: 1,
      unit: 'chars',
    },
    {
      key: 'decode',
      label: 'Reverse Shift (Decode)',
      type: 'boolean',
    },
  ],
  defaultParams: {
    shift: 3,
    decode: false,
  },
  invertParams: (params) => ({
    ...params,
    decode: !params.decode,
  }),
  computeTrace: computeCaesarTrace,
  Visualizer: CaesarVisualizer,
};
