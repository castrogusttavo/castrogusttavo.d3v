export type Evidence = { mu: number; lambda: number };

export type ParaClass =
  | "normal"
  | "atencao"
  | "degradacao"
  | "critico"
  | "inconsistente";

export const THRESHOLDS = {
  contradiction: 0.5,
  attention: 0.15,
  degradation: 0.35,
  critical: 0.6,
};

export const WEIGHTS = {
  sast: 1.2,
  sca: 1.3,
  dast: 1.3,
  codeContext: 1.3,
  opContext: 1.3,
};

export type Detectors = { sast: Evidence; sca: Evidence; dast: Evidence };
export type Context = {
  testCode: boolean;
  maintenanceWindow: boolean;
  publicNoAuth: boolean;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export const certainty = (e: Evidence) => e.mu - e.lambda;
export const contradiction = (e: Evidence) => e.mu + e.lambda - 1;

function rank(gc: number): ParaClass {
  if (gc >= THRESHOLDS.critical) return "critico";
  if (gc >= THRESHOLDS.degradation) return "degradacao";
  if (gc >= THRESHOLDS.attention) return "atencao";
  return "normal";
}

function classify(e: Evidence): ParaClass {
  if (contradiction(e) >= THRESHOLDS.contradiction) return "inconsistente";
  return rank(certainty(e));
}

function classifyCluster(aggregated: Evidence, extremes: Evidence): ParaClass {
  if (contradiction(extremes) >= THRESHOLDS.contradiction) {
    return "inconsistente";
  }
  return rank(certainty(aggregated));
}

export function evaluate(detectors: Detectors, context: Context) {
  const codeContext: Evidence = {
    mu: 0.1,
    lambda: clamp01(0.1 + (context.testCode ? 0.75 : 0)),
  };
  const opContext: Evidence = {
    mu: clamp01(0.1 + (context.publicNoAuth ? 0.35 : 0)),
    lambda: clamp01(0.1 + (context.maintenanceWindow ? 0.5 : 0)),
  };
  const inputs = [
    { evidence: detectors.sast, weight: WEIGHTS.sast },
    { evidence: detectors.sca, weight: WEIGHTS.sca },
    { evidence: detectors.dast, weight: WEIGHTS.dast },
    { evidence: codeContext, weight: WEIGHTS.codeContext },
    { evidence: opContext, weight: WEIGHTS.opContext },
  ];
  const total = inputs.reduce((sum, i) => sum + i.weight, 0);
  const aggregated: Evidence = {
    mu: clamp01(
      inputs.reduce((s, i) => s + i.evidence.mu * i.weight, 0) / total,
    ),
    lambda: clamp01(
      inputs.reduce((s, i) => s + i.evidence.lambda * i.weight, 0) / total,
    ),
  };
  const primary = [detectors.sast, detectors.sca, detectors.dast];
  const extremes: Evidence = {
    mu: Math.max(...primary.map((e) => e.mu)),
    lambda: Math.max(...primary.map((e) => e.lambda)),
  };

  return {
    aggregated,
    extremes,
    naive: classify(aggregated),
    cluster: classifyCluster(aggregated, extremes),
  };
}

export type Preset = {
  id: string;
  label: string;
  description: string;
  detectors: Detectors;
  context: Context;
};

const none: Context = {
  testCode: false,
  maintenanceWindow: false,
  publicNoAuth: false,
};

export const PRESETS: Preset[] = [
  {
    id: "waf-shield",
    label: "waf-shield",
    description:
      "O SAST aponta falta de autenticação. O DAST tenta explorar e um WAF barra.",
    detectors: {
      sast: { mu: 0.82, lambda: 0.05 },
      sca: { mu: 0.03, lambda: 0.2 },
      dast: { mu: 0.15, lambda: 0.7 },
    },
    context: none,
  },
  {
    id: "confirmed-rce",
    label: "confirmed-rce",
    description:
      "SAST, SCA e DAST concordam: uma execução remota de código real.",
    detectors: {
      sast: { mu: 0.98, lambda: 0.05 },
      sca: { mu: 1, lambda: 0.1 },
      dast: { mu: 0.9, lambda: 0.05 },
    },
    context: { ...none, publicNoAuth: true },
  },
  {
    id: "test-fixture",
    label: "test-fixture",
    description:
      "O SAST acha uma credencial, mas ela só existe num arquivo de teste.",
    detectors: {
      sast: { mu: 0.43, lambda: 0.05 },
      sca: { mu: 0.03, lambda: 0.2 },
      dast: { mu: 0.05, lambda: 0.15 },
    },
    context: { ...none, testCode: true },
  },
  {
    id: "silent-supply-chain",
    label: "silent-supply-chain",
    description:
      "Só o SCA vê: uma dependência com exploit ativo, invisível pro resto.",
    detectors: {
      sast: { mu: 0.03, lambda: 0.15 },
      sca: { mu: 1, lambda: 0.1 },
      dast: { mu: 0.05, lambda: 0.15 },
    },
    context: none,
  },
];
