export const functions = {
  id: "rust-1-3",
  title: "Basic Functions",
  lesson: {
    heading: "Functions and Return Types",
    description: "Rust uses snake case for function names. The return type is defined with `->`. The last expression in a function is implicitly returned.",
    example: [
      "fn add_one(x: i32) -> i32 {",
      "    x + 1",
      "}"
    ],
    instructions: "Write a function `square` that takes an `i32` and returns its square. Then call it with 4 in `main`."
  },
  starterCode: [
    "// TODO: Write the square function",
    "",
    "fn main() {",
    "    let result = square(4);",
    '    println!("{}", result);',
    "}"
  ],
  solution: [
    "fn square(x: i32) -> i32 {",
    "    x * x",
    "}",
    "",
    "fn main() {",
    "    let result = square(4);",
    '    println!("{}", result);',
    "}"
  ],
  tests: [
    {
      id: "tc1",
      title: "square(4) outputs 16",
      expected: "16"
    }
  ]
};
