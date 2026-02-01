import { ConfigurableNodeInput, NodeValidationIssue } from '../types';
import { validateApiNode } from './apiValidation';
import { validateFormNode } from './formValidation';
import { validateConditionalNode } from './conditionalValidation';

/**
 * Validates a node's configuration based on its type using a discriminated union.
 * TypeScript narrows `input.data` from `input.type`, so no casts are needed.
 * Start and End nodes have no configurable fields—callers should not pass them here.
 */
export function validateNodeConfig(input: ConfigurableNodeInput): NodeValidationIssue[] {
  switch (input.type) {
    case 'api':
      return validateApiNode(input.data);
    case 'form':
      return validateFormNode(input.data);
    case 'conditional':
      return validateConditionalNode(input.data);
  }
}
