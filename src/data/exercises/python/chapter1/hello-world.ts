export const helloWorld = {
  id: "py-1-1",
  title: "Hello Python",
  meta: {
    journeyLabel: "Python Journey",
    problemTag: "Python Chapter 1",
  },
  lesson: {
    heading: "The Pythonic Way",
    description: "Python is known for its readability. You don't need semicolons or curly braces; indentation defines the scope.",
    example: [
      'print("Hello, Python!")'
    ],
    instructions: 'Write a program that prints "Hello, CodeForge!"'
  },
  starterCode: [
    "# TODO: Print Hello, CodeForge!",
    ""
  ],
  solution: [
    'print("Hello, CodeForge!")',
    ""
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs 'Hello, CodeForge!'",
      expected: "Hello, CodeForge!"
    }
  ]
};
