import { textbookPage } from "./textbook";
import type { HciLesson } from "./types";

export const researchDesign: HciLesson[] = [
  {
    slug: "06",
    title: "Research questions and recruitment",
    summary: "Identify a feasible problem, a relevant audience and an ethical way to investigate it.",
    explanation: [
      "Start with a question about a person's existing task, rather than a proposed feature. For example, how do evening students decide whether a study room meets an access need? That question names a person, decision, and setting. List what you currently assume and what an interview could change. Interviews can reveal remembered experiences and priorities; they cannot establish how often everyone behaves a certain way. Keep the project focused on one mobile workflow.",
      "Recruit four people who have attempted the task or face its relevant constraints. Explain the purpose, what participation involves, how notes will be used, and that a person may stop. Ask separately before recording, follow the offering's consent process, and store contact details apart from de-identified notes. Rehearse the guide with a simulated participant to catch leading prompts. A rehearsal improves the script but does not count as a participant interview.",
    ],
    example: {
      title: "Who uses the study rooms after class?",
      text: "A researcher wants to design an easier room search. Their research question asks how students currently check evening availability and step-free access. They recruit people who have recently tried to find such a room, rather than people who merely like the proposed app.",
    },
    question: "Which assumption in your research question could cause you to recruit the wrong four people?",
    readings: [
      {
        title: "Oxford textbook · Chapter 10, Introduction to user research",
        href: "https://academic.oup.com/book/60808/chapter/529000027",
        alternative: textbookPage(193),
        guide: "Read the goals of user research, who counts as a user, and the discussion of method choice and ethics. Identify one assumption your plan needs to test.",
      },
      {
        title: "W3C WAI · Involving users in web projects",
        href: "https://www.w3.org/WAI/planning/involving-users/",
        guide: "Read the sections on getting a range of users and working with users. Note how consent and relevant lived experience affect recruitment.",
      },
    ],
  },
  {
    slug: "07",
    title: "Interviews and observation",
    summary: "Use simulation to rehearse interviewing, then learn from four people who know the task firsthand.",
    explanation: [
      "An interview helps you understand a person's account of an experience. Begin with a recent event: 'Tell me about the last time you tried to find a room.' Then ask what happened next, what information they checked, and where they became uncertain. Listen for surprises and follow them without suggesting a preferred design. If you need to know what people actually do on a screen, observe a task as well; reported behavior and observed behavior answer different questions.",
      "Use the same short guide for four relevant people, while allowing follow-up questions to vary. Ask permission before taking notes or recording and keep names out of the shared research record. After each conversation, separate what the person said from your interpretation and note a detail that challenges your first idea. AI role-play can help you rehearse your questions, but its invented answers are practice material, never evidence about the four participants.",
    ],
    example: {
      title: "What happened just before you gave up?",
      text: "When a role-play participant says, 'I gave up,' the interviewer asks, 'What did you try immediately before that?' rather than 'Would a filter have helped?' In a real interview, the answer would be recorded as that participant's report, not as an observed action.",
    },
    question: "What follow-up would help you learn what happened without steering the person toward your design?",
    readings: [
      {
        title: "Oxford textbook · Chapter 11, Interviews",
        href: "https://academic.oup.com/book/60808/chapter/529000123",
        alternative: textbookPage(207),
        guide: "Read the open-ended interview section, especially themes, main questions, probes, and follow-ups. Notice how the interviewer avoids imposing an answer.",
      },
      {
        title: "Nielsen Norman Group · User Interviews 101",
        href: "https://www.nngroup.com/articles/user-interviews/",
        guide: "Read the interview-guide and conducting sections. Rewrite one broad question to elicit a specific recent episode.",
      },
      {
        title: "Nielsen Norman Group · Synthetic Users vs. Human Respondents",
        href: "https://www.nngroup.com/articles/synthetic-users-vs-human-respondents/",
        guide: "For a comparison with simulation, read how the researchers generated responses to one survey question and how the range of terms differed. What perspective might disappear if a designer rehearsed only with simulated respondents?",
      },
    ],
  },
  {
    slug: "08",
    title: "Qualitative analysis",
    summary: "Trace themes to interview evidence and compare human and AI-assisted interpretations of a prepared sample.",
    explanation: [
      "A code names what a short excerpt is about; a theme makes a larger claim across excerpts. Read all four de-identified interview records before grouping anything. Mark a few concrete moments, give each a descriptive code, and then ask whether a pattern links them. Keep a source trail from every theme back to the exact excerpt and participant code. A vivid comment from one person may be important, but four interviews cannot establish how common it is.",
      "Make your own coding pass before looking at an AI suggestion. Compare your codes with AI output on the instructor's fictional sample or material explicitly approved for that tool. An AI label is a proposal to inspect, not a fifth interview or a new observation. Check any useful claim against the original excerpt, retain contradictions, and write down where the model flattened context or invented a pattern. Keep identifiable participant material out of public AI services.",
    ],
    example: {
      title: "What do the two interview excerpts support?",
      text: "Two prepared notes mention checking a room's access information after choosing a time. A human codes both as 'access check comes late'; AI calls them 'students dislike filters.' The second claim is not supported by either excerpt, so the researcher rejects it.",
    },
    question: "What original excerpt would you need to verify before accepting a theme suggested by AI?",
    readings: [
      {
        title: "Oxford textbook · Chapter 15, Representations of user research",
        href: "https://academic.oup.com/book/60808/chapter/529000588",
        alternative: textbookPage(269),
        guide: "Read the opening and the section on whether representations can be valid and informative. Focus on traceability from a claim back to observations.",
      },
      {
        title: "Nielsen Norman Group · Thematic analysis",
        href: "https://www.nngroup.com/articles/thematic-analysis/",
        guide: "Read descriptive versus interpretive codes and the steps for coding, forming themes, and checking their fit against the data.",
      },
    ],
  },
  {
    slug: "09",
    title: "Requirements and competing concepts",
    summary: "Translate a finding into two design directions and define what successful task completion looks like.",
    explanation: [
      "Turn a research finding into a requirement about what the person needs to accomplish, then point to the interview excerpts that support it. A requirement such as 'check both availability and step-free access before choosing a room' leaves room for several interfaces. Sketch two genuinely different ways to support that need, perhaps a map-first flow and a filter-first flow. Diverging before polishing helps reveal tradeoffs that a single attractive sketch can hide.",
      "Write two task prompts in the participant's language and define observable success before anyone tests a design. A prompt should state the goal and context without naming a button, filter, or preferred path. Use the same prompts and success rules in both later testing rounds so a revision can be compared fairly. Record which interview evidence motivated each task; fictional examples can help you practice wording but cannot justify a project requirement.",
    ],
    example: {
      title: "Same need, two different workflows",
      text: "Prepared room-search notes suggest that access information is easy to miss. Two concepts place it in different points of the flow. A neutral task asks someone to find an available room after 6 p.m. with step-free access; success means they identify a room and verify both conditions without help.",
    },
    question: "Could a tester complete your task by following the prompt's clues rather than understanding the interface?",
    readings: [
      {
        title: "Oxford textbook · Chapter 31, Design cognition",
        href: "https://academic.oup.com/book/60808/chapter/529002675",
        alternative: textbookPage(553),
        guide: "Read the section on divergent and convergent thinking and problem reframing. Look for a reason to explore two different flows before selecting one.",
      },
      {
        title: "Nielsen Norman Group · Task scenarios for usability testing",
        href: "https://www.nngroup.com/articles/task-scenarios-usability-testing/",
        guide: "Read the three task-writing tips. Draft a realistic goal that encourages action without revealing the controls to use.",
      },
    ],
  },
  {
    slug: "10",
    title: "Prototyping and AI-assisted critique",
    summary: "Compare independent and AI-assisted sketches under the same constraints. Pilot a paper flow before building.",
    explanation: [
      "A paper prototype makes the path through a task visible before much code exists. Draw the key screens, including what happens when an option is unavailable or a requirement is unmet. First sketch a flow from your research, then create a genuinely different alternative. Have a peer act through one flow while you move the paper screens. Record pauses, mistaken turns, and requests for help; their behavior tells you what to change before making an interactive version.",
      "Use AI or a prepared response to explore an alternative under the same brief and time limit as your independent sketch. Critique your sketch first. Compare both ideas against the need you heard in interviews and the difficulty you saw in the paper pilot. Once you choose a direction, you can use AI to implement the prototype. Walk through the entire task with a keyboard, including a way back from an error. Record which design choice you made and what you want to learn by testing it.",
    ],
    example: {
      title: "When a person opens the wrong room",
      text: "A room-search sketch shows a green 'Available' badge but hides step-free access one screen later. The peer selects the room too early. An AI alternative puts both facts on the first card, so the designer tests that placement while retaining a clear unavailable state.",
    },
    question: "Which observed pause or wrong turn would change your first interactive version, and why?",
    readings: [
      {
        title: "Oxford textbook · Chapter 32, Design practice",
        href: "https://academic.oup.com/book/60808/chapter/529002828",
        alternative: textbookPage(575),
        guide: "Read the prototyping and design-critique sections. Focus on what a low-fidelity flow can reveal before implementation.",
      },
      {
        title: "Nielsen Norman Group · AI Prototyping in Real Design Contexts",
        href: "https://www.nngroup.com/articles/ai-prototyping/",
        guide: "Read the evaluation setup and the examples of missed context, grouping, and hierarchy. Use the case to critique an AI output against your task.",
      },
    ],
  },
];
