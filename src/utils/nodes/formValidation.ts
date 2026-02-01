import { FormNodeData } from '@/components/nodes/FormNode';
import z from 'zod';
import { zodIssuesToNodeIssues } from './common';
import { NodeValidationIssue } from '../types';

const formFieldTypeSchema = z.enum(['string', 'number', 'dropdown', 'checkbox']);

const formFieldSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    label: z.string(),
    type: formFieldTypeSchema.default('string'),
    required: z.boolean().default(false),
    options: z.array(z.string()).optional(),
  })
  // check that the name has at least 2 characters
  .refine((data) => data.name.length >= 2, {
    message: 'Field name is required and with at least 2 characters',
    path: ['name'],
  })
  // check that the name is alphanumeric only with no spaces
  .refine((data) => /^[a-zA-Z0-9]+$/.test(data.name), {
    message: 'Name must be alphanumeric with no spaces',
    path: ['name'],
  })
  // check that the label has at least 2 characters
  .refine((data) => data.label.length >= 2, {
    message: 'Field label is required with at least 2 characters',
    path: ['label'],
  });

const formNodeSchema = z
  .object({
    customName: z.string().transform((s) => (s ?? '').trim()),
    fields: z.array(formFieldSchema),
  })
  // ensure the custom name is atleast 3 characters long
  .refine((data) => data.customName.length >= 3, {
    message: 'Custom Name must be at least 3 characters long',
    path: ['customName'],
  });

export function validateFormNode(data: FormNodeData): NodeValidationIssue[] {
  const result = formNodeSchema.safeParse({
    customName: data.customName ?? '',
    fields: data.fields ?? [],
  });
  if (result.success) return [];
  return zodIssuesToNodeIssues(result.error);
}
