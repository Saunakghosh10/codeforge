export const helloWorld = {
  id: "go-1-1",
  title: "Hello Go",
  meta: {
    journeyLabel: "Go Journey",
    problemTag: "Go Chapter 1",
  },
  lesson: {
    heading: "The Go Way",
    description: "Every Go program is made up of packages. Programs start running in package `main`. To output text, we use the `fmt` package.",
    example: [
      "package main",
      'import "fmt"',
      "func main() {",
      '    fmt.Println("Hello, Go!")',
      "}"
    ],
    instructions: 'Write a program that prints "Hello, CodeForge!"'
  },
  starterCode: [
    "package main",
    'import "fmt"',
    "",
    "func main() {",
    "    // TODO",
    "}"
  ],
  solution: [
    "package main",
    'import "fmt"',
    "",
    "func main() {",
    '    fmt.Println("Hello, CodeForge!")',
    "}"
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs 'Hello, CodeForge!'",
      expected: "Hello, CodeForge!"
    }
  ]
};
