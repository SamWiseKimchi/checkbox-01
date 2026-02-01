import { ApiNodeData } from '@/components/nodes/ApiNode';
import { ConditionalNodeData } from '@/components/nodes/ConditionalNode';
import { FormNodeData } from '@/components/nodes/FormNode';

export type NodeData = Record<string, unknown>;

/**
 * Use this to enforce that a union type only contains types that extend NodeData.
 * If any member of the union doesn't extend NodeData, TypeScript will error.
 */
export type UnionExtendsNodeData<T extends NodeData> = T;

/**
 * A single validation issue for a node configuration field.
 */
export interface NodeValidationIssue {
  /** Optional field key (e.g. 'url', 'fields', 'fieldToEvaluate') for inline errors */
  field?: string;
  /** Human-readable error message */
  message: string;
}

/** Configurable node type literals for type-safe validateNodeConfig. */
export type ConfigurableNodeType = 'api' | 'form' | 'conditional';

/** Map from configurable node type to its data type. */
export type NodeDataByType = {
  api: ApiNodeData;
  form: FormNodeData;
  conditional: ConditionalNodeData;
};

/**
 * Discriminated union for validateNodeConfig.
 * Use this so TypeScript narrows data from the type discriminant (no casts inside the validator).
 */
export type ConfigurableNodeInput =
  | { type: 'api'; data: ApiNodeData }
  | { type: 'form'; data: FormNodeData }
  | { type: 'conditional'; data: ConditionalNodeData };
