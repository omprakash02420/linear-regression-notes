import { useMemo, useState } from 'react';
import { MCQQuestion, Topic } from '../content/types';
import {
  buildSearchIndex,
  filterTopicsForSidebar,
  searchDocuments,
  SearchResult,
} from '../utils/search';

export function useSearch(topics: Topic[], mcqs: MCQQuestion[]) {
  const [universalQuery, setUniversalQuery] = useState('');
  const [sidebarQuery, setSidebarQuery] = useState('');

  const searchIndex = useMemo(
    () => buildSearchIndex(topics, mcqs),
    [topics, mcqs],
  );

  const universalResults: SearchResult[] = useMemo(
    () => searchDocuments(searchIndex, universalQuery, 24),
    [searchIndex, universalQuery],
  );

  const filteredSidebarTopics = useMemo(
    () => filterTopicsForSidebar(topics, sidebarQuery),
    [topics, sidebarQuery],
  );

  return {
    universalQuery,
    setUniversalQuery,
    universalResults,
    sidebarQuery,
    setSidebarQuery,
    filteredSidebarTopics,
  };
}
