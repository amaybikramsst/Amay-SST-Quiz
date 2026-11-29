import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MapPin,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  INDIA_INTERNAL_BORDERS_PATH,
  INDIA_MAP_VIEWBOX_H,
  INDIA_MAP_VIEWBOX_W,
  INDIA_OUTER_BORDER_PATH,
  INDIA_POLITICAL_STATES,
} from "../lib/indiaPoliticalMap";
import {
  clampPct,
  exportMapQuestionsToCsv,
  INDIA_GEO_PRESETS,
  loadCustomMapQuestions,
  parseMapQuestionsCsv,
  resolveAutoMapLocation,
  resolveGeoPresetFromText,
  SAMPLE_MAP_CSV,
  saveCustomMapQuestions,
  type MapQuestionItem,
  type MapRegionId,
  type ParsedCsvMapRow,
} from "../lib/mapQuizData";

interface EditableMapDraft {
  prompt: string;
  targetLabel: string;
  category: MapQuestionItem["category"];
  difficulty: 0 | 1 | 2 | 3;
  regionId: MapRegionId;
  xPct: number;
  yPct: number;
  radiusPct: number;
  hint: string;
  explanation: string;
}

interface InlineMapEditorProps {
  draft: EditableMapDraft;
  onChange: (next: EditableMapDraft) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel?: string;
}

const InlineMapEditor: React.FC<InlineMapEditorProps> = ({
  draft,
  onChange,
  onSave,
  onCancel,
  saveLabel = "Save Answer",
}) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  const handleRegionChange = (nextRegionId: MapRegionId) => {
    const preset = INDIA_GEO_PRESETS.find((p) => p.id === nextRegionId);
    if (!preset) {
      onChange({ ...draft, regionId: nextRegionId });
      return;
    }
    onChange({
      ...draft,
      regionId: nextRegionId,
      targetLabel: preset.label,
      xPct: preset.xPct,
      yPct: preset.yPct,
      radiusPct: preset.radiusPct,
      explanation: draft.explanation.trim() ? draft.explanation : preset.explanation,
    });
  };

  const handleReAutoLocate = () => {
    const resolved = resolveAutoMapLocation({
      prompt: draft.prompt,
      locationText: draft.targetLabel,
    });
    onChange({
      ...draft,
      xPct: resolved.xPct,
      yPct: resolved.yPct,
      radiusPct: resolved.radiusPct,
      targetLabel: draft.targetLabel.trim() || resolved.targetLabel,
      regionId: resolved.regionId || draft.regionId,
      explanation: draft.explanation.trim() || resolved.explanation,
    });
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = mapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    onChange({
      ...draft,
      xPct: clampPct(((e.clientX - rect.left) / rect.width) * 100),
      yPct: clampPct(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="block space-y-1">
          <span className="font-semibold text-[#0B1B4D] dark:text-white">Question Text</span>
          <input
            type="text"
            value={draft.prompt}
            onChange={(e) => onChange({ ...draft, prompt: e.target.value })}
            className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
          />
        </label>

        <label className="block space-y-1">
          <span className="font-semibold text-[#0B1B4D] dark:text-white">
            Quick Region Preset
          </span>
          <select
            value={draft.regionId}
            onChange={(e) => handleRegionChange(e.target.value as MapRegionId)}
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
        <div className="space-y-1.5">
          <div
            ref={mapRef}
            onClick={handleMapClick}
            role="button"
            tabIndex={0}
            aria-label="Tap to adjust answer location on India map"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") e.preventDefault();
            }}
            className="relative w-full aspect-[100/112] rounded-xl bg-gradient-to-b from-[#D5E9FC] to-[#B7D8F8] dark:from-[#0A1733] dark:to-[#070F22] border border-[#1457E0]/25 overflow-hidden cursor-crosshair select-none"
          >
            <svg
              viewBox={`0 0 ${INDIA_MAP_VIEWBOX_W} ${INDIA_MAP_VIEWBOX_H}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full block"
            >
              {INDIA_POLITICAL_STATES.map((st) => (
                <path
                  key={st.name}
                  d={st.d}
                  className="fill-[#EEF5FF] dark:fill-[#16274D]"
                />
              ))}
              <path
                d={INDIA_INTERNAL_BORDERS_PATH}
                fill="none"
                strokeWidth="0.3"
                className="stroke-[#1457E0]/45 dark:stroke-[#7BB8FF]/45"
              />
              <path
                d={INDIA_OUTER_BORDER_PATH}
                fill="none"
                strokeWidth="0.6"
                className="stroke-[#0B3AA4] dark:stroke-[#5AA2FF]"
              />
              <circle
                cx={draft.xPct}
                cy={(draft.yPct / 100) * INDIA_MAP_VIEWBOX_H}
                r={draft.radiusPct}
                className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="0.9"
              />
            </svg>
            <div
              style={{ left: `${draft.xPct}%`, top: `${draft.yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center border-2 border-white shadow-xs"
            >
              <MapPin className="w-3 h-3" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#5A6A92] dark:text-[#93A3CC]">
            <span>Tap map to move pin</span>
            <span className="font-mono-nums">
              ({draft.xPct}%, {draft.yPct}%)
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#0B1B4D] dark:text-white">Answer Label</span>
              <button
                type="button"
                onClick={handleReAutoLocate}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1457E0] dark:text-[#5AA2FF] hover:underline cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                Auto-locate
              </button>
            </div>
            <input
              type="text"
              value={draft.targetLabel}
              onChange={(e) => onChange({ ...draft, targetLabel: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="block space-y-1">
              <span className="font-semibold text-[#0B1B4D] dark:text-white">Category</span>
              <select
                value={draft.category}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    category: e.target.value as MapQuestionItem["category"],
                  })
                }
                className="w-full px-2 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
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
                value={draft.difficulty}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    difficulty: Number(e.target.value) as 0 | 1 | 2 | 3,
                  })
                }
                className="w-full px-2 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
              >
                <option value={0}>Easy</option>
                <option value={1}>Medium</option>
                <option value={2}>Hard</option>
                <option value={3}>Amay Special</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">
              Hit Zone Radius ({draft.radiusPct}%)
            </span>
            <input
              type="range"
              min={4.5}
              max={18}
              step={0.5}
              value={draft.radiusPct}
              onChange={(e) => onChange({ ...draft, radiusPct: Number(e.target.value) })}
              className="w-full cursor-pointer"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Hint (optional)</span>
            <input
              type="text"
              value={draft.hint}
              onChange={(e) => onChange({ ...draft, hint: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">Explanation</span>
            <input
              type="text"
              value={draft.explanation}
              onChange={(e) => onChange({ ...draft, explanation: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#1846AA]/15 text-[#0B1B4D] dark:text-white"
            />
          </label>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 rounded-xl amay-card text-[#5A6A92] dark:text-[#93A3CC] font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>Cancel</span>
        </button>
        <button
          type="button"
          onClick={onSave}
          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{saveLabel}</span>
        </button>
      </div>
    </div>
  );
};

export const AdminMapQuestionPanel: React.FC = () => {
  const [customQuestions, setCustomQuestions] = useState<MapQuestionItem[]>(() =>
    loadCustomMapQuestions()
  );

  const [mode, setMode] = useState<"single" | "csv">("single");
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState<MapQuestionItem["category"]>("Physiography");
  const [difficulty, setDifficulty] = useState<0 | 1 | 2 | 3>(1);
  const [overrideRegionId, setOverrideRegionId] = useState<MapRegionId | "auto">("auto");
  const [hint, setHint] = useState("");
  const [explanation, setExplanation] = useState("");
  const [savedToast, setSavedToast] = useState<string | null>(null);

  // CSV staging state
  const [csvFileName, setCsvFileName] = useState<string | null>(null);
  const [csvPasteText, setCsvPasteText] = useState("");
  const [csvError, setCsvError] = useState<string | null>(null);
  const [stagedRows, setStagedRows] = useState<ParsedCsvMapRow[]>([]);
  const [editingStagedId, setEditingStagedId] = useState<string | null>(null);
  const [stagedDraft, setStagedDraft] = useState<EditableMapDraft | null>(null);
  const csvFileInputRef = useRef<HTMLInputElement | null>(null);

  // Saved question editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savedDraft, setSavedDraft] = useState<EditableMapDraft | null>(null);

  const flashToast = (message: string) => {
    setSavedToast(message);
    window.setTimeout(() => setSavedToast(null), 2800);
  };

  const autoResolved = resolveAutoMapLocation({
    prompt,
    fallbackPresetId: overrideRegionId === "auto" ? undefined : overrideRegionId,
  });

  const handleAddPlainTextQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const chosen = resolveAutoMapLocation({
      prompt: prompt.trim(),
      fallbackPresetId: overrideRegionId === "auto" ? undefined : overrideRegionId,
    });

    const newItem: MapQuestionItem = {
      id: `map_custom_${Date.now().toString(36)}`,
      prompt: prompt.trim(),
      targetLabel: chosen.targetLabel,
      category: chosen.category && overrideRegionId === "auto" ? chosen.category : category,
      difficulty,
      xPct: chosen.xPct,
      yPct: chosen.yPct,
      radiusPct: chosen.radiusPct,
      regionId: chosen.regionId,
      hint: hint.trim() || undefined,
      explanation: explanation.trim() || chosen.explanation || undefined,
      isCustom: true,
    };

    const updated = [newItem, ...customQuestions];
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    setPrompt("");
    setOverrideRegionId("auto");
    setHint("");
    setExplanation("");
    flashToast(`Added "${newItem.targetLabel}" automatically`);
  };

  const triggerDownloadText = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLoadCsvText = (rawText: string, sourceLabel?: string) => {
    setCsvError(null);
    const { rows, skippedCount } = parseMapQuestionsCsv(rawText);
    if (rows.length === 0) {
      setCsvError(
        "No valid map questions found in CSV. Make sure at least one row has a question or place name."
      );
      setStagedRows([]);
      return;
    }
    setStagedRows(rows);
    setEditingStagedId(null);
    setStagedDraft(null);
    if (sourceLabel) setCsvFileName(sourceLabel);
    const matchedCount = rows.filter((r) => r.confidence !== "fallback").length;
    flashToast(
      `Loaded ${rows.length} row${rows.length === 1 ? "" : "s"} (${matchedCount} auto-located${
        skippedCount > 0 ? `, ${skippedCount} empty skipped` : ""
      })`
    );
  };

  const handleCsvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      setCsvPasteText(text);
      handleLoadCsvText(text, file.name);
    };
    reader.onerror = () => {
      setCsvError("Could not read that CSV file. Please try again.");
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const startEditingStaged = (row: ParsedCsvMapRow) => {
    const fallbackPreset = resolveGeoPresetFromText(
      `${row.targetLabel} ${row.prompt}`,
      row.regionId
    );
    setEditingStagedId(row.tempId);
    setStagedDraft({
      prompt: row.prompt,
      targetLabel: row.targetLabel,
      category: row.category,
      difficulty: row.difficulty,
      regionId: row.regionId || fallbackPreset.id,
      xPct: row.xPct,
      yPct: row.yPct,
      radiusPct: row.radiusPct,
      hint: row.hint || "",
      explanation: row.explanation || "",
    });
  };

  const saveStagedEdit = (tempId: string) => {
    if (!stagedDraft) return;
    setStagedRows((prev) =>
      prev.map((row) =>
        row.tempId === tempId
          ? {
              ...row,
              prompt: stagedDraft.prompt.trim() || row.prompt,
              targetLabel: stagedDraft.targetLabel.trim() || row.targetLabel,
              category: stagedDraft.category,
              difficulty: stagedDraft.difficulty,
              regionId: stagedDraft.regionId,
              xPct: clampPct(stagedDraft.xPct),
              yPct: clampPct(stagedDraft.yPct),
              radiusPct: Math.max(4, Math.min(22, Number(stagedDraft.radiusPct) || 7.5)),
              hint: stagedDraft.hint.trim() || undefined,
              explanation: stagedDraft.explanation.trim() || undefined,
              confidence: "exact_coords",
              matchedSource: "Edited on map",
            }
          : row
      )
    );
    setEditingStagedId(null);
    setStagedDraft(null);
    flashToast("Updated spot in CSV preview");
  };

  const removeStagedRow = (tempId: string) => {
    setStagedRows((prev) => prev.filter((r) => r.tempId !== tempId));
    if (editingStagedId === tempId) {
      setEditingStagedId(null);
      setStagedDraft(null);
    }
  };

  const handleCommitCsvImport = () => {
    if (stagedRows.length === 0) return;
    const now = Date.now().toString(36);
    const imported: MapQuestionItem[] = stagedRows.map((row, idx) => ({
      id: `map_csv_${now}_${idx}`,
      prompt: row.prompt,
      targetLabel: row.targetLabel,
      category: row.category,
      difficulty: row.difficulty,
      xPct: clampPct(row.xPct),
      yPct: clampPct(row.yPct),
      radiusPct: Math.max(4, Math.min(22, Number(row.radiusPct) || 7.5)),
      regionId: row.regionId,
      hint: row.hint,
      explanation: row.explanation,
      isCustom: true,
    }));

    const updated = [...imported, ...customQuestions];
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    setStagedRows([]);
    setCsvFileName(null);
    setCsvPasteText("");
    setEditingStagedId(null);
    setStagedDraft(null);
    flashToast(`Imported ${imported.length} map question${imported.length === 1 ? "" : "s"}`);
  };

  const startEditingSaved = (item: MapQuestionItem) => {
    const preset = resolveGeoPresetFromText(`${item.targetLabel} ${item.prompt}`, item.regionId);
    setEditingId(item.id);
    setSavedDraft({
      prompt: item.prompt,
      targetLabel: item.targetLabel,
      category: item.category,
      difficulty: item.difficulty,
      regionId: item.regionId || preset.id,
      xPct: item.xPct,
      yPct: item.yPct,
      radiusPct: item.radiusPct,
      hint: item.hint || "",
      explanation: item.explanation || "",
    });
  };

  const saveSavedEdit = (id: string) => {
    if (!savedDraft) return;
    const updated = customQuestions.map((q) =>
      q.id === id
        ? {
            ...q,
            prompt: savedDraft.prompt.trim() || q.prompt,
            targetLabel: savedDraft.targetLabel.trim() || q.targetLabel,
            category: savedDraft.category,
            difficulty: savedDraft.difficulty,
            regionId: savedDraft.regionId,
            xPct: clampPct(savedDraft.xPct),
            yPct: clampPct(savedDraft.yPct),
            radiusPct: Math.max(4, Math.min(22, Number(savedDraft.radiusPct) || 9)),
            hint: savedDraft.hint.trim() || undefined,
            explanation: savedDraft.explanation.trim() || undefined,
          }
        : q
    );
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    setEditingId(null);
    setSavedDraft(null);
    flashToast("Updated map answer & spot");
  };

  const handleDelete = (id: string) => {
    const updated = customQuestions.filter((q) => q.id !== id);
    setCustomQuestions(updated);
    saveCustomMapQuestions(updated);
    if (editingId === id) {
      setEditingId(null);
      setSavedDraft(null);
    }
  };

  const stagedAutoCount = stagedRows.filter((r) => r.confidence !== "fallback").length;
  const stagedReviewCount = stagedRows.length - stagedAutoCount;

  return (
    <div className="amay-card rounded-[24px] p-4 sm:p-5 space-y-4 border border-[#1846AA]/15 dark:border-white/10">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div>
          <h3 className="text-base font-bold text-[#0B1B4D] dark:text-white">
            India Map Questions
          </h3>
          <p className="text-xs text-[#5A6A92] dark:text-[#93A3CC]">
            Add questions by typing or uploading a CSV—locations are placed on the India map automatically, and you can edit any spot anytime.
          </p>
        </div>
        {savedToast && (
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            {savedToast}
          </span>
        )}
      </div>

      {/* Mode Switcher: Single vs CSV Upload */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#1457E0]/[0.06] dark:bg-white/[0.05] border border-[#1846AA]/10 dark:border-white/10 text-xs">
        <button
          type="button"
          onClick={() => setMode("single")}
          className={`py-2 px-3 rounded-xl font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
            mode === "single"
              ? "bg-white dark:bg-[#1457E0] text-[#0B1B4D] dark:text-white shadow-xs"
              : "text-[#5A6A92] dark:text-[#93A3CC] hover:text-[#0B1B4D] dark:hover:text-white"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Single</span>
        </button>
        <button
          type="button"
          onClick={() => setMode("csv")}
          className={`py-2 px-3 rounded-xl font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
            mode === "csv"
              ? "bg-white dark:bg-[#1457E0] text-[#0B1B4D] dark:text-white shadow-xs"
              : "text-[#5A6A92] dark:text-[#93A3CC] hover:text-[#0B1B4D] dark:hover:text-white"
          }`}
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          <span>Upload CSV</span>
        </button>
      </div>

      {mode === "single" ? (
        <form onSubmit={handleAddPlainTextQuestion} className="space-y-3 text-xs">
          <label className="block space-y-1">
            <span className="font-semibold text-[#0B1B4D] dark:text-white">
              Question (Plain Text) *
            </span>
            <input
              type="text"
              required
              placeholder="e.g., Locate Hirakud Dam, Where is Champaran?, or Tap Thar Desert"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-white/10 border border-[#1846AA]/15 text-sm text-[#0B1B4D] dark:text-white"
            />
          </label>

          {prompt.trim().length > 0 && (
            <div
              className={`rounded-xl px-3 py-2 border flex items-center justify-between gap-2 flex-wrap ${
                autoResolved.confidence === "fallback"
                  ? "bg-amber-500/10 border-amber-500/30"
                  : "bg-[#1457E0]/[0.06] dark:bg-[#5AA2FF]/10 border-[#1457E0]/20"
              }`}
            >
              <span className="font-medium text-[#0B1B4D] dark:text-white inline-flex items-center gap-1.5">
                {autoResolved.confidence === "fallback" ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5 text-[#1457E0] dark:text-[#5AA2FF] shrink-0" />
                )}
                <span>
                  {autoResolved.confidence === "fallback"
                    ? "Spot not recognized—pick a region below or edit on map after adding:"
                    : "Auto-located:"}{" "}
                  <strong className="font-bold text-[#1457E0] dark:text-[#5AA2FF]">
                    {autoResolved.targetLabel}
                  </strong>
                </span>
              </span>
              <span className="font-mono-nums text-[11px] text-[#5A6A92] dark:text-[#93A3CC]">
                ({autoResolved.xPct}%, {autoResolved.yPct}%)
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="block space-y-1">
              <span className="font-semibold text-[#0B1B4D] dark:text-white">
                Auto / Override Spot
              </span>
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
              <span className="font-semibold text-[#0B1B4D] dark:text-white">
                Hint (optional)
              </span>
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
      ) : (
        <div className="space-y-3 text-xs">
          <input
            ref={csvFileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleCsvFileChange}
            className="hidden"
          />

          <div className="rounded-2xl p-4 border-2 border-dashed border-[#1457E0]/30 dark:border-[#5AA2FF]/30 bg-[#1457E0]/[0.04] dark:bg-[#5AA2FF]/[0.06] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="space-y-0.5">
                <p className="font-bold text-sm text-[#0B1B4D] dark:text-white">
                  Upload Map Questions CSV
                </p>
                <p className="text-[11px] text-[#5A6A92] dark:text-[#93A3CC] leading-relaxed">
                  Supports columns like{" "}
                  <code className="font-mono text-[#1457E0] dark:text-[#5AA2FF]">
                    question, location, category, difficulty, hint, explanation
                  </code>{" "}
                  (and optional{" "}
                  <code className="font-mono text-[#1457E0] dark:text-[#5AA2FF]">lat, lon</code>).
                  Even a simple 1-column list of questions auto-locates cities, states, dams, ports & CBSE sites!
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => csvFileInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl amay-play-btn text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose CSV File</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerDownloadText(SAMPLE_MAP_CSV, "amay-map-questions-sample.csv")}
                  className="px-3 py-2 rounded-xl amay-card border border-[#1846AA]/15 text-[#1457E0] dark:text-[#5AA2FF] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Sample CSV</span>
                </button>
              </div>
            </div>

            {csvFileName && (
              <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                Loaded file: {csvFileName}
              </p>
            )}

            <details className="pt-1">
              <summary className="cursor-pointer font-semibold text-[#1457E0] dark:text-[#5AA2FF] select-none">
                Or paste CSV rows directly
              </summary>
              <div className="mt-2 space-y-2">
                <textarea
                  rows={4}
                  value={csvPasteText}
                  onChange={(e) => setCsvPasteText(e.target.value)}
                  placeholder={"question,location,category,difficulty,hint\nLocate Hirakud Dam,Hirakud Dam,Rivers & Lakes,1,Odisha Mahanadi"}
                  className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-white/10 border border-[#1846AA]/15 text-xs font-mono text-[#0B1B4D] dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => handleLoadCsvText(csvPasteText, "Pasted CSV")}
                  disabled={!csvPasteText.trim()}
                  className="px-3.5 py-1.5 rounded-xl bg-[#1457E0] text-white font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Auto-Locate Rows
                </button>
              </div>
            </details>
          </div>

          {csvError && (
            <div className="rounded-xl px-3 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 font-medium">
              {csvError}
            </div>
          )}

          {stagedRows.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#0B1B4D] dark:text-white">
                    Review Auto-Located Spots ({stagedRows.length})
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    {stagedAutoCount} auto-located
                  </span>
                  {stagedReviewCount > 0 && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-semibold">
                      <AlertTriangle className="w-3 h-3" />
                      {stagedReviewCount} needs check
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setStagedRows([]);
                      setCsvFileName(null);
                      setEditingStagedId(null);
                      setStagedDraft(null);
                    }}
                    className="px-2.5 py-1.5 rounded-xl amay-card text-[#5A6A92] dark:text-[#93A3CC] font-semibold cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleCommitCsvImport}
                    className="px-3.5 py-1.5 rounded-xl amay-play-btn text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Import All {stagedRows.length}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-0.5">
                {stagedRows.map((row) => {
                  const isEditingRow = editingStagedId === row.tempId;
                  return (
                    <div
                      key={row.tempId}
                      className={`rounded-2xl p-3 border space-y-2.5 ${
                        row.confidence === "fallback"
                          ? "bg-amber-500/[0.06] border-amber-500/35"
                          : "bg-white/75 dark:bg-white/[0.05] border-[#1846AA]/12 dark:border-white/10"
                      }`}
                    >
                      {!isEditingRow || !stagedDraft ? (
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-mono-nums text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#1457E0]/10 text-[#1457E0] dark:text-[#5AA2FF]">
                                Row {row.rowNumber}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  row.confidence === "fallback"
                                    ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                }`}
                              >
                                {row.confidence === "fallback"
                                  ? "Click Edit to place spot"
                                  : row.matchedSource}
                              </span>
                            </div>
                            <p className="font-bold text-[#0B1B4D] dark:text-white leading-snug">
                              {row.prompt}
                            </p>
                            <p className="text-[11px] font-medium text-[#5A6A92] dark:text-[#93A3CC]">
                              Spot:{" "}
                              <strong className="text-[#1457E0] dark:text-[#5AA2FF] font-semibold">
                                {row.targetLabel}
                              </strong>{" "}
                              · <span className="font-mono-nums">({row.xPct}%, {row.yPct}%)</span> ·{" "}
                              {row.category}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => startEditingStaged(row)}
                              aria-label={`Edit row ${row.rowNumber}`}
                              className="px-2 py-1 rounded-lg bg-[#1457E0]/10 text-[#1457E0] dark:text-[#5AA2FF] font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => removeStagedRow(row.tempId)}
                              aria-label={`Remove row ${row.rowNumber}`}
                              className="p-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <InlineMapEditor
                          draft={stagedDraft}
                          onChange={setStagedDraft}
                          onSave={() => saveStagedEdit(row.tempId)}
                          onCancel={() => {
                            setEditingStagedId(null);
                            setStagedDraft(null);
                          }}
                          saveLabel="Update Row"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCommitCsvImport}
                className="w-full h-11 rounded-xl amay-play-btn text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>
                  Import {stagedRows.length} Map Question{stagedRows.length === 1 ? "" : "s"}
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {customQuestions.length > 0 && (
        <div className="space-y-2.5 pt-3 border-t border-[#1846AA]/10 dark:border-white/10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#5A6A92] dark:text-[#93A3CC]">
              Saved Map Questions ({customQuestions.length})
            </span>
            <button
              type="button"
              onClick={() =>
                triggerDownloadText(
                  exportMapQuestionsToCsv(customQuestions),
                  "amay-saved-map-questions.csv"
                )
              }
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1457E0] dark:text-[#5AA2FF] hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="space-y-2">
            {customQuestions.map((q) => {
              const isEditing = editingId === q.id;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl p-3 bg-white/65 dark:bg-white/[0.04] border border-[#1846AA]/10 dark:border-white/10 text-xs space-y-2.5"
                >
                  {!isEditing || !savedDraft ? (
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
                          · <span className="font-mono-nums">({q.xPct}%, {q.yPct}%)</span> ·{" "}
                          {q.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditingSaved(q)}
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
                    <InlineMapEditor
                      draft={savedDraft}
                      onChange={setSavedDraft}
                      onSave={() => saveSavedEdit(q.id)}
                      onCancel={() => {
                        setEditingId(null);
                        setSavedDraft(null);
                      }}
                      saveLabel="Save Answer"
                    />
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
