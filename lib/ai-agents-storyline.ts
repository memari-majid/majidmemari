// The storyline that connects the videos of Building AI Agents: stages, a running case, and per module links.
// The videos stay as they are; this text shows learners how the pieces fit.
import data from "@/content/ai-agents-storyline.json";

export type Stage = { id: string; name: string; question: string; modules: number[] };
export type ModuleStory = { question: string; buildsOn: string; example: string; leadsTo: string; bridges: string[] };

export const runningCase: string = data.runningCase;
export const stages: Stage[] = data.stages;
export const moduleStory = data.modules as unknown as Record<number, ModuleStory>;

export function stageOf(moduleNumber: number) {
  return stages.find((s) => s.modules.includes(moduleNumber))!;
}

export function stageNumber(id: string) {
  return stages.findIndex((s) => s.id === id) + 1;
}
