export const exerciseMeta = {
  journeyLabel: "Journey 1",
  backHref: "/journey",
  backLabel: "Back to Problems",
  problemTag: "Problem 3 of 15 · Rust Basics",
  title: "Increment Function",
  progressLabel: "Journey Progress",
  progressText: "3/15 (20%)",
  progressValue: 20,
  currentProblemLabel: "Problem 3 of 15",
  currentProblemName: "Increment Function",
} as const;

export const exerciseLesson = {
  heading: "Understanding Functions",
  description:
    "In Rust, functions are defined with the `fn` keyword. A function can take parameters and return a value. The return type is specified after `->`.\n\nUnlike many languages, Rust functions return the value of the last expression — no `return` keyword needed, though it is still valid to use.",
  example: [
    "fn add(x: i32, y: i32) -> i32 {",
    "  x + y // last expression is returned",
    "}",
    "",
    "fn main() {",
    "  let result = add(3, 4);",
    '  println!(\"{}\", result); // 7',
    "}",
  ],
  instructions:
    "Write a function increment that takes an i32 and returns that value plus 1. The main function should call it with 5 and print the result.\n\nExpected output: 6",
} as const;

export const exerciseStarterCode = [
  "// main.rs — Write your solution below",
  "",
  "// TODO: Write the increment function",
  "// TODO: It should take an i32 and return i32",
  "// TODO: Return the value + 1",
  "",
  "fn main() {",
  "    // TODO: Call increment(5) and print the result",
  "}",
] as const;

export const exerciseSolvedCode = [
  "// main.rs — Write your solution below",
  "",
  "fn increment(value: i32) -> i32 {",
  "    value + 1",
  "}",
  "",
  "fn main() {",
  "    println!(\"{}\", increment(5));",
  "}",
] as const;

export const exerciseAiSeedMessages = [
  {
    role: "assistant",
    text: "Ask me anything about this problem. I can explain concepts, debug errors, or give hints without spoiling the solution.",
  },
  {
    role: "user",
    text: "How do I write a function in Rust that returns a value?",
  },
  {
    role: "assistant",
    text: "In Rust, you specify the return type after `->`: `fn double(x: i32) -> i32 { x * 2 }`. Notice there is no semicolon on the last line, so that expression is returned implicitly.",
  },
  {
    role: "user",
    text: "What is the difference between a statement and an expression in Rust?",
  },
  {
    role: "assistant",
    text: "Expressions return a value, like `x + 1`. Statements do not, like `let y = 5;`. Adding a semicolon turns an expression into a statement, which is why the last line of a function usually has no semicolon when you want it returned.",
  },
] as const;

export const exerciseAiResponses = [
  "That’s a great question. `i32` is a 32-bit signed integer, so it works perfectly for this exercise since we only need simple arithmetic.",
  "Hint: think about the function signature first. You need a parameter name, a type annotation like `: i32`, a return type `-> i32`, and then a final expression that returns the incremented value.",
  "Remember: in Rust, the last expression in a function body is automatically returned if you do not add a semicolon. That makes `fn increment(n: i32) -> i32 { n + 1 }` nicely idiomatic.",
] as const;

export const exerciseTests = [
  {
    id: "tc1",
    label: "Test 1",
    title: "increment(5) outputs 6",
    expected: "6",
  },
  {
    id: "tc2",
    label: "Test 2",
    title: "increment(0) outputs 1",
    expected: "1",
  },
  {
    id: "tc3",
    label: "Test 3",
    title: "increment(-3) outputs -2",
    expected: "-2",
  },
] as const;
