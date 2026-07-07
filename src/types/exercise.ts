export interface ExerciseLesson {
  heading: string;
  description: string;
  example: string[];
  instructions: string[];
}

export interface TestCase {
  id: string;
  label: string;
  title: string;
  expected: string;
}

export interface ExerciseData {
  id: string;
  title: string;
  meta: {
    journeyLabel: string;
    backHref: string;
    backLabel: string;
    problemTag: string;
    progressLabel: string;
    progressText: string;
    progressValue: number;
    currentProblemLabel: string;
    currentProblemName: string;
  };
  lesson: ExerciseLesson;
  starterCode: string[];
  solvedCode: string[];
  aiSeedMessages: { role: "assistant" | "user"; text: string }[];
  aiResponses: string[];
  tests: TestCase[];
}
