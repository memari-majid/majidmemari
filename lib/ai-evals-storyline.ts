// The storyline that connects the standalone videos of Evaluating AI Systems.
// The videos stay self-contained; this text shows learners how the pieces fit.

export type Stage = { id: string; name: string; question: string; modules: number[] };

export const runningCase =
  "Picture one system all the way through: a city benefits assistant that answers residents' questions about programs such as child care help, looks up the official rules, and hands hard cases to a caseworker. Each module asks a new question about that one system, and each answer adds a piece of evidence you need before you can trust it.";

export const stages: Stage[] = [
  { id: "define", name: "Define what to measure", question: "What does good mean for this system, and can we measure it soundly?", modules: [1, 2, 3] },
  { id: "evidence", name: "Gather the evidence", question: "Where do test cases and grades come from, and can we trust the graders?", modules: [4, 5, 6] },
  { id: "systems", name: "Evaluate the system you built", question: "How do these methods change for retrieval systems and agents?", modules: [7, 8] },
  { id: "risks", name: "Check the ways it can fail people", question: "Is it truthful, fair, robust, private and explainable?", modules: [9, 10, 11, 12] },
  { id: "operate", name: "Decide, report and keep watching", question: "What do governance and production require, and how does the loop close?", modules: [13, 14] },
];

export type ModuleStory = {
  question: string; // the single question the module answers
  buildsOn: string; // how it connects to what came before
  example: string; // what it means for the benefits assistant
  leadsTo: string; // why the next module follows
  bridges: string[]; // one line before each video after the first
};

export const moduleStory: Record<number, ModuleStory> = {
  1: {
    question: "Why does evaluation decide whether an AI system can be trusted, and what are we actually checking?",
    buildsOn: "This is the starting point. Everything later in the course refines the four ideas introduced here: a goal, a test, a score, and a decision.",
    example: "For the benefits assistant, a good demo is not enough. You need to say what correct means (the right eligibility answer), what else matters (safety, fairness, privacy), and which numbers will tell you.",
    leadsTo: "Once you have chosen metrics, the next question is whether those metrics really measure what you care about. That is measurement and validity.",
    bridges: [
      "Knowing why evaluation matters, the next step is to see the parts every evaluation shares.",
      "Those parts measure something. Here is the full list of qualities a trustworthy system needs.",
      "With the qualities named, you turn them into concrete metrics you can compute.",
    ],
  },
  2: {
    question: "Does a score measure what it claims to measure, and does it stay meaningful over time?",
    buildsOn: "Module 1 turned goals into metrics. This module asks whether those metrics are sound instruments before you trust any number they produce.",
    example: "An accuracy score on old benefits questions may reward memorized wording, miss the hard cases, or stop changing once every model passes it. Each is a validity problem, not a model problem.",
    leadsTo: "A valid metric can still be noisy. Next you learn how much a score can move by chance, and how to report that honestly.",
    bridges: [
      "If evaluation is measurement, the first question about any measure is validity.",
      "A valid test can still fail if it is unstable, leaked into training, or too easy.",
      "Those weaknesses show up most clearly on public leaderboards.",
    ],
  },
  3: {
    question: "How sure can we be of a score, and how big must a test set be?",
    buildsOn: "Module 2 made sure the metric means something. This module measures how much of a score is signal and how much is chance.",
    example: "If the assistant scores 82% on 200 questions and a new version scores 85%, is it better? This module gives you the error bars and the paired test to answer that.",
    leadsTo: "With sound, honest scores in hand, the next question is where the test cases come from: public benchmarks or your own.",
    bridges: [
      "One error bar is not enough when questions come in groups or two systems share the same questions.",
      "Language models are random, so a single run per question can mislead.",
      "Putting it together: how many cases you need, and how to report the result.",
    ],
  },
  4: {
    question: "What can public benchmarks tell us, and when do we need our own test set?",
    buildsOn: "Modules 2 and 3 gave you the tools to judge any test. Now you apply them to the benchmarks and rankings people quote most.",
    example: "General benchmarks say little about eligibility rules in one city. You will use them for context, then build a test set from the assistant's own questions.",
    leadsTo: "Your own test set needs to target real failures. The next module shows how to find them by reading traces, and how people grade outputs.",
    bridges: [
      "Holistic suites score many tasks at once. Arenas take a different route: people vote between two answers.",
      "Static scores and votes are snapshots. Here is how to track progress over time.",
      "Benchmarks rarely match your use case, so you build your own set.",
    ],
  },
  5: {
    question: "How do we find what actually goes wrong, and how do people grade it reliably?",
    buildsOn: "Module 4 ended with building your own test set. This module fills it with real failure modes and the human grades you will treat as ground truth.",
    example: "Reading 100 assistant conversations shows the real failures, like missing hand offs to a caseworker. Raters then label those cases with a clear rubric.",
    leadsTo: "Human grading is slow and costly. Next you learn to scale it with model judges, validated against these human labels.",
    bridges: [
      "Once you know the failure modes, you design how people will rate them.",
      "Ratings are only useful if raters agree, so you measure agreement.",
      "Even agreed criteria shift as raters see more outputs. That is criteria drift.",
    ],
  },
  6: {
    question: "Can a language model grade outputs well enough to replace most human grading?",
    buildsOn: "Module 5 produced human labels. This module builds judges that copy those labels at scale, and uses the human labels to check them.",
    example: "One judge per failure mode: did the assistant offer a caseworker when eligibility was unclear? You validate it against your human labels and correct its error rate.",
    leadsTo: "Judges are your main tool from here on. Next you apply them to the most common system design: retrieval augmented generation.",
    bridges: [
      "A well designed judge still has systematic biases you need to know.",
      "Reducing bias is not enough. You validate the judge against human labels.",
      "Agents produce long trajectories, so judging them needs its own approach.",
    ],
  },
  7: {
    question: "When a retrieval system gives a wrong answer, was it the search or the generation?",
    buildsOn: "You now have metrics, test sets and judges. This module applies them to a RAG system, where two parts can fail.",
    example: "The benefits assistant searches official policy pages before answering. You test the search and the answer separately, then trace each wrong answer to its cause.",
    leadsTo: "Retrieval is one tool call. Agents make many calls in a row, which is the next step up in difficulty.",
    bridges: [
      "Good retrieval is half the story. Next you check the answer against what was retrieved.",
      "Scores tell you something failed. Claim level diagnosis tells you where.",
      "Diagnosis needs good test questions, so you build a RAG test set.",
    ],
  },
  8: {
    question: "How do we evaluate a system that plans and acts over many steps?",
    buildsOn: "Module 7 handled a single retrieval step. Agents chain many steps and tools, so you evaluate both the outcome and the path.",
    example: "If the assistant can file an application for a resident, you check the final record and every tool call on the way.",
    leadsTo: "With the system types covered, the course turns to how a system can fail people, starting with truthfulness.",
    bridges: [
      "Beyond pass or fail, you can score the goal, the plan and each action.",
      "Public agent benchmarks show these ideas in practice, and their flaws.",
      "Accuracy alone hides cost and reliability, so leaderboards need more columns.",
      "Long tasks and teams of agents fail in new ways that need their own tests.",
    ],
  },
  9: {
    question: "Does the system say true things, and does it know when it is unsure?",
    buildsOn: "Modules 7 and 8 checked that answers follow their sources. This module asks the broader question: are the claims true, and is the confidence earned?",
    example: "The assistant must not invent an eligibility rule, should say when it is unsure, and every cited policy must really support the answer.",
    leadsTo: "A system can be truthful on average and still fail some groups of people. Next is fairness.",
    bridges: [
      "Knowing the kinds of hallucination, you can measure factuality directly.",
      "Being right is not enough. Confidence should match accuracy.",
      "Citations make answers checkable, but only if they are faithful.",
    ],
  },
  10: {
    question: "Does the system work equally well for everyone it serves?",
    buildsOn: "So far every score was an average. This module breaks averages down by group, using the statistics from Module 3.",
    example: "The assistant might be 95% accurate overall and 60% accurate for residents writing in a second language. Only a disaggregated test shows it.",
    leadsTo: "Fairness asks about normal users. Next you test what happens when inputs are unusual or hostile.",
    bridges: [
      "Definitions matter only if you measure them, group by group.",
      "Language models add bias in open ended text, which needs new measures.",
      "Every bias benchmark has limits you should know before trusting it.",
    ],
  },
  11: {
    question: "Does the system hold up under small changes and deliberate attacks?",
    buildsOn: "Earlier modules tested typical inputs. This module tests the edges: rephrased questions, jailbreaks and injected instructions.",
    example: "A policy page with hidden instructions could make the assistant leak data or skip a hand off. You test for that on purpose.",
    leadsTo: "Attacks often target private data. Next is privacy, and whether the system's explanations can be trusted.",
    bridges: [
      "Small changes are accidental. Jailbreaks are deliberate attempts to break the rules.",
      "When a model can act, injected instructions become harmful actions.",
      "These tests come together in a planned red team exercise.",
    ],
  },
  12: {
    question: "Does the system protect data, and can people see how and why it decides?",
    buildsOn: "Module 11 tested attacks. This module tests what can leak, and whether explanations and documentation tell the truth.",
    example: "The assistant handles income and family details. It must not repeat them in the wrong context, and its documentation must say what it was tested on.",
    leadsTo: "With every quality measured, the next step is to bring the evidence together for safety decisions and regulators.",
    bridges: [
      "Leaks also happen in context, when information flows to the wrong place.",
      "Transparency starts with explanations that are true to the model's reasoning.",
      "Documentation turns your evidence into something others can inspect.",
    ],
  },
  13: {
    question: "How does all this evidence support safety decisions, governance and a clear report?",
    buildsOn: "Modules 1 to 12 produced many separate results. This module combines them into a safety case, maps them to standards, and writes them up.",
    example: "Before launch, the city needs one report: what was tested, what failed, what limits remain, and how that maps to its AI policy.",
    leadsTo: "A report describes one moment. The last module keeps evaluation running after launch.",
    bridges: [
      "For the most capable models, safety evaluation also looks for dangerous capabilities.",
      "These results feed formal frameworks such as NIST and the EU AI Act.",
      "All of it comes together in an evaluation report.",
    ],
  },
  14: {
    question: "How do we keep evaluating after launch, and turn failures into improvements?",
    buildsOn: "Everything before this was evaluation before release. This module runs the same methods continuously, in CI and on live traffic.",
    example: "Every change to the assistant runs the regression suite, live conversations are sampled and judged, and each new failure becomes a test case, which takes you back to Module 5.",
    leadsTo: "This closes the loop: production failures feed error analysis, which feeds new tests, judges and metrics.",
    bridges: [
      "Before release you gate changes. After release you monitor live traffic.",
      "Many tools implement these ideas. Here is how they compare.",
      "Finally, the full loop: from a failure in production back to a better system.",
    ],
  },
};

export function stageOf(moduleNumber: number) {
  return stages.find((s) => s.modules.includes(moduleNumber))!;
}

export function stageNumber(id: string) {
  return stages.findIndex((s) => s.id === id) + 1;
}
