import { ConditionalNodeData } from '@/components/nodes/ConditionalNode';
import z from 'zod';
import { zodIssuesToNodeIssues } from './common';
import { NodeValidationIssue } from '../types';

const conditionalOperatorSchema = z.enum([
  'equals',
  'not_equals',
  'is_empty',
  'greater_than',
  'less_than',
  'contains',
]);

const valueRequiredOperators = [
  'equals',
  'not_equals',
  'greater_than',
  'less_than',
  'contains',
] as const;

const conditionalNodeSchema = z
  .object({
    customName: z.string(),
    fieldToEvaluate: z.string(),
    operator: conditionalOperatorSchema,
    value: z.string().optional(),
  })
  .refine((data) => data.customName.length >= 3, {
    message: 'Custom Name must be at least 3 characters long',
    path: [''],
  })
  .refine((data) => data.fieldToEvaluate.length > 0, {
    message: 'Field to evaluate is required',
    path: ['fieldToEvaluate'],
  })
  // value is required except when operator `is_empty`
  .refine(
    (data) => {
      if (
        !valueRequiredOperators.includes(data.operator as (typeof valueRequiredOperators)[number])
      )
        return true;
      return (data.value ?? '').trim().length > 0;
    },
    { message: 'Value is required when using this operator', path: ['value'] }
  );

export function validateConditionalNode(data: ConditionalNodeData): NodeValidationIssue[] {
  const result = conditionalNodeSchema.safeParse({
    fieldToEvaluate: data.fieldToEvaluate ?? '',
    operator: data.operator,
    value: data.value ?? '',
  });
  if (result.success) return [];
  return zodIssuesToNodeIssues(result.error);
}
