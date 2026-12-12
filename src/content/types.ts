export type ContentBlockType =
  | 'paragraph'
  | 'list'
  | 'definition'
  | 'example'
  | 'formula'
  | 'table'
  | 'code'
  | 'note'
  | 'remember'
  | 'warning'
  | 'interactive'
  | 'incomplete';

export interface ParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface ListBlock {
  type: 'list';
  ordered?: boolean;
  items: string[];
}

export interface DefinitionBlock {
  type: 'definition';
  title: string;
  text: string;
}

export interface ExampleBlock {
  type: 'example';
  title: string;
  body: Array<
    | { kind: 'text'; value: string }
    | { kind: 'formula'; latex: string; caption?: string }
    | { kind: 'list'; ordered?: boolean; items: string[] }
    | { kind: 'table'; headers: string[]; rows: string[][] }
  >;
}

export interface FormulaBlockData {
  type: 'formula';
  latex: string;
  label?: string;
  explanation?: string;
}

export interface TableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface CodeBlockData {
  type: 'code';
  title: string;
  language: 'python' | 'bash';
  code: string;
  explanation?: string[];
  expectedOutput?: string;
  isCompleteProgram?: boolean;
}

export interface CalloutBlock {
  type: 'note' | 'remember' | 'warning';
  title: string;
  text?: string;
  items?: string[];
}

export type InteractiveWidgetId =
  | 'slope-calculator'
  | 'intercept-calculator'
  | 'residual-calculator'
  | 'sse-mse-calculator'
  | 'equation-calculator'
  | 'regression-playground-link'
  | 'gradient-descent-link'
  | 'multiple-regression-link';

export interface InteractiveBlock {
  type: 'interactive';
  widget: InteractiveWidgetId;
  title: string;
  description: string;
}

export interface IncompleteBlock {
  type: 'incomplete';
  title: string;
  reason: string;
}

export type ContentBlock =
  | ParagraphBlock
  | ListBlock
  | DefinitionBlock
  | ExampleBlock
  | FormulaBlockData
  | TableBlock
  | CodeBlockData
  | CalloutBlock
  | InteractiveBlock
  | IncompleteBlock;

export interface Subtopic {
  id: string;
  code?: string;
  title: string;
  blocks: ContentBlock[];
}

export interface Topic {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  subtopics: Subtopic[];
  isIncompleteSection?: boolean;
}

export interface MCQQuestion {
  id: string;
  topicId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}
