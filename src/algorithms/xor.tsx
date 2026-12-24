import {motion} from 'motion/react';
import type {AlgorithmDefinition, AlgorithmTrace, AnimationFrame, VisualizerProps} from './types';

interface XorBitRow {
  inputBit: string;
  keyBit: string;
  outBit: string;
}


interface XorByteSnapshot {
  index: number;
  inputLabel: string;
  inputCode: number;
  keyChar: string;
  keyCode: number;
  outCode: number;
  outDisplay: string;
  bits: XorBitRow[];
}

interface XorState {
  activeByteIndex: number;
  key: string;
  decode: boolean;
  current: XorByteSnapshot | null;
  completedTokens: string[];
  streamLabels: string[];
}

function toBits8(num: number): string[] {
  return num.toString(2).padStart(8, '0').split('');
}

function toHex2(num: number): string {
  return num.toString(16).toUpperCase().padStart(2, '0');
}

function parseInputBytes(input: string, decode: boolean, hexOutput: boolean): Array<{code: number; label: string}> {
  if (decode && hexOutput) {
    const tokens = input.trim().split(/\s+/).filter(Boolean);
    const allHex = tokens.length > 0 && tokens.every((t) => /^[0-9a-fA-F]{1,2}$/.test(t));
    if (allHex) {
      return tokens.map((t) => ({
        code: parseInt(t, 16),
        label: t.toUpperCase().padStart(2, '0'),
      }));
    }
  }
  return input.split('').map((ch) => ({
    code: ch.charCodeAt(0),
    label: ch === ' ' ? '␣' : ch,
  }));
}

function computeXorTrace(input: string, params: Record<string, any>): AlgorithmTrace<XorState> {
  const key = String(params.key || 'K');
  const hexOutput = Boolean(params.hexOutput);
  const decode = Boolean(params.decode);

  const inputBytes = parseInputBytes(input, decode, hexOutput);
  const fullOutCodes = inputBytes.map((item, idx) => item.code ^ key.charCodeAt(idx % key.length));

  const finalOutput =
    !decode && hexOutput
      ? fullOutCodes.map((c) => toHex2(c)).join(' ')
      : fullOutCodes.map((c) => String.fromCharCode(c)).join('');

  const previewBytes = inputBytes.slice(0, 10);
  const streamLabels = previewBytes.map((b) => b.label);

  const frames: AnimationFrame<XorState>[] = [
    {
      title: `Initialize XOR ${decode ? 'decryption' : 'encryption'} with key "${key}"`,
      explanation: `Each byte will be XORed against repeating key "${key}" bit-by-bit (1 ^ 0 = 1, 1 ^ 1 = 0).`,
      outputSoFar: '',
      state: {
        activeByteIndex: -1,
        key,
        decode,
        current: null,
        completedTokens: [],
        streamLabels,
      },
    },
  ];

  const completedTokens: string[] = [];

  previewBytes.forEach((item, idx) => {
    const keyChar = key[idx % key.length];
    const keyCode = keyChar.charCodeAt(0);
    const outCode = item.code ^ keyCode;
    const outDisplay = !decode && hexOutput ? toHex2(outCode) : String.fromCharCode(outCode);

    const inBits = toBits8(item.code);
    const keyBits = toBits8(keyCode);
    const outBits = toBits8(outCode);

    const bits: XorBitRow[] = inBits.map((b, bitIdx) => ({
      inputBit: b,
      keyBit: keyBits[bitIdx],
      outBit: outBits[bitIdx],
    }));

    completedTokens.push(outDisplay);

    frames.push({
      title: `XOR byte #${idx} (${item.label} ^ '${keyChar}')`,
      explanation: `0x${toHex2(item.code)} (${inBits.join('')}) XOR 0x${toHex2(keyCode)} (${keyBits.join('')}) = 0x${toHex2(outCode)} (${outBits.join('')}).`,
      outputSoFar: !decode && hexOutput ? completedTokens.join(' ') : completedTokens.join(''),
      state: {
        activeByteIndex: idx,
        key,
        decode,
        current: {
          index: idx,
          inputLabel: item.label,
          inputCode: item.code,
          keyChar,
          keyCode,
          outCode,
          outDisplay,
          bits,
        },
        completedTokens: [...completedTokens],
        streamLabels,
      },
    });
  });

  frames.push({
    title: `Bitwise XOR ${decode ? 'decryption' : 'encryption'} complete`,
    explanation: `Processed ${inputBytes.length} bytes with key "${key}".`,
    outputSoFar: finalOutput,
    state: {
      activeByteIndex: previewBytes.length,
      key,
      decode,
      current: frames[frames.length - 1]?.state.current ?? null,
      completedTokens: [...completedTokens],
      streamLabels,
    },
  });

  return {frames, finalOutput};
}

function XorVisualizer({frame}: VisualizerProps<XorState>) {
  const {current, completedTokens, activeByteIndex, key, streamLabels, decode} = frame.state;

  if (streamLabels.length === 0) {
    return (
      <div className="d-flex h-56 align-items-center justify-content-center fs-sm text-ctp-subtext0">
        Enter text in the Input box to inspect bitwise XOR gates.
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-4 py-3">
      {current ? (
        <div className="rounded-3 border border-ctp-surface0 bg-ctp-base p-20px">
          <div className="mb-3 d-flex flex-wrap align-items-center justify-content-between gap-2 fs-xs text-ctp-subtext0">
            <span>
              Byte #{current.index} · Input <code className="fw-semibold text-ctp-text">{current.inputLabel}</code> (0x{toHex2(current.inputCode)})
            </span>
            <span>
              Key <code className="fw-semibold text-ctp-blue">'{current.keyChar}'</code> (0x{toHex2(current.keyCode)}) → Output <code className="fw-semibold text-ctp-green">{current.outDisplay === ' ' ? '␣' : current.outDisplay}</code> (0x{toHex2(current.outCode)})
            </span>
          </div>

          <div className="cf-xor-grid font-monospace fs-sm">
            <span className="fs-xs fw-medium text-ctp-subtext0">Input bits</span>
            {current.bits.map((b, i) => (
              <motion.div
                key={`in-${current.index}-${i}`}
                initial={{opacity: 0, y: -6}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: i * 0.03}}
                className="d-flex h-10 align-items-center justify-content-center rounded-1 border border-ctp-surface0 bg-ctp-mantle fw-semibold text-ctp-text"
              >
                {b.inputBit}
              </motion.div>
            ))}

            <span className="fs-xs fw-medium text-ctp-blue">XOR Key</span>
            {current.bits.map((b, i) => (
              <motion.div
                key={`key-${current.index}-${i}`}
                initial={{opacity: 0, y: -6}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.05 + i * 0.03}}
                className="d-flex h-10 align-items-center justify-content-center rounded-1 border border-ctp-blue-30 bg-ctp-blue-10 fw-semibold text-ctp-blue"
              >
                {b.keyBit}
              </motion.div>
            ))}

            <span className="fs-xs fw-medium text-ctp-green">Result</span>
            {current.bits.map((b, i) => {
              const differs = b.inputBit !== b.keyBit;
              return (
                <motion.div
                  key={`out-${current.index}-${i}`}
                  initial={{scale: 0.85, opacity: 0}}
                  animate={{scale: 1, opacity: 1}}
                  transition={{delay: 0.14 + i * 0.04, type: 'spring', stiffness: 300, damping: 24}}
                  className={`d-flex h-10 align-items-center justify-content-center rounded-1 border fw-semibold ${
                    differs
                      ? 'border-ctp-green-50 bg-ctp-green-10 text-ctp-green'
                      : 'border-ctp-surface0 bg-ctp-base text-ctp-subtext0'
                  }`}
                >
                  {b.outBit}
                </motion.div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="d-flex h-40 align-items-center justify-content-center rounded-3 border border-dashed border-ctp-surface0 bg-ctp-mantle-50 fs-sm text-ctp-subtext0">
          Ready to XOR bytes ({decode ? 'Decode' : 'Encode'}) against repeating key "{key}"
        </div>
      )}

      {/* Byte stream strip */}
      <div className="d-flex flex-column gap-2">
        <span className="fs-xs text-ctp-subtext0">
          {decode ? 'Decoded character stream' : 'Encoded byte stream'}
        </span>
        <div className="d-flex flex-wrap gap-1-5">
          {streamLabels.map((label, idx) => {
            const outTok = completedTokens[idx];
            const isCurrent = idx === activeByteIndex;
            return (
              <div
                key={idx}
                className={`d-flex min-w-12 flex-column align-items-center rounded-1 border px-2 py-1-5 font-monospace fs-xs ${
                  isCurrent
                    ? 'border-ctp-blue bg-ctp-blue-10 text-ctp-blue'
                    : outTok
                      ? 'border-ctp-green-30 bg-ctp-green-10 text-ctp-text'
                      : 'border-ctp-surface0 bg-ctp-base text-ctp-overlay2'
                }`}
              >
                <span className="fs-11 text-ctp-subtext0">{label}</span>
                <span className="fw-semibold">{outTok === ' ' ? '␣' : (outTok ?? '--')}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const xorAlgorithm: AlgorithmDefinition<XorState> = {
  id: 'xor-cipher',
  name: 'XOR Cipher',
  category: 'Bitwise',
  summary: 'Applies bitwise exclusive-OR between each byte of text and a repeating key.',
  animationPattern: '8-Bit Gate Matrix',
  complexity: 'O(n)',
  paramSchema: [
    {
      key: 'key',
      label: 'XOR Key',
      type: 'text',
      placeholder: 'KEY',
    },
    {
      key: 'hexOutput',
      label: 'Hex Byte Format',
      type: 'boolean',
    },
    {
      key: 'decode',
      label: 'Decrypt (Hex → Text)',
      type: 'boolean',
    },
  ],
  defaultParams: {
    key: 'K',
    hexOutput: true,
    decode: false,
  },
  invertParams: (params) => ({
    ...params,
    decode: !params.decode,
  }),
  computeTrace: computeXorTrace,
  Visualizer: XorVisualizer,
};
