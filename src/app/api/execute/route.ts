import { NextResponse } from "next/server";
import { executeCode } from "@/lib/execution";

export async function POST(request: Request) {
  try {
    const { language, version, code } = await request.json();

    const extensions: Record<string, string> = {
      rust: "rs",
      go: "go",
      python: "py",
      cpp: "cpp",
      javascript: "js",
      typescript: "ts",
    };
    const ext = extensions[language] || "txt";

    const result = await executeCode(language, version, [
      { content: code, name: `main.${ext}` }
    ]);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Execution failed" },
      { status: 500 }
    );
  }
}
