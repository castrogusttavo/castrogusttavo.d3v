"use client";

import { useState } from "react";

import { Graph, GraphBody, GraphRule } from "@/components/ui/graph-frame";
import {
  type Context,
  certainty,
  contradiction,
  type Detectors,
  type Evidence,
  evaluate,
  type ParaClass,
  PRESETS,
} from "@/lib/lpa";
import { cn } from "@/lib/utils";

const CLASS_LABEL: Record<ParaClass, string> = {
  normal: "normal",
  atencao: "atenção",
  degradacao: "degradação",
  critico: "crítico",
  inconsistente: "inconsistente",
};

const DETECTORS: { key: keyof Detectors; label: string }[] = [
  { key: "sast", label: "SAST" },
  { key: "sca", label: "SCA" },
  { key: "dast", label: "DAST" },
];

const CONTEXT: { key: keyof Context; label: string }[] = [
  { key: "testCode", label: "código de teste" },
  { key: "maintenanceWindow", label: "janela de pentest" },
  { key: "publicNoAuth", label: "público, sem autenticação" },
];

const fmt = (value: number) => value.toFixed(2).replace(".", ",");

function Slider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex items-center gap-3">
      <span className="w-4 text-graph-muted">{label}</span>
      <input
        aria-label={label}
        className="h-4 min-w-0 flex-1 accent-graph-accent"
        max={1}
        min={0}
        onChange={(event) => onChange(Number(event.target.value))}
        step={0.01}
        type="range"
        value={value}
      />
      <span className="w-10 text-right tabular-nums">{fmt(value)}</span>
    </label>
  );
}

function Verdict({
  label,
  value,
  strong,
}: {
  label: string;
  value: ParaClass;
  strong: boolean;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-graph-muted">{label}</span>
      <span
        className={cn(
          "text-xl",
          strong ? "text-graph-accent" : "text-foreground",
        )}
      >
        {CLASS_LABEL[value]}
      </span>
    </div>
  );
}

export function LpaPlayground() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [detectors, setDetectors] = useState<Detectors>(PRESETS[0].detectors);
  const [context, setContext] = useState<Context>(PRESETS[0].context);

  const result = evaluate(detectors, context);
  const preset = PRESETS.find((item) => item.id === presetId);
  const differs = result.naive !== result.cluster;
  const mean: Evidence = result.aggregated;

  function pick(id: string) {
    const next = PRESETS.find((item) => item.id === id);
    if (!next) return;
    setPresetId(id);
    setDetectors(next.detectors);
    setContext(next.context);
  }

  function setEvidence(
    key: keyof Detectors,
    part: keyof Evidence,
    value: number,
  ) {
    setPresetId("");
    setDetectors((current) => ({
      ...current,
      [key]: { ...current[key], [part]: value },
    }));
  }

  return (
    <Graph title="PLAYGROUND · LPA2v">
      <GraphBody className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((item) => (
            <button
              className={cn(
                "border border-dashed border-graph-frame px-2 py-1 text-xs",
                item.id === presetId
                  ? "text-graph-accent"
                  : "text-graph-muted hover:text-foreground",
              )}
              key={item.id}
              onClick={() => pick(item.id)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="min-h-10 text-graph-muted">
          {preset?.description ?? "Ajuste manual: mexa nos controles abaixo."}
        </p>

        <div className="flex flex-col gap-5">
          {DETECTORS.map(({ key, label }) => (
            <fieldset className="flex flex-col gap-2" key={key}>
              <legend className="mb-1 text-foreground">{label}</legend>
              <Slider
                label="μ"
                onChange={(value) => setEvidence(key, "mu", value)}
                value={detectors[key].mu}
              />
              <Slider
                label="λ"
                onChange={(value) => setEvidence(key, "lambda", value)}
                value={detectors[key].lambda}
              />
            </fieldset>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {CONTEXT.map(({ key, label }) => (
            <label className="flex items-center gap-2" key={key}>
              <input
                checked={context[key]}
                className="accent-graph-accent"
                onChange={(event) => {
                  setPresetId("");
                  setContext((current) => ({
                    ...current,
                    [key]: event.target.checked,
                  }));
                }}
                type="checkbox"
              />
              <span className="text-graph-muted">{label}</span>
            </label>
          ))}
        </div>

        <GraphRule />

        <div className="grid grid-cols-2 gap-6">
          <Verdict
            label="média ponderada de tudo"
            strong={result.naive === "inconsistente"}
            value={result.naive}
          />
          <Verdict
            label="cluster LPA2v"
            strong={result.cluster === "inconsistente"}
            value={result.cluster}
          />
        </div>

        <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 tabular-nums">
          <dt className="text-graph-muted">média: certeza (μ − λ)</dt>
          <dd>{fmt(certainty(mean))}</dd>
          <dt className="text-graph-muted">média: contradição (μ + λ − 1)</dt>
          <dd>{fmt(contradiction(mean))}</dd>
          <dt className="text-graph-muted">
            extremos: contradição (maior μ, maior λ)
          </dt>
          <dd className={differs ? "text-graph-accent" : undefined}>
            {fmt(contradiction(result.extremes))}
          </dd>
        </dl>

        <p className="text-graph-muted">
          {differs
            ? "A média esconde o conflito. O cluster olha os extremos entre os detectores e acusa o que a média apagou."
            : "Aqui a média e o cluster concordam. Mexa nos controles até um detector discordar do outro."}
        </p>
        <p className="text-xs text-graph-muted">
          Usa a mesma agregação, os mesmos pesos e os mesmos limiares do
          simulador, mas sem a janela de persistência de 3 scans e sem os
          detalhes de cada ativo. Os presets aproximam os cenários, não os
          reproduzem.
        </p>
      </GraphBody>
    </Graph>
  );
}
