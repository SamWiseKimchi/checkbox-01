import type { Node } from '@xyflow/react';

/**
 * Workflow-level validation error (same shape as WorkflowEditor's ValidationError).
 */
export interface WorkflowValidationError {
  id: string;
  type: 'error';
  message: string;
  nodeId?: string;
}

/**
 * Validates workflow structure: exactly one Start node and exactly one End node.
 * Call this with the current nodes array and use the result in ValidationPanel
 * or to block save.
 */
export function validateWorkflow(nodes: Node[]): WorkflowValidationError[] {
  const errors: WorkflowValidationError[] = [];
  const startNodes = nodes.filter((n) => n.type === 'start');
  const endNodes = nodes.filter((n) => n.type === 'end');

  if (startNodes.length !== 1) {
    errors.push({
      id: 'workflow-start-missing',
      type: 'error',
      message: `Workflow must have exactly one Start block (found ${startNodes.length})`,
    });
  }

  if (endNodes.length !== 1) {
    errors.push({
      id: 'workflow-end-missing',
      type: 'error',
      message: `Workflow must have exactly one End block (found ${endNodes.length})`,
    });
  }

  return errors;
}
