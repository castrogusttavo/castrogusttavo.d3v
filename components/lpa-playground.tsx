"use client";

import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";
import { useState } from "react";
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

function EvidenceSlider({
  name,
  symbol,
  value,
  onChange,
}: {
  name: string;
  symbol: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-4 text-muted-foreground">{symbol}</span>
      <Slider
        className="min-w-0 flex-1"
        max={1}
        min={0}
        onValueChange={(next) => onChange(next as number)}
        step={0.01}
        value={value}
      >
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label={`${name} ${symbol}`} />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <span className="w-10 text-right tabular-nums">{fmt(value)}</span>
    </div>
  );
}

function Verdict({
  label,
  value,
  note,
}: {
  label: string;
  value: ParaClass;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-xl font-medium">{CLASS_LABEL[value]}</span>
      {note ? <span className="text-xs">{note}</span> : null}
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
    <div className="flex min-w-0 flex-col gap-6 border border-(--ui-border) p-4 text-sm">
      <SegmentedControl
        aria-label="Cenário"
        className="max-w-full flex-wrap"
        onValueChange={(value) => pick(value as string)}
        value={presetId}
      >
        <SegmentedControlIndicator className="[&:not([data-visible])]:hidden" />
        {PRESETS.map((item) => (
          <SegmentedControlItem key={item.id} value={item.id}>
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <p className="min-h-10 text-muted-foreground">
        {preset?.description ?? "Ajuste manual: mexa nos controles abaixo."}
      </p>

      <div className="flex flex-col gap-5">
        {DETECTORS.map(({ key, label }) => (
          <fieldset className="flex flex-col gap-2" key={key}>
            <legend className="mb-1 font-medium">{label}</legend>
            <EvidenceSlider
              name={label}
              onChange={(value) => setEvidence(key, "mu", value)}
              symbol="μ"
              value={detectors[key].mu}
            />
            <EvidenceSlider
              name={label}
              onChange={(value) => setEvidence(key, "lambda", value)}
              symbol="λ"
              value={detectors[key].lambda}
            />
          </fieldset>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {CONTEXT.map(({ key, label }) => (
          // biome-ignore lint/a11y/noLabelWithoutControl: o Switch do ui-sdk é o controle
          <label className="flex items-center gap-2" key={key}>
            <Switch
              checked={context[key]}
              onCheckedChange={(checked) => {
                setPresetId("");
                setContext((current) => ({ ...current, [key]: checked }));
              }}
            >
              <SwitchThumb />
            </Switch>
            <span className="text-muted-foreground">{label}</span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 border-t border-(--ui-border) pt-6">
        <Verdict label="média ponderada de tudo" value={result.naive} />
        <Verdict
          label="cluster LPA2v"
          note={differs ? "a média não viu" : undefined}
          value={result.cluster}
        />
      </div>

      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 tabular-nums">
        <dt className="text-muted-foreground">média: certeza (μ − λ)</dt>
        <dd>{fmt(certainty(mean))}</dd>
        <dt className="text-muted-foreground">
          média: contradição (μ + λ − 1)
        </dt>
        <dd>{fmt(contradiction(mean))}</dd>
        <dt className="text-muted-foreground">
          extremos: contradição (maior μ, maior λ)
        </dt>
        <dd className={differs ? "font-medium" : undefined}>
          {fmt(contradiction(result.extremes))}
        </dd>
      </dl>

      <p className="text-xs text-muted-foreground">
        Sem a janela de persistência de 3 scans: os presets aproximam os
        cenários, não os reproduzem.
      </p>
    </div>
  );
}
