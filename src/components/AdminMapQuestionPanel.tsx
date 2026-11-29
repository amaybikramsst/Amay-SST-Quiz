import React, { useRef, useState } from "react";
import { Check, MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import {
  clampPct,
  INDIA_GEO_PRESETS,
  loadCustomMapQuestions,
  resolveGeoPresetFromText,
  saveCustomMapQuestions,
  type MapQuestionItem,
  type MapRegionId,
} from "../lib/mapQuizData";

const ADMIN_INDIA_PATH =
  "M 45 7 L 52 9 L 56 14 L 53 20 L 58 24 L 64 23 L 68 27 L 64 32 L 70 35 L 77 35 L 84 33 L 91 36 L 89 41 L 82 43 L 78 48 L 76 54 L 71 57 L 67 62 L 62 69 L 57 78 L 52 88 L 48 94 L 45 87 L 41 79 L 36 72 L 31 65 L 24 61 L 17 58 L 14 52 L 18 46 L 15 40 L 19 34 L 26 31 L 32 25 L 36 18 L 40 12 Z";

export const AdminMapQuestionPanel: React.FC = () => {
  const [customQuestions, setCustomQuestions] = useState<MapQuestionItem[]>(() =>
    loadCustomMapQuestions()
  );

  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState<MapQuestionItem["category"]>("Physiography");
  const [difficulty, setDifficulty] = useState<0 | 1 | 2 | 3>(1);
  const [overrideRegionId, setOverrideRegionId] = useState<MapRegionId | "auto">("auto");
  const [hint, setHint] = useState("");
  const [explanation, setExplanation] = useState("");
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState("");
  const [editTargetLabel, setEditTargetLabel] = useState("");
  const [editRegionId, setEditRegionId] = useState<MapRegionId>("thar_desert");
  const [editXPct, setEditXPct] = useState<number>(50);
  const [editYPct, setEditYPct] = useState<number>(50);
  const [editRadiusPct, setEditRadiusPct] = useState<number>(9);
  const [editExplanation, setEditExplanation] = useState("");

  const editMapRef = useRef<HTMLDivElement | null>(null);

  const autoPreset = resolveGeoPresetFromText(
    prompt,
    overrideRegionId === "auto" ? undefined : overrideRegionId
  );

  const handleAddPlainTextQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const chosenPreset = resolveGeoPresetFromText(
      prompt.trim(),
      overrideRegionId === "auto" ? undefined : overrideRegionId
    );

    const newItem: MapQuestionItem = {
      id: `map_custom_${Date.now().toString(36)}`,
      prompt: prompt.trim(),
      targetLabel: chosenPreset.label,
      category,
      difficulty,
      xPct: chosenPreset.xPct,
      yPct: chosenPreset.yPct,
      radiusPct: chosenPreset.radiusPct,
      regionId: chosenPreset.id,
      hint: hint.trim() || undefined,
      explanation: explanation.trim() || chosenPreset.explanation,
      isCustom: true,
    };

    const updated = [newItem, ...customQuestions];
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    setPrompt("");
    setOverrideRegionId("auto");
    setHint("");
    setExplanation("");
    setSavedToast(`Added "${newItem.targetLabel}" automatically`);
    window.setTimeout(() => setSavedToast(null), 2500);
  };

  const startEditing = (item: MapQuestionItem) => {
    const preset = resolveGeoPresetFromText(`${item.targetLabel} ${item.prompt}`, item.regionId);
    setEditingId(item.id);
    setEditPrompt(item.prompt);
    setEditTargetLabel(item.targetLabel);
    setEditRegionId(item.regionId || preset.id);
    setEditXPct(item.xPct);
    setEditYPct(item.yPct);
    setEditRadiusPct(item.radiusPct);
    setEditExplanation(item.explanation || "");
  };

  const handleEditRegionChange = (nextRegionId: MapRegionId) => {
    setEditRegionId(nextRegionId);
    const preset = INDIA_GEO_PRESETS.find((p) => p.id === nextRegionId);
    if (preset) {
      setEditTargetLabel(preset.label);
      setEditXPct(preset.xPct);
      setEditYPct(preset.yPct);
      setEditRadiusPct(preset.radiusPct);
      if (!editExplanation.trim()) {
        setEditExplanation(preset.explanation);
      }
    }
  };

  const handleEditMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = editMapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    setEditXPct(clampPct(((e.clientX - rect.left) / rect.width) * 100));
    setEditYPct(clampPct(((e.clientY - rect.top) / rect.height) * 100));
  };

  const saveEdit = (id: string) => {
    const updated = customQuestions.map((q) =>
      q.id === id
        ? {
            ...q,
            prompt: editPrompt.trim() || q.prompt,
            targetLabel: editTargetLabel.trim() || q.targetLabel,
            regionId: editRegionId,
            xPct: clampPct(editXPct),
            yPct: clampPct(editYPct),
            radiusPct: Math.max(4, Math.min(22, Number(editRadiusPct) || 9)),
            explanation: editExplanation.trim() || undefined,
          }
        : q
    );
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    setEditingId(null);
    setSavedToast("Updated map answer & spot");
    window.setTimeout(() => setSavedToast(null), 2200);
  };

  const handleDelete = (id: string) => {
    const updated = customQuestions.filter((q) => q.id !== id);
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    if (editingId === id) setEditingId(null);
  };

  return (
    <div className="amay-card rounded-[24px] p-4 sm:p-5 space-y-4 border border-[#1846AA]/15 dark:border-white/10">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h3 className="text-base font-bold text-[#0B1B4D] dark:text-white">
            Plain-Text Map Questions
          </h3>
          <p className="text-xs text-[#5A6A92] dark:text-[#93A3CC]">
            Type your question in plain text—coordinates are matched automatically. Edit any answer below if needed.
          </p>
        </div>
        {savedToast && (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            {savedToast}
          </span>
        )}
      </div>

      <form onSubmit={handleAddPlainTextQuestion} className="space-y-3 text-xs">
        <label className="block space-y-1">
          <span className="font-semibold text-[#0B1B4D] dark:text-white">
            Question (Plain Text) *
          </span>
          <input
            type="text"
            required
            placeholder="e.g., Where is the Thar Desert located? or Tap Sundarbans delta"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-sm text-[#0B1B4D] dark:text-white"
          />
        </label>

        {prompt.trim().length > 0 && (
          <div className="rounded-xl px-3 py-2 bg-[#1457E0]/[0.06] dark:bg-[#5AA2FF]/10 border border-[#1457E0]/20 flex items-center justify-between gap-2 flex-wrap">
            <span className="font-medium text-[#0B1B4D] dark:text-white">
              Auto-matched spot:{" "}
              <strong className="font-bold text-[#1457E0] dark:text-[#5AA2FF]">
                {autoPreset.label}
              </strong>
            </span>
            <span className="font-mono-nums text-[11px] text-[#5A6A92] dark:text-[#93A3CC]">
              ({autoPreset.xPct}%, {autoPreset.yPct}%)
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Auto / Override Spot</span>
            <select
              value={overrideRegionId}
              onChange={(e) => setOverrideRegionId(e.target.value as MapRegionId | "auto")}
              className="w-full px-2.5 py-2 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            >
              <option value="auto">Auto-detect from text</option>
              {INDIA_GEO_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MapQuestionItem["category"])}
              className="w-full px-2.5 py-2 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            >
              <option value="Physiography">Physiography</option>
              <option value="States & Capitals">States & Capitals</option>
              <option value="Rivers & Lakes">Rivers & Lakes</option>
              <option value="Borders & Coasts">Borders & Coasts</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Level</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(Number(e.target.value) as 0 | 1 | 2 | 3)}
              className="w-full px-2.5 py-2 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            >
              <option value={0}>Easy</option>
              <option value={1}>Medium</option>
              <option value={2}>Hard</option>
              <option value={3}>Amay Special</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Hint (optional)</span>
            <input
              type="text"
              placeholder="Short clue for students"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">
              Explanation (optional)
            </span>
            <input
              type="text"
              placeholder="Shown after student answers"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            />
          </label>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-xl amay-play-btn text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Map Question</span>
        </button>
      </form>

      {customQuestions.length > 0 && (
        <div className="space-y-2.5 pt-3 border-t border-[#1846AA]/10 dark:border-white/10">
          <span className="block text-xs font-bold text-[#5A6A92] dark:text-[#93A3CC]">
            Saved Map Questions ({customQuestions.length})
          </span>

          <div className="space-y-2">
            {customQuestions.map((q) => {
              const isEditing = editingId === q.id;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl p-3 bg-white/65 dark:bg-white/[0.04] border border-[#1846AA]/10 dark:border-white/10 text-xs space-y-2.5"
                >
                  {!isEditing ? (
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-[#0B1B4D] dark:text-white leading-snug">
                          {q.prompt}
                        </p>
                        <p className="text-[11px] font-medium text-[#5A6A92] dark:text-[#93A3CC] mt-0.5">
                          Answer Spot:{" "}
                          <strong className="text-[#1457E0] dark:text-[#5AA2FF] font-semibold">
                            {q.targetLabel}
                          </strong>{" "}
                          · <span className="font-mono-nums">({q.xPct}%, {q.yPct}%)</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditing(q)}
                          aria-label={`Edit ${q.targetLabel}`}
                          className="p-1.5 rounded-lg text-[#1457E0] dark:text-[#5AA2FF] hover:bg-[#1457E0]/10 cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(q.id)}
                          aria-label={`Delete ${q.targetLabel}`}
                          className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <label className="block space-y-1">
                          <span className="font-semibold text-[#0B1B4D] dark:text-white">
                            Question Text
                          </span>
                          <input
                            type="text"
                            value={editPrompt}
                            onChange={(e) => setEditPrompt(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
                          />
                        </label>

                        <label className="block space-y-1">
                          <span className="font-semibold text-[#0B1B4D] dark:text-white">
                            Answer Region / Preset
                          </span>
                          <select
                            value={editRegionId}
                            onChange={(e) => handleEditRegionChange(e.target.value as MapRegionId)}
                            className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
                          >
                            {INDIA_GEO_PRESETS.map((preset) => (
                              <option key={preset.id} value={preset.id}>
                                {preset.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                        <div
                          ref={editMapRef}
                          onClick={handleEditMapClick}
                          role="button"
                          tabIndex={0}
                          aria-label="Tap to adjust answer location"
                          className="relative w-full aspect-[4/4] rounded-xl bg-sky-100/70 dark:bg-[#0B152C] border border-[#1457E0]/25 overflow-hidden cursor-crosshair select-none"
                        >
                          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                            <path
                              d={ADMIN_INDIA_PATH}
                              className="fill-[#1457E0]/15 dark:fill-[#5AA2FF]/15 stroke-[#1457E0]/60 dark:stroke-[#5AA2FF]/70"
                              strokeWidth="0.9"
                            />
                            <circle
                              cx={editXPct}
                              cy={editYPct}
                              r={editRadiusPct}
                              className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
                              strokeWidth="0.9"
                            />
                          </svg>
                          <div
                            style={{ left: `${editXPct}%`, top: `${editYPct}%` }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center border-2 border-white shadow-xs"
                          >
                            <MapPin className="w-3 h-3" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="block space-y-1">
                            <span className="font-semibold text-[#0B1B4D] dark:text-white">
                              Answer Label
                            </span>
                            <input
                              type="text"
                              value={editTargetLabel}
                              onChange={(e) => setEditTargetLabel(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
                            />
                          </label>

                          <label className="block space-y-1">
                            <span className="font-semibold text-[#0B1B4D] dark:text-white">
                              Hit Zone Radius ({editRadiusPct}%)
                            </span>
                            <input
                              type="range"
                              min={5}
                              max={18}
                              step={0.5}
                              value={editRadiusPct}
                              onChange={(e) => setEditRadiusPct(Number(e.target.value))}
                              className="w-full cursor-pointer"
                            />
                          </label>

                          <label className="block space-y-1">
                            <span className="font-semibold text-[#0B1B4D] dark:text-white">
                              Explanation
                            </span>
                            <input
                              type="text"
                              value={editExplanation}
                              onChange={(e) => setEditExplanation(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
                            />
                          </label>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-xl amay-card text-[#5A6A92] dark:text-[#93A3CC] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(q.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Save Answer</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
