import { textbookPage } from "./textbook";
import type { HciLesson } from "./types";

export const evaluation: HciLesson[] = [
  {
    slug: "11",
    title: "Usability testing and peer critique",
    summary: "Use a heuristic review and the first user-test round to decide what to revise.",
    explanation: [
      "A heuristic review uses design principles to find likely problems. As you work through a realistic task on a peer’s interface, record the screen, the action, the principle at stake, and the consequence for the person using it. A missing way back from an error deserves more attention than an inconsistent icon if the missing control prevents someone from finishing a common task. Prioritize findings by their effect on the task.",
      "In a think-aloud test, a person familiar with the task works through a goal in their own way. Give everyone the same task wording and avoid naming the controls. A neutral prompt can invite them to keep talking. Record what they did, whether they met the criterion, and any help you gave. Treat a peer’s critique as a prediction and participant behavior as a separate source of evidence. The two can guide the same revision.",
    ],
    example: {
      title: "A return path that needs a hint",
      text: "In a simulated room-finder test, a reviewer flags an unlabeled arrow on Juniper’s details. A hypothetical participant can identify the booking conflict but returns to the results only after a hint. The observer logs completion with help and proposes labeling the control “Back to results.” The next test can check whether people return independently and whether their search is restored.",
    },
    question: "If a peer flags a potential problem that nobody encounters in a short test, how would you decide whether to fix it first or investigate it further?",
    readings: [
      {
        title: "Oxford Chapter 41 · Analytical evaluation methods",
        href: "https://academic.oup.com/book/60808/chapter/529003942",
        alternative: textbookPage(732),
        guide: "Read section 41.1 on heuristic evaluation. Focus on choosing a representative task and judging the severity of a problem.",
      },
      {
        title: "Oxford Chapter 42 · Think-aloud studies",
        href: "https://academic.oup.com/book/60808/chapter/529004105",
        alternative: textbookPage(754),
        guide: "Read section 42.2 on instructions and tasks. Rewrite one task prompt so it describes the goal without revealing the path.",
      },
    ],
  },
  {
    slug: "12",
    title: "Human–AI interaction",
    summary: "Explore uncertainty, verification, user control and recovery when a simulated assistant recommends or acts.",
    explanation: [
      "A chat interface gives people a way to express a request. A recommendation asks them to consider an option. An agent can carry out an action on their behalf. An interface can combine these roles, such as a chat that suggests a study room and asks for permission to reserve it. At each step, make the scope clear and give people the information they need to verify the suggestion or inspect a proposed action before it happens.",
      "Imagine evaluating the same feature with a correct, uncertain, and incorrect response. Prepared outputs give each participant the same situation so you can observe the interface decisions consistently. Watch whether people spot missing evidence, correct a mistake, or finish through a manual path. Explain that the responses are simulated. Real participants can still provide evidence about the interaction. The exercise leaves the accuracy of a live model and the quality of its data open for future testing.",
    ],
    example: {
      title: "The assistant cannot verify the entrance",
      text: "In the fictional room finder, Pine’s availability and access are verified. Cedar is available but the entrance is unverified. A stale result might suggest Juniper for a time that overlaps an existing booking. Give users a way to inspect those facts, return to the original results, or change the selection. For a simulated reservation, show the room and time for approval before changing the state.",
    },
    question: "Which step in the room search could an assistant handle on its own, and which step should require an explicit decision from the user?",
    readings: [
      {
        title: "Oxford Chapter 20 · Automation",
        href: "https://academic.oup.com/book/60808/chapter/529001205",
        alternative: textbookPage(351),
        guide: "Start at section 20.1 on human–automation interaction. Use Table 20.1 to distinguish advice from an action the system takes only after approval.",
      },
      {
        title: "Microsoft HAX · Guidelines for Human–AI Interaction",
        href: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/",
        guide: "Use the linked design library to compare how an interface can set expectations, support correction, and let the person dismiss assistance.",
      },
      {
        title: "Clark and Kindred · Sentient Design, Chapter 1",
        href: "https://rosenfeldmedia.com/sample-chapter-sentient-design/",
        alternative: {
          title: "Related reading · the authors’ talk transcript on awareness and agency",
          href: "https://bigmedium.com/speaking/sentient-design-at-design-ai.html",
        },
        guide: "Read the free chapter’s Awareness and Agency section. In the dashboard example, identify what the interface adapts and where a person still needs to make the decision.",
      },
      {
        title: "Peng and colleagues · Morae: Proactively Pausing UI Agents for User Choices",
        href: "https://arxiv.org/html/2508.21456v1",
        guide: "For a research example, read the introduction and the discussion of when to pause in section 7.2. Consider what the study with blind and low-vision participants can show about this prototype’s decision points.",
      },
    ],
  },
  {
    slug: "13",
    title: "Inclusive interaction and retesting",
    summary: "Return to the same core tasks with the revised prototype and examine accessibility across both rounds.",
    explanation: [
      "Retesting asks whether a specific revision helps people complete the original task. Keep the goal, success criterion, and basic test setup comparable. Save the earlier version so you can demonstrate what changed. Record differences in participants, devices, prompts, or test setting. Someone who already knows the flow may move faster the second time. Log help and errors alongside completion so you can tell whether the experience improved in the way you expected.",
      "Accessibility checks give you another kind of evidence. Walk the route without a pointer, confirm that focus moves in a sensible order and stays visible, and check that status is readable without color. When possible, inspect how the interface announces changed results with a screen reader. Document which checks your prototype supported. Those checks can reveal specific barriers early, and testing with people who use assistive technology can reveal how the flow works in practice.",
    ],
    example: {
      title: "A visible fix with a keyboard regression",
      text: "Imagine the revised room finder replaces a color dot with the words “Booked until 6:35 p.m.” A person can now identify the conflict. During a separate keyboard check, the Return control sends focus to the top of the page and drops the previously selected filters. Record the label improvement and the navigation failure separately. Both matter for completing the same recovery task.",
    },
    question: "Which part of your earlier task would you hold fixed to retest a change, and how would you report a difference in the way you ran the second round?",
    readings: [
      {
        title: "Oxford Chapter 27 · Commands and navigation",
        href: "https://academic.oup.com/book/60808/chapter/529002145",
        alternative: textbookPage(484),
        guide: "Read sections 27.3.2 and 27.6. Look at how meaningful labels and visible options can reduce the memory load of finding a way back.",
      },
      {
        title: "W3C · WCAG 2.2 Quick Reference",
        href: "https://www.w3.org/WAI/WCAG22/quickref/",
        guide: "Start with Use of Color (1.4.1), Keyboard (2.1.1), Focus Order (2.4.3), Focus Visible (2.4.7), and Status Messages (4.1.3). Pick the criteria relevant to the states you actually built.",
      },
    ],
  },
  {
    slug: "14",
    title: "Eye tracking and visual attention",
    summary: "Interpret gaze together with observed task behavior. Consider what a small sample and missing data can support.",
    explanation: [
      "Eye tracking estimates where someone looks over time. You can use it to ask a narrow question, such as whether a time warning attracts a first look before someone chooses a room. Define the region of interest before inspecting the recording, then align gaze with screen changes and task actions. Looking at a label can be consistent with reading it, checking it again, or pausing nearby. Task behavior helps you decide which interpretation deserves a closer look.",
      "Check recording quality before interpreting a pattern. A tracker can lose samples when someone blinks, moves, or goes out of range. Calibration error can also place recorded gaze just outside a small region the person actually looked at. A missing segment leaves the corresponding question unanswered. Report how many recordings contribute to each observation, where data are missing, and what you did with them. In a small class exercise, use a pattern to motivate a next test.",
    ],
    example: {
      title: "Gaze near the warning, followed by a wrong choice",
      text: "Imagine a recording from the fictional room-finder exercise. A gaze point falls near Juniper’s time warning just before the participant selects it. They later say they thought the room was free until 6:35 p.m. The action and explanation suggest a possible wording issue. A second recording loses tracking as the warning appears, so it gives no usable gaze evidence about that moment.",
    },
    question: "If a heat map shows frequent looks near a warning, what movement, task outcome, or participant comment would you look at to decide what that pattern might mean?",
    readings: [
      {
        title: "Oxford Chapter 3 · Perception",
        href: "https://academic.oup.com/book/60808/chapter/528998904",
        alternative: textbookPage(66),
        guide: "Read section 3.3.4 on visual attention. Compare the distinction between looking toward something and attending without moving your eyes.",
      },
      {
        title: "Niehorster and colleagues · The fundamentals of eye tracking, Part 7",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13230380/",
        guide: "Read the sections on data loss and what data quality to report. Notice how invalid samples differ from positions you can compare with a region of interest.",
      },
    ],
  },
  {
    slug: "15",
    title: "Iteration and the portfolio",
    summary: "Connect the final revision to observed behavior and prepare to explain the tradeoffs.",
    explanation: [
      "A useful case study follows one design decision through its evidence. Start with the audience and the task. Show where the first version caused trouble, explain the choice you made, and compare the changed interaction against the original criterion. Put the observation next to the screen it concerns. If a change created a new difficulty or a question remains open, explain it where it affects the conclusion so the reader can judge the tradeoff.",
      "Use a measure that answers your design question. If success means finding and explaining a verified match, reporting how fast someone opened the results tells only part of the story. Show how many people met the criterion, how many needed help, and what happened at the point of failure. If the sample or test conditions changed, report the two rounds as formative observations and use them to guide the next version.",
    ],
    example: {
      title: "Making the time conflict easier to explain",
      text: "In an illustrative three-person round, one participant identifies the time conflict and returns unassisted. In a second illustrative round with different people, all three manage it after the warning and return control receive clearer labels. Show the counts and both versions. The example supports investigating the changes further, with a larger or more comparable follow-up if the decision requires it.",
    },
    question: "Which screen pair and observation would allow a reader to check your most important claim about the revision?",
    readings: [
      {
        title: "Oxford Chapter 40 · Introduction to evaluation",
        href: "https://academic.oup.com/book/60808/chapter/529003859",
        alternative: textbookPage(719),
        guide: "Read section 40.1 on the goals of evaluation. Decide which claim your formative study supports and what additional evidence a comparison would require.",
      },
      {
        title: "Nielsen Norman Group · 5 Steps to Creating a UX-Design Portfolio",
        href: "https://www.nngroup.com/articles/ux-design-portfolios/",
        guide: "Look for advice on organizing selected artifacts as a case study. Focus on which evidence makes a design decision understandable to a reader seeing the project for the first time.",
      },
    ],
  },
  {
    slug: "finals",
    title: "Individual design defense",
    summary: "Present the mobile workflow, defend the decision to include or omit AI, and identify what still needs testing.",
    explanation: [
      "A design defense makes the reasoning behind an interface easy to inspect. Introduce the user and the task, then demonstrate the steps that matter. Show the earlier version beside the change and point to the observation that motivated it. Explain one alternative you considered and why the evidence favored your choice. A clear defense gives the audience enough detail to question the decision, including who participated and which conditions the test covered.",
      "Defend your decision about AI with the same task evidence you use for the rest of the design. A manual workflow can be an informed choice if it makes a necessary check easier. If you keep an AI feature, demonstrate what happens when its suggestion is uncertain or wrong and how someone can take over. State what parts were simulated and name a concrete next test. Keep participant identities and raw records out of the presentation.",
    ],
    example: {
      title: "Keeping the room search manual",
      text: "In a fictional defense, a designer keeps manual search because the prototype can show the exact time, route, and entrance together and gives users a way to correct the selection. They show the alternative recommendation and explain how its uncertain entrance claim could be mistaken for verification. For a follow-up, they would compare both flows with intended users on a busier list of rooms.",
    },
    question: "What result from a follow-up test would make you reconsider your decision to include or omit AI?",
    readings: [
      {
        title: "Revisit Oxford Chapter 40 · Introduction to evaluation",
        href: "https://academic.oup.com/book/60808/chapter/529003859",
        alternative: textbookPage(719),
        guide: "Use section 40.1 to separate what changed during formative testing from what still needs evaluation.",
      },
      {
        title: "Revisit Microsoft HAX · Guidelines for Human–AI Interaction",
        href: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/",
        guide: "Choose a guideline about setting expectations, correcting a result, or dismissing an AI feature. Explain how it informs your product decision even if you choose a manual interface.",
      },
    ],
  },
];
