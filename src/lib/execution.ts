const PISTON_URL = "https://emkc.org/api/v2/piston/execute";

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  code: number;
  signal: string | null;
  output: string;
}

export async function executeCode(
  language: string,
  version: string,
  files: { content: string; name?: string }[]
): Promise<ExecutionResult> {
  const response = await fetch(PISTON_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language,
      version,
      files,
    }),
  });

  if (!response.ok) {
    throw new Error(`Execution failed: ${response.statusText}`);
  }

  const data = await response.json();
  return data.run;
}
