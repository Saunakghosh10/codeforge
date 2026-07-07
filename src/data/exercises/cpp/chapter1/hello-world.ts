export const helloWorld = {
  id: "cpp-1-1",
  title: "Hello C++",
  meta: {
    journeyLabel: "C++ Journey",
    problemTag: "C++ Chapter 1",
  },
  lesson: {
    heading: "The Power of C++",
    description: "C++ is a high-performance, compiled language. Every C++ program starts with a `main` function and uses `#include` to pull in standard libraries like `iostream`.",
    example: [
      "#include <iostream>",
      "",
      "int main() {",
      '    std::cout << "Hello, C++!" << std::endl;',
      "    return 0;",
      "}"
    ],
    instructions: 'Write a program that prints "Hello, CodeForge!" followed by a newline.'
  },
  starterCode: [
    "#include <iostream>",
    "",
    "int main() {",
    "    // TODO: Print Hello, CodeForge!",
    "    return 0;",
    "}"
  ],
  solution: [
    "#include <iostream>",
    "",
    "int main() {",
    '    std::cout << "Hello, CodeForge!" << std::endl;',
    "    return 0;",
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
