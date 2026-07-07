export const collections = {
  id: "py-1-2",
  title: "List Comprehensions",
  meta: {
    journeyLabel: "Python Journey",
    problemTag: "Python Chapter 1",
  },
  lesson: {
    heading: "Elegant Lists",
    description: "List comprehensions provide a concise way to create lists. It consists of brackets containing an expression followed by a `for` clause.",
    example: [
      "squares = [x**2 for x in range(10)]"
    ],
    instructions: "Create a list named `evens` that contains the squares of all even numbers from 0 to 10 (inclusive). Then print the list."
  },
  starterCode: [
    "# TODO: Create 'evens' list",
    "",
    "print(evens)"
  ],
  solution: [
    "evens = [x**2 for x in range(11) if x % 2 == 0]",
    "",
    "print(evens)"
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs squares of even numbers",
      expected: "[0, 4, 16, 36, 64, 100]"
    }
  ]
};
