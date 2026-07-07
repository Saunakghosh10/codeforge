import { Orchestrator } from './core/orchestrator';
import path from 'path';

const WORKFLOW_PATH = path.resolve(process.cwd(), 'WORKFLOW.md');

const orchestrator = new Orchestrator(WORKFLOW_PATH);
orchestrator.run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
