export type IssueState = 'Todo' | 'In Progress' | 'Done' | 'Cancelled';

export interface Issue {
  id: string;
  identifier: string;
  title: string;
  description: string;
  state: IssueState;
  priority: number | null;
}

export interface WorkflowConfig {
  tracker: {
    kind: string;
    path: string;
    active_states: string[];
    terminal_states: string[];
  };
  polling: {
    interval_ms: number;
  };
  workspace: {
    root: string;
  };
  agent: {
    max_concurrent_agents: number;
  };
}

export interface WorkflowDefinition {
  config: WorkflowConfig;
  prompt_template: string;
}
