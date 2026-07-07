import { helloWorld } from "./rust/chapter1/hello-world";
import { variables } from "./rust/chapter1/variables";
import { functions } from "./rust/chapter1/functions";
import { helloWorld as goHello } from "./go/chapter1/hello-world";
import { structs as goStructs } from "./go/chapter1/structs";
import { helloWorld as pyHello } from "./python/chapter1/hello-world";
import { collections as pyCollections } from "./python/chapter1/collections";
import { helloWorld as cppHello } from "./cpp/chapter1/hello-world";
import { helloWorld as jsHello } from "./js/chapter1/hello-world";
import { helloWorld as tsHello } from "./ts/chapter1/hello-world";
import { ExerciseData } from "@/types/exercise";

// Default meta for exercises (can be overridden)
const defaultMeta = {
  journeyLabel: "Rust Journey",
  backHref: "/dashboard",
  backLabel: "Back to Syllabus",
  problemTag: "Chapter 1: Basics",
  progressLabel: "CHAPTER PROGRESS",
  progressText: "0%",
  progressValue: 0,
  currentProblemLabel: "Problem",
};

function wrap(exercise: any): ExerciseData {
  return {
    ...exercise,
    meta: {
      ...defaultMeta,
      currentProblemName: exercise.title,
      progressText: "15%", // Dummy progress
      progressValue: 15,
      ...exercise.meta,
    },
    // Add dummy AI data if missing
    aiSeedMessages: exercise.aiSeedMessages || [
      { role: "assistant", text: `Hi! I'm your Rust mentor. Need help with ${exercise.title}?` }
    ],
    aiResponses: exercise.aiResponses || [
      "That's a good approach!",
      "Check your syntax on line 2.",
      "Rust is memory safe because of ownership."
    ],
    solvedCode: exercise.solution || exercise.solvedCode || [],
    tests: exercise.tests.map((t: any) => ({
      ...t,
      label: t.label || t.id,
    }))
  };
}

export const exercises: Record<string, ExerciseData> = {
  "rust-1-1": wrap(helloWorld),
  "rust-1-2": wrap(variables),
  "rust-1-3": wrap(functions),
  "go-1-1": wrap(goHello),
  "go-1-2": wrap(goStructs),
  "py-1-1": wrap(pyHello),
  "py-1-2": wrap(pyCollections),
  "cpp-1-1": wrap(cppHello),
  "js-1-1": wrap(jsHello),
  "ts-1-1": wrap(tsHello),
};

export function getExercise(id: string): ExerciseData | undefined {
  return exercises[id];
}
