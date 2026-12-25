import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pointer, select } from "d3-selection";
import "d3-transition";
import { easeCubicOut } from "d3-ease";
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

interface TapRipple {
  id: number;
  leftPct: number;
  topPct: number;
  tone: "neutral" | "hit" | "miss";
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;
const ZOOM_STEP_FACTOR = 1.45;
const PAN_STEP_SVG_UNITS = 14;

const POLITICAL_STATE_FILLS = [
  "fill-[#FAFBFD] dark:fill-[#142038]",
  "fill-[#F5F7FA] dark:fill-[#17243F]",
  "fill-[#FFFFFF] dark:fill-[#121D33]",
  "fill-[#F2F5F9] dark:fill-[#192846]",
  "fill-[#F7F9FC] dark:fill-[#15223C]",
];

export const MapQuizView: React.FC<MapQuizViewProps> = ({
  onExit,
  onCompleteRound,
  questionsOverride,
}) => {
  const sessionSeenRef = useRef<Set<string>>(new Set());
  const initializedRef = useRef(false);

  const sourceQuestions = useMemo(() => {
    return questionsOverride && questionsOverride.length > 0
      ? questionsOverride
      : getAllMapQuestions();
  }, [questionsOverride]);

  const getQuestionKey = (q: MapQuestionItem, idx: number) =>
    q.id || `${q.category || "map"}::${q.targetLabel || q.prompt || idx}`;

  const pickCycleDeck = useCallback((source: MapQuestionItem[]): MapQuestionItem[] => {
    const roundSize = Math.min(8, source.length);
    if (roundSize === 0) return [];

    const keyed = source.map((q, idx) => ({ key: getQuestionKey(q, idx), item: q }));
    const validKeys = new Set(keyed.map((k) => k.key));

    const shuffleKeys = (keys: string[]): string[] => {
      const arr = [...keys];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const cycleKey = "amaysst_map_cycle_queue_v4";
    const lastRoundKey = "amaysst_map_last_round_v4";

    let queue: string[] = [];
    let lastRoundKeys: string[] = [];
    try {
      const qRaw = JSON.parse(localStorage.getItem(cycleKey) || "[]");
      if (Array.isArray(qRaw)) {
        queue = qRaw.filter((k): k is string => typeof k === "string" && validKeys.has(k));
      }
      const lRaw = JSON.parse(localStorage.getItem(lastRoundKey) || "[]");
      if (Array.isArray(lRaw)) {
        lastRoundKeys = lRaw.filter((k): k is string => typeof k === "string");
      }
    } catch {
      queue = [];
      lastRoundKeys = [];
    }

    // Prefer items not yet seen in this session or last round
    const sessionSeen = sessionSeenRef.current;
    if (sessionSeen.size >= keyed.length) {
      sessionSeen.clear();
    }

    queue = queue.filter((k) => !sessionSeen.has(k));

    if (queue.length < roundSize) {
      const inQueue = new Set(queue);
      const lastSet = new Set(lastRoundKeys);
      const candidates = shuffleKeys(keyed.map((k) => k.key)).filter((k) => !inQueue.has(k));
      const unseenSession = candidates.filter((k) => !sessionSeen.has(k) && !lastSet.has(k));
      const unseenSessionFallback = candidates.filter((k) => !sessionSeen.has(k));
      const rest = candidates.filter((k) => !unseenSessionFallback.includes(k));
      queue = [...queue, ...unseenSession, ...unseenSessionFallback, ...rest];
    }

    const chosenKeys = queue.slice(0, roundSize);
    const remainingQueue = queue.slice(roundSize);

    chosenKeys.forEach((k) => sessionSeen.add(k));

    try {
      localStorage.setItem(cycleKey, JSON.stringify(remainingQueue));
      localStorage.setItem(lastRoundKey, JSON.stringify(chosenKeys));
    } catch {
      // ignore storage errors
    }

    const mapByKey = new Map<string, MapQuestionItem>();
    keyed.forEach(({ key, item }) => mapByKey.set(key, item));

    const picked = chosenKeys.map((k) => mapByKey.get(k)).filter((q): q is MapQuestionItem => Boolean(q));
    return picked.length === roundSize ? picked : shuffleKeys(keyed.map((k) => k.key)).slice(0, roundSize).map((k) => mapByKey.get(k)!);
  }, []);

  const [deck, setDeck] = useState<MapQuestionItem[]>(() => pickCycleDeck(sourceQuestions));

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      return;
    }
    setDeck(pickCycleDeck(sourceQuestions));
    setIndex(0);
    setTapCoords(null);
    setCurrentResult(null);
    setShowHint(false);
    setHoveredStateName(null);
    setAttempts([]);
    setFinished(false);
  }, [sourceQuestions, pickCycleDeck]);

  const [index, setIndex] = useState(0);
  const [tapCoords, setTapCoords] = useState<{ x: number; y: number } | null>(null);
  const [currentResult, setCurrentResult] = useState<{
    result: MapTapMatchResult;
    xpEarned: number;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [transform, setTransform] = useState<ZoomTransform>(() => zoomIdentity);
  const [isPanning, setIsPanning] = useState(false);
  const [hoveredStateName, setHoveredStateName] = useState<string | null>(null);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [attempts, setAttempts] = useState<RecordedAttempt[]>([]);
  const [finished, setFinished] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const zoomTransformRef = useRef<ZoomTransform>(zoomIdentity);
  const gestureStartTransformRef = useRef<ZoomTransform>(zoomIdentity);
  const suppressNextClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);
  const rippleTimersRef = useRef<number[]>([]);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  const currentQuestion = deck[index];
  const hasActiveMap = !finished && Boolean(currentQuestion);

  const spawnRipple = useCallback(
    (leftPct: number, topPct: number, tone: TapRipple["tone"]) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-5), { id, leftPct, topPct, tone }]);
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
      rippleTimersRef.current.push(timer);
    },
    []
  );

  useEffect(() => {
    return () => {
      rippleTimersRef.current.forEach((id) => window.clearTimeout(id));
      rippleTimersRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!hasActiveMap) return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const behavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([MIN_ZOOM, MAX_ZOOM])
      .wheelDelta((event) => {
        // Smoother, more controlled wheel zoom steps for trackpads & mice
        const dy = -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 0.6 : 0.0022);
        return Math.max(-0.35, Math.min(0.35, dy));
      })
      .extent([
        [0, 0],
        [INDIA_MAP_VIEWBOX_W, INDIA_MAP_VIEWBOX_H],
      ])
      .translateExtent([
        [-12, -12],
        [INDIA_MAP_VIEWBOX_W + 12, INDIA_MAP_VIEWBOX_H + 12],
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
          }, 40);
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

  const animateZoomBy = useCallback((factor: number) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    select(svgEl)
      .transition()
      .duration(300)
      .ease(easeCubicOut)
      .call(behavior.scaleBy, factor);
  }, []);

  const handleZoomIn = useCallback(() => {
    animateZoomBy(ZOOM_STEP_FACTOR);
  }, [animateZoomBy]);

  const handleZoomOut = useCallback(() => {
    animateZoomBy(1 / ZOOM_STEP_FACTOR);
  }, [animateZoomBy]);

  const handleResetZoom = useCallback((animated = true) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) {
      zoomTransformRef.current = zoomIdentity;
      setTransform(zoomIdentity);
      return;
    }
    if (animated) {
      select(svgEl)
        .transition()
        .duration(340)
        .ease(easeCubicOut)
        .call(behavior.transform, zoomIdentity);
    } else {
      select(svgEl).call(behavior.transform, zoomIdentity);
    }
  }, []);

  const handlePanBy = useCallback((dx: number, dy: number) => {
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    select(svgEl)
      .transition()
      .duration(220)
      .ease(easeCubicOut)
      .call(behavior.translateBy, dx, dy);
  }, []);

  const handleFocusTarget = useCallback(() => {
    if (!currentQuestion) return;
    const svgEl = svgRef.current;
    const behavior = zoomBehaviorRef.current;
    if (!svgEl || !behavior) return;
    const targetX = currentQuestion.xPct;
    const targetY = (currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H;
    const scale = 2.4;
    const tx = INDIA_MAP_VIEWBOX_W / 2 - targetX * scale;
    const ty = INDIA_MAP_VIEWBOX_H / 2 - targetY * scale;
    select(svgEl)
      .transition()
      .duration(460)
      .ease(easeCubicOut)
      .call(behavior.transform, zoomIdentity.translate(tx, ty).scale(scale));
  }, [currentQuestion]);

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

    const [screenX, screenY] = zoomTransformRef.current.apply([
      mapX,
      mapY,
    ]);
    spawnRipple(
      (screenX / INDIA_MAP_VIEWBOX_W) * 100,
      (screenY / INDIA_MAP_VIEWBOX_H) * 100,
      evalRes.isHit ? "hit" : "miss"
    );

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
    setHoveredStateName(null);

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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIndex(0);
                setTapCoords(null);
                setCurrentResult(null);
                setShowHint(false);
                setHoveredStateName(null);
                setAttempts([]);
                setFinished(false);
                setDeck(pickCycleDeck(sourceQuestions));
                handleResetZoom(false);
              }}
              className="w-full h-12 rounded-[20px] amay-play-btn text-white font-semibold text-sm cursor-pointer"
            >
              Play Fresh Set
            </button>
            <button
              type="button"
              onClick={onExit}
              className="w-full h-12 rounded-[20px] amay-card text-[#0B1B4D] dark:text-white font-semibold text-sm cursor-pointer"
            >
              Back to Subjects
            </button>
          </div>
        </div>
      </div>
    );
  }

  const zoomLevel = transform.k;
  const isTransformed =
    zoomLevel > MIN_ZOOM + 0.01 || Math.abs(transform.x) > 0.5 || Math.abs(transform.y) > 0.5;
  const borderScale = 1 / Math.pow(zoomLevel, 0.72);
  const progressPct = ((index + (currentResult ? 1 : 0)) / deck.length) * 100;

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
    <div className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden bg-[#F7F9FC] dark:bg-[#081020] flex flex-col px-3 py-2.5 sm:px-4 sm:py-3 gap-2 select-none">
      <style>{`
        @keyframes amayMapRippleExpand {
          0% {
            transform: translate(-50%, -50%) scale(0.25);
            opacity: 0.95;
          }
          100% {
            transform: translate(-50%, -50%) scale(2.8);
            opacity: 0;
          }
        }
        @keyframes amayTargetPulse {
          0%, 100% {
            opacity: 0.9;
            transform-box: fill-box;
            transform-origin: center;
          }
          50% {
            opacity: 0.35;
          }
        }
        .amay-map-ripple {
          animation: amayMapRippleExpand 640ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .amay-target-ring {
          animation: amayTargetPulse 1.6s ease-in-out infinite;
        }
      `}</style>

      {/* Top HUD Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          aria-label="Close map quiz"
          className="amay-card rounded-[16px] px-3 py-2 text-[#111827] dark:text-[#EAF0FF] font-semibold cursor-pointer active:scale-95 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 max-w-[200px] space-y-1">
          <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full amay-card text-xs font-bold text-[#111827] dark:text-white">
            <Compass className="w-3.5 h-3.5 text-[#1457E0] dark:text-[#5AA2FF]" />
            <span className="font-mono-nums">
              Map {index + 1}/{deck.length}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#111827] dark:bg-[#5AA2FF] transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoomLevel <= MIN_ZOOM + 0.01}
            aria-label="Zoom out map"
            title="Zoom out (-)"
            className="amay-card rounded-[12px] p-2 text-[#111827] dark:text-white disabled:opacity-40 cursor-pointer active:scale-95 transition"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomLevel >= MAX_ZOOM - 0.01}
            aria-label="Zoom in map"
            title="Zoom in (+)"
            className="amay-card rounded-[12px] p-2 text-[#111827] dark:text-white disabled:opacity-40 cursor-pointer active:scale-95 transition"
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

      {/* Compact Prompt Card (Single-Page Fit) */}
      <div className="shrink-0 amay-card rounded-[20px] px-3.5 py-2.5 space-y-1 border border-black/15 dark:border-white/15">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/10 text-[#111827] dark:text-[#DCE6FF] font-semibold">
            {currentQuestion.category}
          </span>
          <div className="flex items-center gap-2">
            {hoveredStateName && !currentResult && (
              <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-[#13203A] border border-black/25 dark:border-white/20 text-[11px] font-bold text-[#111827] dark:text-white transition-all">
                {hoveredStateName}
              </span>
            )}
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
        </div>

        <h1 className="font-display text-sm sm:text-base font-bold text-[#0B1B4D] dark:text-white leading-tight line-clamp-2">
          {currentQuestion.prompt}
        </h1>

        {showHint && currentQuestion.hint && !currentResult && (
          <p className="text-xs font-medium text-[#374151] dark:text-[#C5D2F0] bg-black/[0.04] dark:bg-white/[0.05] rounded-xl px-3 py-2 border border-black/10 dark:border-white/10">
            Hint: {currentQuestion.hint}
          </p>
        )}
      </div>

      {/* Full-Screen Whitish Map Canvas with Crisp Black Political Borders */}
      <div className="flex-1 min-h-0 w-full rounded-[24px] p-2 bg-white dark:bg-[#0B1324] border-2 border-[#111827] dark:border-white/25 shadow-[0_14px_34px_-16px_rgba(17,24,39,0.35)] overflow-hidden flex">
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
          className="relative w-full h-full rounded-[18px] bg-[#F7F9FC] dark:bg-[#091120] border border-[#111827]/25 dark:border-white/15 overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1457E0]"
        >
          <svg
            ref={svgRef}
            onPointerDown={handlePointerDown}
            onPointerLeave={() => setHoveredStateName(null)}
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
              {/* Subtle crisp graticule */}
              <line
                x1="25"
                y1="0"
                x2="25"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="#111827"
                strokeOpacity={0.07}
                strokeWidth={0.2 * borderScale}
              />
              <line
                x1="50"
                y1="0"
                x2="50"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="#111827"
                strokeOpacity={0.07}
                strokeWidth={0.2 * borderScale}
              />
              <line
                x1="75"
                y1="0"
                x2="75"
                y2={INDIA_MAP_VIEWBOX_H}
                stroke="#111827"
                strokeOpacity={0.07}
                strokeWidth={0.2 * borderScale}
              />
              <line
                x1="0"
                y1="56"
                x2="100"
                y2="56"
                stroke="#111827"
                strokeOpacity={0.14}
                strokeDasharray={`${1.3 * borderScale} ${1.3 * borderScale}`}
                strokeWidth={0.24 * borderScale}
              />

              {/* Water body labels at accurate geographic positions */}
              <text
                x="14"
                y="78"
                textAnchor="middle"
                fontSize="2.1"
                fontWeight="700"
                letterSpacing="0.32"
                className="fill-[#111827]/55 dark:fill-[#DCE6FF]/55 select-none pointer-events-none"
              >
                ARABIAN SEA
              </text>
              <text
                x="74"
                y="76"
                textAnchor="middle"
                fontSize="2.1"
                fontWeight="700"
                letterSpacing="0.32"
                className="fill-[#111827]/55 dark:fill-[#DCE6FF]/55 select-none pointer-events-none"
              >
                BAY OF BENGAL
              </text>
              <text
                x="50"
                y="107.5"
                textAnchor="middle"
                fontSize="2.15"
                fontWeight="700"
                letterSpacing="0.42"
                className="fill-[#111827]/60 dark:fill-[#DCE6FF]/60 select-none pointer-events-none"
              >
                INDIAN OCEAN
              </text>

              {/* Official Indian Political States & Union Territories */}
              {INDIA_POLITICAL_STATES.map((st, idx) => {
                const isHovered = hoveredStateName === st.name;
                return (
                  <path
                    key={st.name}
                    d={st.d}
                    onPointerEnter={() => setHoveredStateName(st.name)}
                    className={`${POLITICAL_STATE_FILLS[idx % POLITICAL_STATE_FILLS.length]} ${
                      isHovered
                        ? "fill-[#DCEBFF] dark:fill-[#244073]"
                        : "hover:fill-[#DCEBFF] dark:hover:fill-[#244073]"
                    } transition-colors duration-150`}
                  />
                );
              })}

              {/* Clear black internal state borders */}
              <path
                d={INDIA_INTERNAL_BORDERS_PATH}
                fill="none"
                stroke="#111827"
                strokeOpacity={0.72}
                strokeWidth={0.34 * borderScale}
                strokeLinejoin="round"
                className="dark:stroke-[#E5EEFF]/65 pointer-events-none"
              />

              {/* Strong black international & coastal border of India */}
              <path
                d={INDIA_OUTER_BORDER_PATH}
                fill="none"
                stroke="#090D16"
                strokeWidth={0.72 * borderScale}
                strokeLinejoin="round"
                className="dark:stroke-white pointer-events-none"
              />

              {currentResult && (
                <>
                  {tapCoords && (
                    <line
                      x1={tapCoords.x}
                      y1={(tapCoords.y / 100) * INDIA_MAP_VIEWBOX_H}
                      x2={currentQuestion.xPct}
                      y2={(currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                      stroke={currentResult.result.isHit ? "#059669" : "#E11D48"}
                      strokeWidth={0.75 * borderScale}
                      strokeDasharray={`${1.4 * borderScale} ${1.1 * borderScale}`}
                    />
                  )}
                  <circle
                    cx={currentQuestion.xPct}
                    cy={(currentQuestion.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                    r={currentQuestion.radiusPct}
                    className="amay-target-ring fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400 pointer-events-none"
                    strokeWidth={0.9 * borderScale}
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

          {/* Animated tap ripples */}
          {ripples.map((r) => (
            <span
              key={r.id}
              style={{ left: `${r.leftPct}%`, top: `${r.topPct}%` }}
              aria-hidden="true"
              className={`amay-map-ripple absolute w-7 h-7 rounded-full border-2 pointer-events-none z-10 ${
                r.tone === "hit"
                  ? "border-emerald-600 bg-emerald-500/20"
                  : r.tone === "miss"
                    ? "border-rose-600 bg-rose-500/20"
                    : "border-[#111827] bg-[#111827]/15 dark:border-white dark:bg-white/15"
              }`}
            />
          ))}

          {transformedTapScreenPct && (
            <div
              style={{
                left: `${transformedTapScreenPct.leftPct}%`,
                top: `${transformedTapScreenPct.topPct}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 flex flex-col items-center transition-all duration-150"
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white ${
                  currentResult?.result.isHit
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 text-white"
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
              className="absolute -translate-x-1/2 -translate-y-full -mt-1.5 pointer-events-none z-20 px-2.5 py-0.5 rounded-full bg-[#111827] text-white text-[10px] font-bold whitespace-nowrap shadow-sm border border-white/20"
            >
              {currentQuestion.targetLabel}
            </div>
          )}

          {/* Bottom status pill + quick zoom-to-spot action */}
          <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2 text-[11px] font-medium text-[#111827] dark:text-[#DCE6FF] pointer-events-none">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#0B142C]/95 border border-black/15 dark:border-white/15 shadow-2xs">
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

            <div className="flex items-center gap-1.5 pointer-events-auto">
              {currentResult && (
                <button
                  type="button"
                  onClick={handleFocusTarget}
                  className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow-2xs cursor-pointer hover:bg-emerald-700 transition"
                >
                  Zoom spot
                </button>
              )}
              <span className="font-mono-nums px-2 py-0.5 rounded-full bg-white/95 dark:bg-[#0B142C]/95 border border-black/15 dark:border-white/15 shadow-2xs shrink-0">
                {zoomLevel.toFixed(1)}x
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Feedback Bar (Single-Page Fit) */}
      {currentResult && (
        <div
          className={`shrink-0 amay-card rounded-[20px] px-3.5 py-2.5 border-2 space-y-2 transition-all duration-200 ${
            currentResult.result.isHit
              ? "border-emerald-600/50 bg-emerald-500/[0.06]"
              : "border-rose-600/50 bg-rose-500/[0.06]"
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
            className="w-full h-10 rounded-[14px] amay-play-btn text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{index + 1 < deck.length ? "Next Map Spot" : "See Map Summary"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
