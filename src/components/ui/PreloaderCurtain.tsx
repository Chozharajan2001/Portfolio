import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hexagon } from 'lucide-react';

interface PreloaderCurtainProps {
  sceneReady: boolean;
  onComplete: () => void;
}

/**
 * Readiness-driven Curtain Preloader:
 * Waits for WebGL first-frame readiness + document.fonts.ready (capped at 1.8s max),
 * then lifts like a theatrical curtain into the Hero stage.
 */
export const PreloaderCurtain: React.FC<PreloaderCurtainProps> = ({
  sceneReady,
  onComplete,
}) => {
  const [fontsReady, setFontsReady] = useState(false);
  const [minDisplayDone, setMinDisplayDone] = useState(false);
  const [maxFallbackHit, setMaxFallbackHit] = useState(false);
  const [isLifting, setIsLifting] = useState(false);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    const minTimer = setTimeout(() => {
      if (active) setMinDisplayDone(true);
    }, 450);

    const maxTimer = setTimeout(() => {
      if (active) setMaxFallbackHit(true);
    }, 1850);

    return () => {
      active = false;
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    let target = 28;
    if (fontsReady) target += 32;
    if (sceneReady) target += 40;
    if (maxFallbackHit) target = 100;
    setProgress((prev) => Math.max(prev, Math.min(100, target)));
  }, [fontsReady, sceneReady, maxFallbackHit]);

  useEffect(() => {
    const readyToLift = (fontsReady && sceneReady && minDisplayDone) || maxFallbackHit;
    if (!readyToLift || isLifting) return;

    setProgress(100);
    const liftDelay = setTimeout(() => {
      setIsLifting(true);
    }, 180);

    return () => clearTimeout(liftDelay);
  }, [fontsReady, sceneReady, minDisplayDone, maxFallbackHit, isLifting]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isLifting && (
        <motion.div
          key="curtain-preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#060711] flex flex-col items-center justify-center px-6 overflow-hidden"
          aria-live="polite"
          aria-label="Loading 3D portfolio stage"
        >
          {/* Ambient Aurora Glows */}
          <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-cyan-400/15 blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-violet-500/15 blur-[140px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-7 max-w-sm w-full text-center">
            {/* Animated Hex Emblem */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="relative w-20 h-20 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border border-cyan-400/30 shadow-[0_0_30px_rgba(34,211,238,0.25)]" />
              <div className="absolute inset-2 rounded-full border border-violet-400/40 border-dashed" />
              <Hexagon className="w-8 h-8 text-cyan-300 stroke-[1.6]" />
            </motion.div>

            <div className="space-y-1.5">
              <div className="font-display text-xl font-bold tracking-wider text-slate-50">
                CHOZHARAJAN <span className="text-aurora">M</span>
              </div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                {sceneReady ? '3D Stage Ready' : 'Calibrating 3D Stage'} · {progress}%
              </div>
            </div>

            {/* Real Readiness Progress Bar */}
            <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-300"
                initial={{ width: '15%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            <div className="flex items-center gap-4 font-mono text-[10px] tracking-widest text-slate-400">
              <span className={fontsReady ? 'text-cyan-300' : 'text-slate-500'}>
                {fontsReady ? '✓ TYPOGRAPHY' : '· TYPOGRAPHY'}
              </span>
              <span className={sceneReady ? 'text-violet-300' : 'text-slate-500'}>
                {sceneReady ? '✓ WEBGL PRISM' : '· WEBGL PRISM'}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
