import { ContentBlock, MCQQuestion, Topic } from '../content/types';

export interface SearchDocument {
  id: string;
  topicId: string;
  topicTitle: string;
  subtopicId?: string;
  subtopicTitle: string;
  category:
    | 'Topic'
    | 'Subtopic'
    | 'Definition'
    | 'Formula'
    | 'Example'
    | 'Python Code'
    | 'Content'
    | 'Table'
    | 'Note'
    | 'MCQ';
  text: string;
  weight: number;
}

export interface SearchResult extends SearchDocument {
  snippet: string;
  matchIndex: number;
}

function extractBlockTexts(
  block: ContentBlock,
): Array<{ category: SearchDocument['category']; text: string; weight: number }> {
  switch (block.type) {
    case 'paragraph':
      return [{ category: 'Content', text: block.text, weight: 2 }];
    case 'list':
      return [
        { category: 'Content', text: block.items.join(' • '), weight: 2 },
      ];
    case 'definition':
      return [
        {
          category: 'Definition',
          text: `${block.title}: ${block.text}`,
          weight: 5,
        },
      ];
    case 'formula':
      return [
        {
          category: 'Formula',
          text: [block.label, block.explanation, block.latex]
            .filter(Boolean)
            .join(' — '),
          weight: 4,
        },
      ];
    case 'example': {
      const parts: string[] = [block.title];
      for (const item of block.body) {
        if (item.kind === 'text') parts.push(item.value);
        if (item.kind === 'list') parts.push(item.items.join(' '));
        if (item.kind === 'formula')
          parts.push([item.caption, item.latex].filter(Boolean).join(' '));
        if (item.kind === 'table') {
          parts.push(item.headers.join(' '));
          parts.push(item.rows.map((r) => r.join(' ')).join(' '));
        }
      }
      return [{ category: 'Example', text: parts.join(' '), weight: 3 }];
    }
    case 'table':
      return [
        {
          category: 'Table',
          text: [
            block.caption ?? '',
            block.headers.join(' | '),
            block.rows.map((r) => r.join(' | ')).join(' ; '),
          ]
            .filter(Boolean)
            .join(' '),
          weight: 2,
        },
      ];
    case 'code':
      return [
        {
          category: 'Python Code',
          text: [
            block.title,
            ...(block.explanation ?? []),
            block.code,
          ].join(' '),
          weight: 4,
        },
      ];
    case 'note':
    case 'remember':
    case 'warning':
      return [
        {
          category: 'Note',
          text: [block.title, block.text ?? '', ...(block.items ?? [])]
            .filter(Boolean)
            .join(' '),
          weight: 3,
        },
      ];
    case 'interactive':
      return [
        {
          category: 'Content',
          text: `${block.title} — ${block.description}`,
          weight: 3,
        },
      ];
    case 'incomplete':
      return [
        {
          category: 'Content',
          text: `${block.title}: ${block.reason}`,
          weight: 1,
        },
      ];
  }
}

export function buildSearchIndex(
  topics: Topic[],
  mcqs: MCQQuestion[] = [],
): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const topic of topics) {
    docs.push({
      id: `topic-${topic.id}`,
      topicId: topic.id,
      topicTitle: topic.title,
      subtopicTitle: topic.shortTitle,
      category: 'Topic',
      text: `${topic.title} — ${topic.description}`,
      weight: 8,
    });

    for (const subtopic of topic.subtopics) {
      docs.push({
        id: `subtopic-${subtopic.id}`,
        topicId: topic.id,
        topicTitle: topic.title,
        subtopicId: subtopic.id,
        subtopicTitle: subtopic.title,
        category: 'Subtopic',
        text: subtopic.title,
        weight: 7,
      });

      subtopic.blocks.forEach((block, idx) => {
        const extracted = extractBlockTexts(block);
        extracted.forEach((entry, eIdx) => {
          docs.push({
            id: `${subtopic.id}-b${idx}-${eIdx}`,
            topicId: topic.id,
            topicTitle: topic.title,
            subtopicId: subtopic.id,
            subtopicTitle: subtopic.title,
            category: entry.category,
            text: entry.text,
            weight: entry.weight,
          });
        });
      });
    }
  }

  for (const q of mcqs) {
    docs.push({
      id: `mcq-${q.id}`,
      topicId: q.topicId,
      topicTitle: 'Practice Exercises & MCQs',
      subtopicId: 'exercises-mcqs',
      subtopicTitle: 'Multiple-Choice Questions',
      category: 'MCQ',
      text: `${q.question} ${q.options.join(' ')} ${q.explanation}`,
      weight: 4,
    });
  }

  return docs;
}

function makeSnippet(text: string, matchIdx: number, queryLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 150) return clean;
  const start = Math.max(0, matchIdx - 50);
  const end = Math.min(clean.length, matchIdx + queryLen + 85);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < clean.length ? '...' : '';
  return `${prefix}${clean.slice(start, end)}${suffix}`;
}

export function searchDocuments(
  docs: SearchDocument[],
  query: string,
  limit = 20,
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: Array<SearchResult & { score: number }> = [];
  const seenSubtopicCategory = new Set<string>();

  for (const doc of docs) {
    const cleanText = doc.text.replace(/\s+/g, ' ').trim();
    const lower = cleanText.toLowerCase();
    const idx = lower.indexOf(q);
    if (idx === -1) continue;

    const dedupeKey = `${doc.topicId}:${doc.subtopicId ?? ''}:${doc.category}`;
    if (seenSubtopicCategory.has(dedupeKey) && doc.weight <= 3) {
      continue;
    }
    seenSubtopicCategory.add(dedupeKey);

    const exactWordBonus = idx === 0 || lower[idx - 1] === ' ' ? 2 : 0;
    const score = doc.weight * 10 + exactWordBonus;

    results.push({
      ...doc,
      snippet: makeSnippet(cleanText, idx, q.length),
      matchIndex: idx,
      score,
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function filterTopicsForSidebar(
  topics: Topic[],
  query: string,
): Topic[] {
  const q = query.trim().toLowerCase();
  if (!q) return topics;

  const filtered: Topic[] = [];
  for (const topic of topics) {
    const topicMatches =
      topic.title.toLowerCase().includes(q) ||
      topic.shortTitle.toLowerCase().includes(q);
    const matchingSubtopics = topic.subtopics.filter((s) =>
      s.title.toLowerCase().includes(q),
    );
    if (topicMatches) {
      filtered.push(topic);
    } else if (matchingSubtopics.length > 0) {
      filtered.push({
        ...topic,
        subtopics: matchingSubtopics,
      });
    }
  }
  return filtered;
}
