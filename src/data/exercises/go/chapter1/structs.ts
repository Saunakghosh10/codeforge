export const structs = {
  id: "go-1-2",
  title: "Structs and Methods",
  meta: {
    journeyLabel: "Go Journey",
    problemTag: "Go Chapter 1",
  },
  lesson: {
    heading: "Data Modeling in Go",
    description: "Go doesn't have classes. Instead, we use `structs` to group data and `methods` to add behavior. A method is just a function with a receiver argument.",
    example: [
      "type Rect struct { width, height int }",
      "func (r Rect) Area() int {",
      "    return r.width * r.height",
      "}"
    ],
    instructions: "Define a `Circle` struct with a `radius` (float64) and a method `Area()` that returns `3.14 * radius * radius`."
  },
  starterCode: [
    "package main",
    'import "fmt"',
    "",
    "// TODO: Define Circle struct",
    "",
    "// TODO: Define Area method",
    "",
    "func main() {",
    "    c := Circle{radius: 10}",
    '    fmt.Printf("%.1f", c.Area())',
    "}"
  ],
  solution: [
    "package main",
    'import "fmt"',
    "",
    "type Circle struct {",
    "    radius float64",
    "}",
    "",
    "func (c Circle) Area() float64 {",
    "    return 3.14 * c.radius * c.radius",
    "}",
    "",
    "func main() {",
    "    c := Circle{radius: 10}",
    '    fmt.Printf("%.1f", c.Area())',
    "}"
  ],
  tests: [
    {
      id: "tc1",
      title: "Outputs 314.0",
      expected: "314.0"
    }
  ]
};
