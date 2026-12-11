// Import the single Cedar Desk rehearsal used by the demo and gated study.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const source = process.argv[2];
if (!source) throw new Error("Provide the private course build directory.");
const activities = JSON.parse(await readFile(resolve(source, "assets/ta-activities.json"), "utf8"));
const matches = activities.filter(activity => activity.unit === 4 && activity.page === "unit-04.html" && activity.mode === "shift-run");
if (matches.length !== 1) throw new Error("Expected one Cedar Desk rehearsal in the source.");
const [activity] = matches;
if (!activity.fixtures?.v1 || !activity.fixtures?.v2 || !activity.fixtures?.safe) {
  throw new Error("The rehearsal is missing a demonstration workflow.");
}
await writeFile(new URL("../content/cedar-desk-demo.json", import.meta.url), JSON.stringify([activity], null, 2) + "\n");
console.log("Updated the Cedar Desk demo.");
