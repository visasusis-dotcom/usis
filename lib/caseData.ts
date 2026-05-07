export type CaseRecord = {
  photo: string;
  name: string;
  id: string;
  country: string;
  caseName: string;
  active: boolean;
  progress: number;
  currentStage: number;
};

export const caseData: CaseRecord = {
  photo:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
  name: "Juan Carlos Pérez Martínez",
  id: "MSC2402348761",
  country: "México",
  caseName: "Petición I-130 — Familiar inmediato",
  active: true,
  progress: 62,
  currentStage: 2,
};
