import z from 'zod';
import { NodeValidationIssue } from '../types';

/** Maps Zod errors to NodeValidationIssue[] for use in the editor. */
export function zodIssuesToNodeIssues(error: z.ZodError): NodeValidationIssue[] {
  return error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : undefined,
    message: issue.message,
  }));
}
