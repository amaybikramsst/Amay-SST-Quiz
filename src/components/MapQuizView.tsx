import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pointer, select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import {
  CheckCircle2,
  ChevronRight,
  Compass,
  HelpCircle,
  MapPin,
  Move,
  RotateCcw,
  Target,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  INDIA_INTERNAL_BORDERS_PATH,
  INDIA_MAP_VIEWBOX_H,
  INDIA_MAP_VIEWBOX_W,
  INDIA_OUTER_BORDER_PATH,
  INDIA_POLITICAL_STATES,
} from "../lib/indiaPoliticalMap";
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

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;
const ZOOM_STEP_FACTOR = 1.5;
const PAN_STEP_SVG_UNITS = 12;

const POLITICAL_STATE_FILLS = [
  "fill-[#E8F2FF] dark:fill-[#16274D]",
  "fill-[#F4F8FF] dark:fill-[#1A2F5C]",
  "fill-[#DDEBFD] dark:fill-[#132245]",
  "fill-[#EDF5FF] dark:fill-[#1E3566]",
  "fill-[#E2EEFD] dark:fill-[#182B54]",
];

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
  const [transform, setTransform] = useState<ZoomTransform>(() => zoomIdentity);
  const [isPanning, setIsPanning] = useState(false);
  const [attempts, setAttempts] = useState<RecordedAttempt[]>([]);
  const [finished, setFinished] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const zoomTransformRef = useRef<ZoomTransform>(zoomIdentity);
  const gestureStartTransformRef = useRef<ZoomTransform>(zoomIdentity);
  const suppressNextClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  const currentQuestion = deck[index];
  const hasActiveMap = !finished && Boolean(currentQuestion);

  useEffect(() => {
    if (!hasActiveMap) return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([MIN_ZOOM, MAX_ZOOM])
      .extent([
        [0, 0],
        [INDIA_MAP_VIEWBOX_W, INDIA_MAP_VIEWBOX_H],
      ])
      .translateExtent([
        [-10, -10],
        [INDIA_MAP_VIEWBOX_W + 10, INDIA_MAP_VIEWBOX_H + 10],
      ])
      .clickDistance(6)
      .on("start", (event) => {
        gestureStartTransformRef.current = event.transform;
        const srcType = event.sourceEvent?.type as string | undefined;
        if (srcType === "mousedown" || srcType === "touchstart" || srcType === "pointerdown") {
          setIsPanning(true);
        }
      })
      .on("zoom", (event) => {
        const nextTransform: ZoomTransform = event.transform;
        zoomTransformRef.current = nextTransform;
        setTransform(nextTransform);

        const srcType = event.sourceEvent?.type as string | undefined;
        if (srcType && srcType !== "wheel") {
          const start = gestureStartTransformRef.current;
          const moved =
            Math.abs(nextTransform.k - start.k) > 0.002 ||
            Math.abs(nextTransform.x - start.x) > 0.25 ||
            Math.abs(nextTransform.y - start.y) > 0.25;
          if (moved) {
            suppressNextClickRef.current = true;
          }
        }
      })
      .on("end", () => {
        setIsPanning(false);
        if (suppressNextClickRef.current) {
          if (suppressTimerRef.current !== null) {
            window.clearTimeout(suppressTimerRef.current);
          }
          suppressTimerRef.current = window.setTimeout(() => {
            suppressNextClickRef.current = false;
            suppressTimerRef.current = null;
          }, 80);
        }
      });

    zoomBehaviorRef.current = behavior;

    const selection = select(svgEl);
    selection.call(behavior).on("dblclick.zoom", null);
    selection.call(behavior.transform, zoomTransformRef.current);

    return () => {
      selection.interrupt().on(".zoom", null);
      zoomBehaviorRef.current = null;
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
    };
  }, [hasActiveMap]);

  const handleZoomIn = useCallback(() => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    select(svgEl).transition().duration(220).call(behavior.scaleBy, ZOOM_STEP_FACTOR);
  }, []);

  const handleZoomOut = useCallback(() => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    select(svgEl).transition().duration(220).call(behavior.scaleBy, 1 / ZOOM_STEP_FACTOR);
  }, []);

  const handleResetZoom = useCallback((animated = true) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) {
      zoomTransformRef.current = zoomIdentity;
      setTransform(zoomIdentity);
      return;
    }
    if (animated) {
      select(svgEl).transition().duration(240).call(behavior.transform, zoomIdentity);
    } else {
      select(svgEl).call(behavior.transform, zoomIdentity);
    }
  }, []);

  const handlePanBy = useCallback((dx: number, dy: number) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    select(svgEl).transition().duration(180).call(behavior.translateBy, dx, dy);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!e.isPrimary) return;
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (finished || !currentQuestion || currentResult) return;
    if (suppressNextClickRef.current) return;

    if (pointerDownPosRef.current) {
      const dx = e.clientX - pointerDownPosRef.current.x;
      const dy = e.clientY - pointerDownPosRef.current.y;
      pointerDownPosRef.current = null;
      if (Math.hypot(dx, dy) > 6) return;
    }

    const svgEl = svgRef.current;
    if (!svgEl) return;

    const [svgX, svgY] = pointer(e.nativeEvent, svgEl);
    if (!Number.isFinite(svgX) || !Number.isFinite(svgY)) return;

    const [mapX, mapY] = zoomTransformRef.current.invert([svgX, svgY]);
    const rawXPct = (mapX / INDIA_MAP_VIEWBOX_W) * 100;
    const rawYPct = (mapY / INDIA_MAP_VIEWBOX_H) * 100;
    const xPct = Math.max(2, Math.min(98, Number(rawXPct.toFixed(1))));
    const yPct = Math.max(2, Math.min(98, Number(rawYPct.toFixed(1))));

    const aspect = INDIA_MAP_VIEWBOX_W / INDIA_MAP_VIEWBOX_H;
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

    if (index + 1 < deck.length) {
      handleResetZoom(true);
      setIndex((prev) => prev + 1);
    } else {
      zoomTransformRef.current = zoomIdentity;
      setTransform(zoomIdentity);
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

  const zoomLevel = transform.k;
  const isTransformed =
    zoomLevel > MIN_ZOOM + 0.01 || Math.abs(transform.x) > 0.5 || Math.abs(transform.y) > 0.5;
  const strokeScale = 1 / Math.sqrt(zoomLevel);

  const transformedTapScreenPct = tapCoords
    ? (() => {
        const [sx, sy] = transform.apply([
          tapCoords.x,
          (tapCoords.y / 100) * INDIA_MAP_VIEWBOX_H,
        ]);
        return {
          leftPct: (sx / INDIA_MAP_VIEWBOX_W) * 100,
          topPct: (sy / INDIA_MAP_VIEWBOX_H) * 100,
        };
      })()
    : null;

  const transformedLabelScreenPct = currentResult
    ? (() => {
        const targetSvgY = (currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H;
        const [sx, sy] = transform.apply([
          currentQuestion.xPct,
          targetSvgY - currentQuestion.radiusPct,
        ]);
        const rawLeft = (sx / INDIA_MAP_VIEWBOX_W) * 100;
        const rawTop = (sy / INDIA_MAP_VIEWBOX_H) * 100;
        return {
          leftPct: zoomLevel <= 1.05 ? Math.min(80, Math.max(20, rawLeft)) : rawLeft,
          topPct: zoomLevel <= 1.05 ? Math.max(10, rawTop) : rawTop,
        };
      })()
    : null;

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
            onClick={handleZoomOut}
            disabled={zoomLevel <= MIN_ZOOM + 0.01}
            aria-label="Zoom out map"
            title="Zoom out (-)"
            className="amay-card rounded-[12px] p-2 text-[#0B1B4D] dark:text-white disabled:opacity-40 cursor-pointer active:scale-95 transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomLevel >= MAX_ZOOM - 0.01}
            aria-label="Zoom in map"
            title="Zoom in (+)"
            className="amay-card rounded-[12px] p-2 text-[#0B1B4D] dark:text-white disabled:opacity-40 cursor-pointer active:scale-95 transition"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {isTransformed && (
            <button
              type="button"
              onClick={() => handleResetZoom(true)}
              aria-label="Reset map zoom and position"
              title="Reset view (0)"
              className="amay-card rounded-[12px] p-2 text-[#1457E0] dark:text-[#5AA2FF] cursor-pointer active:scale-95 transition"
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
          role="application"
          tabIndex={0}
          aria-label="Interactive political map of India. Scroll or pinch to zoom, drag to pan, and tap on the requested location."
          onKeyDown={(e) => {
            if (e.key === "+" || e.key === "=") {
              e.preventDefault();
              handleZoomIn();
            } else if (e.key === "-" || e.key === "_") {
              e.preventDefault();
              handleZoomOut();
            } else if (e.key === "0") {
              e.preventDefault();
              handleResetZoom(true);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              handlePanBy(PAN_STEP_SVG_UNITS / zoomLevel, 0);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              handlePanBy(-PAN_STEP_SVG_UNITS / zoomLevel, 0);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              handlePanBy(0, PAN_STEP_SVG_UNITS / zoomLevel);
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              handlePanBy(0, -PAN_STEP_SVG_UNITS / zoomLevel);
            }
          }}
          className="relative w-full aspect-[100/112] rounded-[20px] bg-gradient-to-b from-[#D5E9FC] via-[#C6E1FA] to-[#B7D8F8] dark:from-[#0A1733] dark:via-[#08132B] dark:to-[#070F22] overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1457E0]"
        >
          <svg
            ref={svgRef}
            onPointerDown={handlePointerDown}
            onClick={handleMapClick}
            viewBox={`0 0 ${INDIA_MAP_VIEWBOX_W} ${INDIA_MAP_VIEWBOX_H}`}
            preserveAspectRatio="xMidYMid meet"
            className={`w-full h-full block touch-none ${
              isPanning
                ? "cursor-grabbing"
                : currentResult
                  ? "cursor-grab"
                  : "cursor-crosshair"
            }`}
          >
            <g transform={transform.toString()}>
              {/* Subtle geographic graticule */}
              <line
                x1="25"
                y1="0"
                x2="25"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="currentColor"
                strokeWidth={0.2 * strokeScale}
                className="text-[#1457E0]/12 dark:text-white/10"
              />
              <line
                x1="50"
                y1="0"
                x2="50"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="currentColor"
                strokeWidth={0.2 * strokeScale}
                className="text-[#1457E0]/12 dark:text-white/10"
              />
              <line
                x1="75"
                y1="0"
                x2="75"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="currentColor"
                strokeWidth={0.2 * strokeScale}
                className="text-[#1457E0]/12 dark:text-white/10"
              />
              <line
                x1="0"
                y1="28"
                x2="100"
                y2="28"
                stroke="currentColor"
                strokeWidth={0.2 * strokeScale}
                className="text-[#1457E0]/12 dark:text-white/10"
              />
              <line
                x1="0"
                y1="56"
                x2="100"
                y2="56"
                stroke="currentColor"
                strokeWidth={0.25 * strokeScale}
                strokeDasharray={`${1.4 * strokeScale} ${1.4 * strokeScale}`}
                className="text-[#1457E0]/18 dark:text-white/12"
              />
              <line
                x1="0"
                y1="84"
                x2="100"
                y2="84"
                stroke="currentColor"
                strokeWidth={0.2 * strokeScale}
                className="text-[#1457E0]/12 dark:text-white/10"
              />

              {/* Water body labels */}
              <text
                x="6"
                y="79"
                fontSize="2.2"
                fontWeight="700"
                letterSpacing="0.35"
                className="fill-[#1457E0]/45 dark:fill-[#7BB8FF]/35 select-none pointer-events-none"
              >
                ARABIAN SEA
              </text>
              <text
                x="58"
                y="79"
                fontSize="2.2"
                fontWeight="700"
                letterSpacing="0.35"
                className="fill-[#1457E0]/45 dark:fill-[#7BB8FF]/35 select-none pointer-events-none"
              >
                BAY OF BENGAL
              </text>
              <text
                x="32"
                y="108.5"
                fontSize="2.2"
                fontWeight="700"
                letterSpacing="0.4"
                className="fill-[#1457E0]/45 dark:fill-[#7BB8FF]/35 select-none pointer-events-none"
              >
                INDIAN OCEAN
              </text>

              {/* Official Indian Political States & Union Territories (complete J&K and Ladakh) */}
              {INDIA_POLITICAL_STATES.map((st, idx) => (
                <path
                  key={st.name}
                  d={st.d}
                  className={`${POLITICAL_STATE_FILLS[idx % POLITICAL_STATE_FILLS.length]} hover:fill-[#CFE5FF] dark:hover:fill-[#22407A] transition-colors duration-150`}
                />
              ))}

              {/* Crisp internal state boundaries */}
              <path
                d={INDIA_INTERNAL_BORDERS_PATH}
                fill="none"
                strokeWidth={0.28 * strokeScale}
                strokeLinejoin="round"
                className="stroke-[#1457E0]/45 dark:stroke-[#7BB8FF]/45 pointer-events-none"
              />

              {/* Bold official international & coastal border of India */}
              <path
                d={INDIA_OUTER_BORDER_PATH}
                fill="none"
                strokeWidth={0.55 * strokeScale}
                strokeLinejoin="round"
                className="stroke-[#0B3AA4] dark:stroke-[#5AA2FF] pointer-events-none"
              />

              {currentResult && (
                <>
                  {tapCoords && (
                    <line
                      x1={tapCoords.x}
                      y1={(tapCoords.y / 100) * INDIA_MAP_VIEWBOX_H}
                      x2={currentQuestion.xPct}
                      y2={(currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                      stroke={currentResult.result.isHit ? "#10B981" : "#F43F5E"}
                      strokeWidth={0.7 * strokeScale}
                      strokeDasharray={`${1.4 * strokeScale} ${1.2 * strokeScale}`}
                    />
                  )}
                  <circle
                    cx={currentQuestion.xPct}
                    cy={(currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                    r={currentQuestion.radiusPct}
                    className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400 pointer-events-none"
                    strokeWidth={0.85 * strokeScale}
                  />
                  <circle
                    cx={currentQuestion.xPct}
                    cy={(currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                    r={1.35 / Math.pow(zoomLevel, 0.65)}
                    className="fill-emerald-600 dark:fill-emerald-400 pointer-events-none"
                  />
                </>
              )}
            </g>
          </svg>

          {transformedTapScreenPct && (
            <div
              style={{
                left: `${transformedTapScreenPct.leftPct}%`,
                top: `${transformedTapScreenPct.topPct}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 flex flex-col items-center"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white ${
                  currentResult?.result.isHit
                    ? "bg-emerald-500 text-white"
                    : "bg-rose-500 text-white"
                }`}
              >
                <MapPin className="w-4 h-4" />
              </span>
            </div>
          )}

          {transformedLabelScreenPct && currentResult && (
            <div
              style={{
                left: `${transformedLabelScreenPct.leftPct}%`,
                top: `${transformedLabelScreenPct.topPct}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-full -mt-1.5 pointer-events-none z-20 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold whitespace-nowrap shadow-xs"
            >
              {currentQuestion.targetLabel}
            </div>
          )}

          <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2 text-[11px] font-medium text-[#5A6A92] dark:text-[#93A3CC] pointer-events-none">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/85 dark:bg-[#0B142C]/85 backdrop-blur-xs">
              {currentResult ? (
                <>
                  <Move className="w-3 h-3 text-[#1457E0] dark:text-[#5AA2FF]" />
                  Drag or pinch to explore
                </>
              ) : (
                <>
                  <Target className="w-3 h-3 text-[#1457E0] dark:text-[#5AA2FF]" />
                  Tap to pin · Pinch or drag to explore
                </>
              )}
            </span>
            <span className="font-mono-nums px-2 py-0.5 rounded-full bg-white/85 dark:bg-[#0B142C]/85 backdrop-blur-xs shrink-0">
              {zoomLevel.toFixed(1)}x
            </span>
          </div>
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
