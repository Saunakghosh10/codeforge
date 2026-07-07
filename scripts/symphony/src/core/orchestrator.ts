import { loadWorkflow } from './loader';
import { LocalTracker } from '../integrations/local-tracker';
import { Issue } from './types';

export class Orchestrator {
  private running = new Set<string>();

  constructor(private workflowPath: string) {}

  async run() {
    console.log('Symphony Service started...');
    
    while (true) {
      try {
        const workflow = loadWorkflow(this.workflowPath);
        const tracker = new LocalTracker(workflow.config.tracker.path);
        
        // 1. Reconciliation: Remove completed/cancelled tasks from the running set
        const activeCandidates = tracker.fetchCandidateIssues(workflow.config.tracker.active_states);
        const activeIds = new Set(activeCandidates.map(i => i.id));
        
        for (const runningId of this.running) {
          if (!activeIds.has(runningId)) {
            console.log(`[RELEASE] ${runningId} is no longer active.`);
            this.running.delete(runningId);
          }
        }

        // 2. Dispatch: Find new work
        for (const issue of activeCandidates) {
          if (this.running.has(issue.id)) continue;
          if (this.running.size >= workflow.config.agent.max_concurrent_agents) break;

          this.dispatch(issue, workflow);
        }

        await new Promise(r => setTimeout(r, workflow.config.polling.interval_ms));
      } catch (error) {
        console.error('Orchestrator error:', error);
        await new Promise(r => setTimeout(r, 5000));
      }
    }
  }

  private async dispatch(issue: Issue, workflow: any) {
    this.running.add(issue.id);
    console.log(`\n[DISPATCH] ${issue.identifier}: ${issue.title}`);
    
    // Simulate Agent Run
    console.log(`Agent starting in workspace: ${workflow.config.workspace.root}/${issue.identifier}`);
    
    // In a real implementation, this would spawn a subprocess.
    // For now, we'll mark it as 'In Progress' in the tracker.
    const tracker = new LocalTracker(workflow.config.tracker.path);
    tracker.updateIssueState(issue.id, 'In Progress');

    // To prevent infinite loop in this demo, we'll just leave it as In Progress.
    // In a real run, the agent would eventually set it to 'Done'.
    
    // For this prototype, we'll "finish" it after a delay if it's a simple task.
    // But since I am the agent, I will actually do the work in the next turns.
  }
}
