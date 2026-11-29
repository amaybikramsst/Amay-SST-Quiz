import React, { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Compass,
  HelpCircle,
  MapPin,
  RotateCcw,
  Target,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  evaluateMapTap,
  getAllMapQuestions,
  type MapQuestionItem,
  type MapTapMatchResult,
} from "../lib/mapQuizData";
import { playCorrectSound, playIncorrectSound, playSelectTapSound } from "../lib/soundEffects";

interface MapQuizViewProps {
  onExit: () => void;
  onCompleteRound: (summary: {
    correctCount: number;
    totalCount: number;
    xpDelta: number;
  }) => void;
  questionsOverride?: MapQuestionItem[];
}

interface RecordedAttempt {
  question: MapQuestionItem;
  tapX: number;
  tapY: number;
  result: MapTapMatchResult;
  xpEarned: number;
}

const INDIA_OUTLINE_PATH =
  "M 45 7 L 52 9 L 56 14 L 53 20 L 58 24 L 64 23 L 68 27 L 64 32 L 70 35 L 77 35 L 84 33 L 91 36 L 89 41 L 82 43 L 78 48 L 76 54 L 71 57 L 67 62 L 62 69 L 57 78 L 52 88 L 48 94 L 45 87 L 41 79 L 36 72 L 31 65 L 24 61 L 17 58 L 14 52 L 18 46 L 15 40 L 19 34 L 26 31 L 32 25 L 36 18 L 40 12 Z";

export const MapQuizView: React.FC<MapQuizViewProps> = ({
  onExit,
  onCompleteRound,
  questionsOverride,
}) => {
  const deck = useMemo(() => {
    const source =
      questionsOverride && questionsOverride.length > 0
        ? questionsOverride
        : getAllMapQuestions();
    return source.slice(0, Math.min(8, source.length));
  }, [questionsOverride]);

  const [index, setIndex] = useState(0);
  const [tapCoords, setTapCoords] = useState<{ x: number; y: number } | null>(null);
  const [currentResult, setCurrentResult] = useState<{
    result: MapTapMatchResult;
    xpEarned: number;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [zoom, setZoom] = useState<number>(1);
  const [attempts, setAttempts] = useState<RecordedAttempt[]>([]);
  const [finished, setFinished] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  const currentQuestion = deck[index];

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (finished || !currentQuestion || currentResult) return;
    const el = mapContainerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const rawXPct = ((e.clientX - rect.left) / rect.width) * 100;
    const rawYPct = ((e.clientY - rect.top) / rect.height) * 100;
    const xPct = Math.max(2, Math.min(98, Number(rawXPct.toFixed(1))));
    const yPct = Math.max(2, Math.min(98, Number(rawYPct.toFixed(1))));

    const aspect = rect.width / rect.height;
    const evalRes = evaluateMapTap(xPct, yPct, currentQuestion, aspect);
    const baseReward = 15 + currentQuestion.difficulty * 5;
    const xpEarned = evalRes.isHit ? baseReward : -4;

    if (evalRes.isHit) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    setTapCoords({ x: xPct, y: yPct });
    setCurrentResult({ result: evalRes, xpEarned });
    setAttempts((prev) => [
      ...prev,
      {
        question: currentQuestion,
        tapX: xPct,
        tapY: yPct,
        result: evalRes,
        xpEarned,
      },
    ]);
  };

  const handleNext = () => {
    playSelectTapSound();
    setTapCoords(null);
    setCurrentResult(null);
    setShowHint(false);
    setZoom(1);

    if (index + 1 < deck.length) {
      setIndex((prev) => prev + 1);
    } else {
      setFinished(true);
      const totalXp = attempts.reduce((acc, item) => acc + item.xpEarned, 0);
      const hits = attempts.filter((item) => item.result.isHit).length;
      onCompleteRound({
        correctCount: hits,
        totalCount: deck.length,
        xpDelta: totalXp,
      });
    }
  };

  if (!currentQuestion) {
    return (
      <div className="amay-card rounded-[28px] p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-[#0B1B4D] dark:text-white">
          No map questions available yet.
        </p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 rounded-xl amay-play-btn text-white text-sm font-semibold cursor-pointer"
        >
          Back
        </button>
      </div>
    );
  }

  if (finished) {
    const hits = attempts.filter((a) => a.result.isHit).length;
    const totalXp = attempts.reduce((acc, a) => acc + a.xpEarned, 0);

    return (
      <div className="space-y-4">
        <div className="amay-card rounded-[28px] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-[#1457E0]/12 dark:bg-[#5AA2FF]/15 text-[#1457E0] dark:text-[#5AA2FF] text-xs font-bold">
              India Map Challenge Complete
            </span>
            <span className="font-mono-nums text-lg font-bold text-[#1457E0] dark:text-[#5AA2FF]">
              {totalXp >= 0 ? `+${totalXp}` : totalXp} XP
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <h1 className="font-display text-3xl font-bold text-[#0B1B4D] dark:text-white font-mono-nums">
              {hits}/{deck.length} Spots Hit
            </h1>
            <span className="text-xs font-semibold text-[#5A6A92] dark:text-[#93A3CC] font-mono-nums">
              {deck.length > 0 ? Math.round((hits / deck.length) * 100) : 0}% accuracy
            </span>
          </div>

          <div className="space-y-2.5 pt-1">
            {attempts.map((item, idx) => (
              <div
                key={`${item.question.id}_${idx}`}
                className={`rounded-2xl p-3 border text-xs ${
                  item.result.isHit
                    ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                    : "border-rose-500/35 bg-rose-500/[0.06]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-bold text-[#0B1B4D] dark:text-white">
                  <span className="truncate">
                    {idx + 1}. {item.question.targetLabel}
                  </span>
                  <span
                    className={`font-mono-nums shrink-0 ${
                      item.xpEarned >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {item.xpEarned >= 0 ? `+${item.xpEarned}` : item.xpEarned} XP
                  </span>
                </div>
                <p className="text-[#5A6A92] dark:text-[#93A3CC] mt-1">
                  {item.result.feedbackDetail}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onExit}
            className="w-full h-12 rounded-[20px] amay-play-btn text-white font-semibold text-sm cursor-pointer"
          >
            Back to Subjects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          aria-label="Close map quiz"
          className="amay-card rounded-[16px] px-3 py-2 text-[#1457E0] dark:text-[#5AA2FF] font-semibold cursor-pointer active:scale-95 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full amay-card text-xs font-bold text-[#0B1B4D] dark:text-white">
          <Compass className="w-3.5 h-3.5 text-[#1457E0] dark:text-[#5AA2FF]" />
          <span className="font-mono-nums">
            Map {index + 1}/{deck.length}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            disabled={zoom <= 1}
            aria-label="Zoom out map"
            className="amay-card rounded-[12px] p-2 text-[#0B1B4D] dark:text-white disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.5).toFixed(1))))}
            disabled={zoom >= 2}
            aria-label="Zoom in map"
            className="amay-card rounded-[12px] p-2 text-[#0B1B4D] dark:text-white disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset map zoom"
              className="amay-card rounded-[12px] p-2 text-[#1457E0] dark:text-[#5AA2FF] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="amay-card rounded-[24px] p-4 space-y-2 border border-[#1846AA]/15 dark:border-white/10">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-[#1457E0]/12 dark:bg-[#5AA2FF]/15 text-[#1457E0] dark:text-[#5AA2FF] font-semibold">
            {currentQuestion.category}
          </span>
          {currentQuestion.hint && !currentResult && (
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1457E0] dark:text-[#5AA2FF] cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? "Hide hint" : "Hint"}</span>
            </button>
          )}
        </div>

        <h1 className="font-display text-lg sm:text-xl font-bold text-[#0B1B4D] dark:text-white leading-snug">
          {currentQuestion.prompt}
        </h1>

        {showHint && currentQuestion.hint && !currentResult && (
          <p className="text-xs font-medium text-[#5A6A92] dark:text-[#93A3CC] bg-[#1457E0]/[0.05] dark:bg-white/[0.04] rounded-xl px-3 py-2">
            Hint: {currentQuestion.hint}
          </p>
        )}
      </div>

      <div className="amay-card rounded-[28px] p-3 border border-[#1846AA]/15 dark:border-white/10 overflow-hidden">
        <div
          ref={mapContainerRef}
          onClick={handleMapClick}
          role="button"
          tabIndex={0}
          aria-label="Interactive map of India. Tap on the requested location."
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
            }
          }}
          className="relative w-full aspect-[4/4.3] rounded-[20px] bg-gradient-to-b from-sky-100/70 via-blue-50/50 to-indigo-100/50 dark:from-[#0C1936] dark:via-[#091328] dark:to-[#070E1F] overflow-hidden cursor-crosshair select-none touch-manipulation"
        >
          <div
            className="w-full h-full transition-transform duration-200 origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <line x1="25" y1="0" x2="25" y2="100" stroke="currentColor" strokeWidth="0.25" className="text-[#1457E0]/15 dark:text-white/10" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.25" className="text-[#1457E0]/15 dark:text-white/10" />
              <line x1="75" y1="0" x2="75" y2="100" stroke="currentColor" strokeWidth="0.25" className="text-[#1457E0]/15 dark:text-white/10" />
              <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" strokeWidth="0.25" className="text-[#1457E0]/15 dark:text-white/10" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.35" strokeDasharray="1.5 1.5" className="text-[#1457E0]/25 dark:text-white/15" />
              <line x1="0" y1="75" x2="100" y2="75" stroke="currentColor" strokeWidth="0.25" className="text-[#1457E0]/15 dark:text-white/10" />

              <path
                d={INDIA_OUTLINE_PATH}
                className="fill-[#1457E0]/12 dark:fill-[#5AA2FF]/14 stroke-[#1457E0]/55 dark:stroke-[#5AA2FF]/65"
                strokeWidth="0.85"
                strokeLinejoin="round"
              />

              <line x1="20" y1="45" x2="78" y2="45" className="stroke-[#1457E0]/20 dark:stroke-white/15" strokeWidth="0.45" strokeDasharray="1.2 1.2" />
              <line x1="34" y1="54" x2="66" y2="54" className="stroke-[#1457E0]/20 dark:stroke-white/15" strokeWidth="0.45" strokeDasharray="1.2 1.2" />
              <line x1="50" y1="18" x2="50" y2="85" className="stroke-[#1457E0]/18 dark:stroke-white/12" strokeWidth="0.45" strokeDasharray="1.2 1.2" />

              {currentResult && (
                <>
                  {tapCoords && (
                    <line
                      x1={tapCoords.x}
                      y1={tapCoords.y}
                      x2={currentQuestion.xPct}
                      y2={currentQuestion.yPct}
                      stroke={currentResult.result.isHit ? "#10B981" : "#F43F5E"}
                      strokeWidth="0.7"
                      strokeDasharray="1.4 1.2"
                    />
                  )}
                  <circle
                    cx={currentQuestion.xPct}
                    cy={currentQuestion.yPct}
                    r={currentQuestion.radiusPct}
                    className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
                    strokeWidth="0.9"
                  />
                  <circle
                    cx={currentQuestion.xPct}
                    cy={currentQuestion.yPct}
                    r="1.4"
                    className="fill-emerald-600 dark:fill-emerald-400"
                  />
                </>
              )}
            </svg>

            {tapCoords && (
              <div
                style={{ left: `${tapCoords.x}%`, top: `${tapCoords.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 flex flex-col items-center"
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white ${
                    currentResult?.result.isHit ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </span>
              </div>
            )}

            {currentResult && (
              <div
                style={{
                  left: `${Math.min(78, Math.max(22, currentQuestion.xPct))}%`,
                  top: `${Math.max(8, currentQuestion.yPct - currentQuestion.radiusPct - 4)}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-full pointer-events-none z-20 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold whitespace-nowrap shadow-xs"
              >
                {currentQuestion.targetLabel}
              </div>
            )}
          </div>

          {!currentResult && (
            <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[11px] font-medium text-[#5A6A92] dark:text-[#93A3CC] pointer-events-none">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 dark:bg-[#0B142C]/85 backdrop-blur-xs">
                <Target className="w-3 h-3 text-[#1457E0] dark:text-[#5AA2FF]" />
                Tap the map to drop your pin
              </span>
              <span className="font-mono-nums px-2 py-0.5 rounded-full bg-white/85 dark:bg-[#0B142C]/85">
                {zoom.toFixed(1)}x
              </span>
            </div>
          )}
        </div>
      </div>

      {currentResult && (
        <div
          className={`amay-card rounded-[24px] p-4 border-2 space-y-3 ${
            currentResult.result.isHit
              ? "border-emerald-500/45 bg-emerald-500/[0.06]"
              : "border-rose-500/45 bg-rose-500/[0.06]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 min-w-0">
              {currentResult.result.isHit ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <strong className="block text-sm font-bold text-[#0B1B4D] dark:text-white">
                  {currentResult.result.feedbackTitle}
                </strong>
                <p className="text-xs text-[#5A6A92] dark:text-[#93A3CC] mt-0.5 leading-relaxed">
                  {currentResult.result.feedbackDetail}
                </p>
              </div>
            </div>
            <span
              className={`font-mono-nums text-sm font-bold shrink-0 ${
                currentResult.xpEarned >= 0
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {currentResult.xpEarned >= 0 ? `+${currentResult.xpEarned}` : currentResult.xpEarned} XP
            </span>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full h-12 rounded-[18px] amay-play-btn text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{index + 1 < deck.length ? "Next Map Spot" : "See Map Summary"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
