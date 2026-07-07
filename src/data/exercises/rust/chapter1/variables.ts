export const variables = {
  id: "rust-1-2",
  title: "Variables and Mutability",
  lesson: {
    heading: "Immutability by Default",
    description: "In Rust, variables are immutable by default. This means once a value is bound to a name, you can't change it. To make a variable mutable, you must add the `mut` keyword before the variable name.",
    example: [
      "let x = 5; // immutable",
      "let mut y = 5; // mutable",
      "y = 6; // allowed"
    ],
    instructions: "Declare a mutable variable named `count` with the value 10, then change it to 20 on the next line."
  },
  starterCode: [
    "fn main() {",
    "    // TODO: Declare a mutable variable 'count' as 10",
    "    // TODO: Change 'count' to 20",
    '    println!("{}", count);',
    "}"
  ],
  solution: [
    "fn main() {",
    "    let mut count = 10;",
    "    count = 20;",
    '    println!("{}", count);',
    "}"
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs 20",
      expected: "20"
    }
  ]
};
