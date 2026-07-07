export const helloWorld = {
  id: "ts-1-1",
  title: "Hello TypeScript",
  meta: {
    journeyLabel: "TypeScript Journey",
    problemTag: "TS Chapter 1",
  },
  lesson: {
    heading: "Safety First",
    description: "TypeScript is JavaScript with syntax for types. It helps you catch errors early and write more maintainable code.",
    example: [
      'const message: string = "Hello, TypeScript!";',
      'console.log(message);'
    ],
    instructions: 'Declare a string variable `message` with the value "Hello, CodeForge!" and log it.'
  },
  starterCode: [
    "// TODO: Declare and log message",
    ""
  ],
  solution: [
    'const message: string = "Hello, CodeForge!";',
    'console.log(message);',
    ""
  ],
  tests: [
    {
      id: "tc1",
      title: "Logs 'Hello, CodeForge!'",
      expected: "Hello, CodeForge!"
    }
  ]
};
