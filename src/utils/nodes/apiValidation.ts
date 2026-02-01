import { ApiNodeData } from '@/components/nodes/ApiNode';
import z from 'zod';
import { zodIssuesToNodeIssues } from './common';
import { NodeValidationIssue } from '../types';

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE'] as const;

const apiNodeValidationRules = z
  .string()
  .min(1, 'API URL is required')
  .url('API URL must be a valid URL')
  .refine(
    (url) => {
      try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'URL must use HTTP or HTTPS' }
  );

const apiNodeSchema = z.object({
  url: z
    .string()
    .transform((s) => s.trim())
    .pipe(apiNodeValidationRules),
  method: z.enum(HTTP_METHODS).default('GET'),
});

export function validateApiNode(data: ApiNodeData): NodeValidationIssue[] {
  const result = apiNodeSchema.safeParse({
    url: data.url ?? '',
    method: data.method ?? 'GET',
  });
  if (result.success) return [];
  return zodIssuesToNodeIssues(result.error);
}
