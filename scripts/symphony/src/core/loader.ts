import fs from 'fs';
import yaml from 'js-yaml';
import { WorkflowDefinition, WorkflowConfig } from './types';

export function loadWorkflow(path: string): WorkflowDefinition {
  const content = fs.readFileSync(path, 'utf-8');
  
  if (content.startsWith('---')) {
    const parts = content.split('---');
    if (parts.length >= 3) {
      const frontMatter = parts[1];
      const body = parts.slice(2).join('---').trim();
      const config = yaml.load(frontMatter) as WorkflowConfig;
      
      return {
        config,
        prompt_template: body
      };
    }
  }

  return {
    config: {} as WorkflowConfig,
    prompt_template: content.trim()
  };
}
