// The storyline that connects the standalone videos of Evaluating AI Systems.
// The videos stay self-contained; this text shows learners how the pieces fit.

export type Stage = { id: string; name: string; question: string; modules: number[] };

import data from "@/content/ai-evals-storyline.json";

export const runningCase: string = data.runningCase;
export const stages: Stage[] = data.stages;

export type ModuleStory = {
  question: string; // the single question the module answers
  buildsOn: string; // how it connects to what came before
  example: string; // what it means for the benefits assistant
  leadsTo: string; // why the next module follows
  bridges: string[]; // one line before each video after the first
};

export const moduleStory = data.modules as unknown as Record<number, ModuleStory>;

export function stageOf(moduleNumber: number) {
  return stages.find((s) => s.modules.includes(moduleNumber))!;
}

export function stageNumber(id: string) {
  return stages.findIndex((s) => s.id === id) + 1;
}
