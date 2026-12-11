import { textbookPage } from "./textbook";
import type { HciLesson } from "./types";

export const foundations: HciLesson[] = [
  {
    slug: "01",
    title: "Human-centered design",
    summary: "Trace one everyday task from what a person hopes to accomplish to what the interface lets them see, do and verify.",
    explanation: [
      "Start with the person, the situation and the goal. Finding the last ride home is a goal. Opening the departures tab is one possible action. A signifier gives someone a clue about what action is available. Mapping describes how that action relates to the result. Feedback makes a change perceptible, such as displaying the chosen destination beside a departure time. These ideas help pinpoint where an otherwise working interface becomes difficult to use.",
      "A diagnosis starts with a concrete observation. If someone taps both route arrows before finding the correct direction, you can check whether the controls distinguish their destinations. A wrong turn could also reflect unfamiliarity with the stop or uncertainty about when service ends. A small redesign makes the intended option easier to recognize. Watch someone try the same task to see whether the change addresses the difficulty you observed.",
    ],
    example: {
      title: "Which way does the shuttle go?",
      text: "A student wants the last campus shuttle toward the library. The stop finder shows two arrows and two arrival times, but labels both arrows with the same stop name. Label the options with the destinations they serve and repeat the selected direction next to the time. In a walkthrough, see whether someone can identify the last library-bound shuttle without trying both options.",
    },
    question: "Where does the interface first give someone enough information to choose the correct direction?",
    readings: [
      {
        title: "Oxford Chapter 1 · Introduction to human–computer interaction",
        href: "https://academic.oup.com/book/60808/chapter/528998676",
        alternative: textbookPage(21),
        guide: "Read §1.3.1, Human-centered approach, and §1.3.2, Interaction. Note what you would learn from users before deciding how the design should work.",
      },
      {
        title: "Don Norman · Signifiers, not affordances",
        href: "https://jnd.org/signifiers-not-affordances/",
        guide: "Use Norman’s railway example to identify a cue and the possible interpretations of that cue.",
      },
    ],
  },
  {
    slug: "02",
    title: "Perception, attention and memory",
    summary: "See how layout choices and visible information change what a person must notice or remember to finish a task.",
    explanation: [
      "People look for information with a task in mind. On a pickup screen they may focus first on the desk location, then look for a code. Position, spacing and labels help them find the right information. A visually loud banner can pull attention away from a quiet control even when both are on screen. Put related details together and let position and words carry meaning alongside visual emphasis.",
      "Working memory keeps information available while we use it. An interface makes demands on it when people have to carry a value or an unfinished step from one screen to the next. Interruptions make that burden easier to see. Preserving a partial entry and repeating a useful reference can help someone resume. To compare two layouts, hold the task and interruption constant and record whether people resume, backtrack or enter the wrong value.",
    ],
    example: {
      title: "Resume an interrupted pickup",
      text: "A library loan app displays a desk code, then asks students to enter it on a separate screen. One design clears the entry after a notification interrupts the task. A second keeps the partial entry and repeats the code beside the field with a clear label. Ask someone to resume after the same interruption in each version. Watch for a return to the previous screen rather than assuming a faster finish proves a memory effect.",
    },
    question: "Which part of the second design makes the next action easy to find, and which part reduces how much the user must remember?",
    readings: [
      {
        title: "Oxford Chapter 3 · Perception",
        href: "https://academic.oup.com/book/60808/chapter/528998904",
        alternative: textbookPage(66),
        guide: "Read §3.3.4, Visual attention, and §3.3.5, Visual search. Notice how a person’s goal shapes what they look for.",
      },
      {
        title: "Oxford Chapter 5 · Cognition",
        href: "https://academic.oup.com/book/60808/chapter/528999264",
        alternative: textbookPage(101),
        guide: "Read §5.3.1, Working memory. Connect the discussion of interruptions to a detail an interface can keep visible.",
      },
    ],
  },
  {
    slug: "03",
    title: "Mental models, emotion and social context",
    summary: "Compare the same interaction in different settings and design a private way to review, correct and confirm it.",
    explanation: [
      "People build a mental model from the clues a system gives them and the way similar systems have worked before. If a screen resembles a form, a person might expect to review the entry before submitting it. A voice interaction can make that boundary harder to see. Make listening, interpretation and submission distinct so users can tell when they are still editing and when the system will act.",
      "The setting changes the experience of the same feature. A spoken confirmation can be helpful when someone is alone, yet embarrassing in a line of strangers. An equivalent text route gives people control over how they share information and which feedback they receive. Evaluate both routes against the same task. Observe whether someone can switch modes, find what the system understood and correct it without exposing more than they intended.",
    ],
    example: {
      title: "Check in at a shared kiosk",
      text: "At a campus event, the kiosk reads back a participant’s name through a speaker. “Type name” and “Say name” appear together in a revised design. Either route leads to a private review screen with the interpreted name and an Edit control. The final screen confirms check-in without announcing the name aloud.",
    },
    question: "What should the kiosk show or do at the moment it stops listening, and what might a person assume if that signal is missing?",
    readings: [
      {
        title: "Oxford Chapter 7 · Experience",
        href: "https://academic.oup.com/book/60808/chapter/528999600",
        alternative: textbookPage(135),
        guide: "Read §7.1.1, Experiencing and experiences, and Table 7.1 in §7.1.3, Processes in experience. Compare what someone feels at the kiosk with how they describe the visit later.",
      },
      {
        title: "Microsoft HAX Toolkit · Match relevant social norms",
        href: "https://www.microsoft.com/en-us/haxtoolkit/guideline/match-relevant-social-norms/",
        guide: "Read Guideline 5 and consider how the same cue could feel appropriate in one setting and intrusive in another.",
      },
    ],
  },
  {
    slug: "04",
    title: "Accessible feedback and recovery",
    summary: "Distinguish an unintended action from a mistaken assumption and make a failure understandable and recoverable.",
    explanation: [
      "The same outcome can follow from different causes. Someone intending to edit a print job may accidentally press Send, a slip. Someone deliberately choosing the wrong printer may believe that two similar building names describe the same location, a mistake in their understanding. Separating Edit and Send may reduce the slip. Giving the full building and room name before confirmation helps resolve the mistaken assumption.",
      "A useful error state explains which part of the task failed, what is still saved and where to go next. Put the message near the relevant control, make the state and next action available in text, and check that keyboard users can reach the correction. If a recommendation relies on a default rather than a verified location, distinguish those states before the person acts. Part of recovery is letting them return without redoing work.",
    ],
    example: {
      title: "Recover from an unavailable printer",
      text: "A campus assistant suggests Engineering Hall because it is the saved printer, but the student needs Engineering Lab. The review screen identifies each printer by building and room and marks the recommendation as a saved default. When the selected queue is unavailable, the message names that printer and offers “Choose another printer.” The page retains the selected file and print settings.",
    },
    question: "What would a keyboard user need to know and be able to do after discovering that the printer is unavailable?",
    readings: [
      {
        title: "Oxford Chapter 17 · Information and control",
        href: "https://academic.oup.com/book/60808/chapter/529000833",
        alternative: textbookPage(311),
        guide: "Read the opening of §17.2, Control, and examine Figure 17.3. Track what the user does, what changes and how the system communicates the new state.",
      },
      {
        title: "W3C · Understanding WCAG 2.2 Error Identification",
        href: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification",
        guide: "Read Success Criterion 3.3.1 and the examples. Check what a form must identify and describe in text when it detects an input error.",
      },
    ],
  },
  {
    slug: "05",
    title: "Human factors in practice",
    summary: "Prepare for the individual midterm by using the first four weeks’ concepts to diagnose an unfamiliar interface and decide how to verify a change.",
    explanation: [
      "Describe the person’s task and what happened before naming a design principle. In an equipment loan form, two nearby buttons may contribute to an accidental close, while a wrong pickup location may reflect the person’s expectation about a familiar desk name. Give each diagnosis its own evidence. If you can explain why a different cause is plausible, you can also identify what to observe before committing to a fix.",
      "Turn your diagnosis into a small change and a test you can reproduce. Ask the person to resume their loan request and find the pickup desk they need without naming the controls. Record whether they recover their dates, choose the correct desk and ask for help. A design can make one part of the task clearer while creating another problem. Check the intended revision and the rest of the task path.",
    ],
    example: {
      title: "Confirm a library equipment loan",
      text: "A student chooses a loan period, accidentally closes the review screen and loses the dates. After entering them again, they confirm the wrong pickup desk. One revision preserves dates on return and gives each pickup desk its building name and address before confirmation. The first action tests the recovery path. The second tests whether users can distinguish the locations.",
    },
    question: "What would you observe to tell whether one remaining wrong-desk choice comes from unclear labels or from an expectation about where equipment loans are collected?",
    readings: [
      {
        title: "Oxford Chapter 27 · Commands and navigation",
        href: "https://academic.oup.com/book/60808/chapter/529002145",
        alternative: textbookPage(480),
        guide: "Read the opening of §27.1, Naming objects and actions, and §27.1.1, Techniques for finding names. Compare the naming problems to the controls and desk labels in the example.",
      },
      {
        title: "Nielsen Norman Group · User Control and Freedom",
        href: "https://www.nngroup.com/articles/user-control-and-freedom/",
        guide: "Review the examples of going back or undoing an action. Identify where the loan form should restore the student’s work.",
      },
    ],
  },
];
