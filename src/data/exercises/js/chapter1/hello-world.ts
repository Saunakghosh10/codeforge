export const helloWorld = {
  id: "js-1-1",
  title: "Hello JavaScript",
  meta: {
    journeyLabel: "JavaScript Journey",
    problemTag: "JS Chapter 1",
  },
  lesson: {
    heading: "The Language of the Web",
    description: "JavaScript is everywhere. It's easy to start with and powerful enough to run entire servers. We use `console.log` to output data.",
    example: [
      'console.log("Hello, JavaScript!");'
    ],
    instructions: 'Write a program that logs "Hello, CodeForge!"'
  },
  starterCode: [
    "// TODO: Log Hello, CodeForge!",
    ""
  ],
  solution: [
    'console.log("Hello, CodeForge!");',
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
