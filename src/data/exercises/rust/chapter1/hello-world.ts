export const helloWorld = {
  id: "rust-1-1",
  title: "Hello World",
  lesson: {
    heading: "The Classic Start",
    description: "In Rust, the entry point of every program is the `main` function. To print text to the console, we use the `println!` macro. Notice the `!` — this indicates it's a macro, not a regular function.",
    example: [
      "fn main() {",
      '    println!("Hello, CodeForge!");',
      "}"
    ],
    instructions: 'Complete the main function to print "Hello, World!" to the console.'
  },
  starterCode: [
    "fn main() {",
    "    // TODO: Print Hello, World!",
    "}"
  ],
  solution: [
    "fn main() {",
    '    println!("Hello, World!");',
    "}"
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs exactly 'Hello, World!'",
      expected: "Hello, World!"
    }
  ]
};
