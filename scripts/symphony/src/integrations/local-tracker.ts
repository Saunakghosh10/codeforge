import fs from 'fs';
import { Issue, IssueState } from '../core/types';

export class LocalTracker {
  constructor(private path: string) {}

  fetchCandidateIssues(activeStates: string[]): Issue[] {
    const content = fs.readFileSync(this.path, 'utf-8');
    const lines = content.split('\n');
    const issues: Issue[] = [];

    // Simple markdown table parser
    for (const line of lines) {
      if (line.includes('| CF-')) {
        const parts = line.split('|').map(p => p.trim());
        if (parts.length >= 6) {
          const id = parts[1];
          const title = parts[2];
          const state = parts[3] as IssueState;
          const priorityStr = parts[4];
          const description = parts[5];

          if (activeStates.includes(state)) {
            issues.push({
              id,
              identifier: id,
              title,
              state,
              priority: priorityStr ? parseInt(priorityStr) : null,
              description
            });
          }
        }
      }
    }

    return issues.sort((a, b) => (a.priority || 99) - (b.priority || 99));
  }

  updateIssueState(issueId: string, newState: IssueState): void {
    const content = fs.readFileSync(this.path, 'utf-8');
    const lines = content.split('\n');
    const newLines = lines.map(line => {
      if (line.includes(`| ${issueId} |`)) {
        const parts = line.split('|');
        parts[3] = ` ${newState} `;
        return parts.join('|');
      }
      return line;
    });

    fs.writeFileSync(this.path, newLines.join('\n'));
  }
}
