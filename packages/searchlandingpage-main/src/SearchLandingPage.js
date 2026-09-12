"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import styles from './css/searchlandingpage.module.css';

import SearchResultsModule_aside from '@sean/search-result-module-aside'
import PromoF from '@sean/promo-f';

const PAGE_SIZE = 6;

function normalize(text) {
  return (text || "").toLowerCase();
}

// query와 매칭되면(제목/부제/카테고리/태그 아무거나) true.
function matchesQuery(post, query) {
  if (!query) return true;
  return (
    normalize(post.title).includes(query) ||
    normalize(post.subTitle).includes(query) ||
    normalize(post.category).includes(query) ||
    post.tag.some((tag) => normalize(tag).includes(query))
  );
}

function matchesCategory(post, selectedCategories) {
  return selectedCategories.length === 0 || selectedCategories.includes(post.category);
}

// 태그는 여러 개 고르면 그 중 하나라도 걸리면 매칭 (OR)
function matchesTags(post, selectedTags) {
  return selectedTags.length === 0 || selectedTags.some((tag) => post.tag.includes(tag));
}

// 검색어가 있을 때 제목/태그 일치도로 대충 점수를 매긴다. 정교한 랭킹이 필요할
// 규모가 아니라서(글 몇 개 수준) 이 정도 휴리스틱이면 충분하다.
function relevanceScore(post, query) {
  if (!query) return 0;
  let score = 0;
  const title = normalize(post.title);
  if (title.startsWith(query)) score += 3;
  else if (title.includes(query)) score += 2;
  if (post.tag.some((tag) => normalize(tag) === query)) score += 2;
  if (normalize(post.subTitle).includes(query)) score += 1;
  return score;
}

function SearchLandingPage({ results = [], locale = "ko" }) {
  const router = useRouter();
  const prefix = locale === "en" ? "/en" : "";

  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortOrder, setSortOrder] = useState("relevance");
  const [page, setPage] = useState(1);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  // 모바일에서 검색창/카테고리/태그를 접었다 펼치는 상태. 데스크톱에서는
  // CSS가 이 상태와 무관하게 항상 펼쳐서 보여준다.
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const normalizedQuery = normalize(query).trim();

  const allCategories = useMemo(
    () => [...new Set(results.map((post) => post.category))].sort(),
    [results]
  );
  const allTags = useMemo(
    () => [...new Set(results.flatMap((post) => post.tag))].sort(),
    [results]
  );

  // 카테고리 체크박스 개수는 "이 카테고리를 골랐을 때 몇 개가 나오는가"를 보여줘야
  // 하므로, 카테고리 필터 자신은 빼고(검색어 + 태그 필터만 적용해서) 계산한다.
  const categoryOptions = useMemo(() => {
    const counts = {};
    results.forEach((post) => {
      if (matchesQuery(post, normalizedQuery) && matchesTags(post, selectedTags)) {
        counts[post.category] = (counts[post.category] || 0) + 1;
      }
    });
    return allCategories.map((category) => ({
      id: category,
      label: category,
      count: counts[category] || 0,
      checked: selectedCategories.includes(category),
    }));
  }, [results, normalizedQuery, selectedTags, allCategories, selectedCategories]);

  const tagOptions = useMemo(() => {
    const counts = {};
    results.forEach((post) => {
      if (matchesQuery(post, normalizedQuery) && matchesCategory(post, selectedCategories)) {
        post.tag.forEach((tag) => {
          counts[tag] = (counts[tag] || 0) + 1;
        });
      }
    });
    return allTags.map((tag) => ({
      label: tag,
      count: counts[tag] || 0,
      checked: selectedTags.includes(tag),
    }));
  }, [results, normalizedQuery, selectedCategories, allTags, selectedTags]);

  const filteredResults = useMemo(() => {
    return results.filter(
      (post) =>
        matchesQuery(post, normalizedQuery) &&
        matchesCategory(post, selectedCategories) &&
        matchesTags(post, selectedTags)
    );
  }, [results, normalizedQuery, selectedCategories, selectedTags]);

  const sortedResults = useMemo(() => {
    const items = [...filteredResults];
    items.sort((a, b) => {
      switch (sortOrder) {
        case "newest":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "oldest":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "az":
          return a.title.localeCompare(b.title);
        case "za":
          return b.title.localeCompare(a.title);
        case "relevance":
        default: {
          const diff = relevanceScore(b, normalizedQuery) - relevanceScore(a, normalizedQuery);
          return diff !== 0 ? diff : new Date(b.date).getTime() - new Date(a.date).getTime();
        }
      }
    });
    return items;
  }, [filteredResults, sortOrder, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(sortedResults.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageResults = sortedResults.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  // 검색창 자동완성: 제목이 검색어를 포함하는 글로 바로 이동하는 용도라서
  // 아래 목록 필터링과는 별개로 항상 "제목 매칭"만 본다.
  const suggestions = normalizedQuery
    ? results
        .filter((post) => normalize(post.title).includes(normalizedQuery))
        .slice(0, 6)
        .map((post) => ({ id: post.id, title: post.title }))
    : [];

  const appliedFilters = [
    ...(query ? [{ key: "query", label: `"${query}"` }] : []),
    ...selectedCategories.map((category) => ({ key: `category:${category}`, label: category })),
    ...selectedTags.map((tag) => ({ key: `tag:${tag}`, label: tag })),
  ];

  const handleQueryChange = (value) => {
    setQuery(value);
    setPage(1);
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
    setPage(1);
  };

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
    setPage(1);
  };

  const handleRemoveFilter = (key) => {
    if (key === "query") {
      handleQueryChange("");
    } else if (key.startsWith("category:")) {
      toggleCategory(key.slice("category:".length));
    } else if (key.startsWith("tag:")) {
      toggleTag(key.slice("tag:".length));
    }
  };

  const handleReset = () => {
    setQuery("");
    setSelectedCategories([]);
    setSelectedTags([]);
    setSortOrder("relevance");
    setPage(1);
  };

  const handleSuggestionSelect = (post) => {
    router.push(`${prefix}/post/${post.id}`);
  };

  const goToPage = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  return (
    <main className={styles.SearchLandingPage_main}>
      <div className={styles.SearchResultsModule}>
        <div className={styles.SearchResultsModule_ajax}>
          <div className={styles.SearchResultsModule_filters}>
            <div className={styles.SearchResultsModule_wrapper}>
              <SearchResultsModule_aside
                query={query}
                onQueryChange={handleQueryChange}
                suggestions={suggestions}
                showSuggestions={isSearchFocused && normalizedQuery.length > 0}
                onSuggestionSelect={handleSuggestionSelect}
                onSearchFocus={() => setIsSearchFocused(true)}
                onSearchBlur={() => setIsSearchFocused(false)}
                categories={categoryOptions}
                onCategoryToggle={toggleCategory}
                tags={tagOptions}
                onTagToggle={toggleTag}
                appliedFilters={appliedFilters}
                onRemoveFilter={handleRemoveFilter}
                onReset={handleReset}
                isFiltersOpen={isFiltersOpen}
                onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
              />
              <div className={styles.SearchResultsModule_main}>
                <div className={styles.SearchResultsModule_results_header_wrapper}>
                  <div className={styles.SearchResultsModule_results_header}>
                    <div className={styles.SearchResultsModule_count}>
                      {sortedResults.length} {sortedResults.length === 1 ? "result" : "results"} found
                    </div>
                    <div className={styles.SearchResultsModule_sorts}>
                      <div className={styles.Select}>
                        <label className={styles.Select_label}>
                          <span>Sort</span>
                          <select
                            className={styles.Select_input}
                            value={sortOrder}
                            onChange={(event) => setSortOrder(event.target.value)}
                          >
                            <option value="relevance">Relevance</option>
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                            <option value="az">A - Z</option>
                            <option value="za">Z - A</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                {pageResults.length === 0 ? (
                  <div className={styles.SearchResultsModule_empty}>
                    No results found. Try a different keyword or clear a filter.
                  </div>
                ) : (
                  <ul className={styles.SearchResultsModule_results}>
                    {pageResults.map((item) => (
                      <li className={styles.SearchResultsModule_results_item} key={item.id}>
                        <PromoF
                          article_id={item.id}
                          article_category={item.category}
                          article_headLine={item.title}
                          article_subHeadLine={item.subTitle}
                          article_author={item.author}
                          article_date={item.date}
                          airticle_thumbnail={item.thumbnail}
                          locale={locale}
                        />
                      </li>
                    ))}
                  </ul>
                )}
                {totalPages > 1 && (
                  <div className={styles.SearchResultsModule_pagination}>
                    <div className={styles.SearchPagination_previousPage}>
                      <button
                        type="button"
                        className={styles.PaginationButton}
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Previous page"
                      >
                        <svg className="chevron" id="chevron" viewBox="0 0 9 14">
                          <g>
                            <path d="M0.6,0.3c-0.4,0.4-0.4,1,0,1.4L5.8,7l-5.2,5.2c-0.4,0.4-0.4,1,0,1.4c0.4,0.4,1,0.4,1.4,0l6.5-6.5L8.7,7L8.5,6.8 L2,0.3C1.6-0.1,1-0.1,0.6,0.3z"></path>
                          </g>
                        </svg>
                      </button>
                    </div>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                      <div
                        className={
                          pageNumber === currentPage
                            ? `${styles.SearchPagination_previousPage} ${styles.currentPage}`
                            : styles.SearchPagination_nextPage
                        }
                        key={pageNumber}
                      >
                        <button
                          type="button"
                          className={styles.PaginationButton}
                          onClick={() => goToPage(pageNumber)}
                        >
                          {pageNumber}
                        </button>
                      </div>
                    ))}
                    <div className={styles.SearchResultsModule_nextPage}>
                      <button
                        type="button"
                        className={styles.PaginationButton}
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="Next page"
                      >
                        <svg className="chevron" id="chevron" viewBox="0 0 9 14">
                          <g>
                            <path d="M0.6,0.3c-0.4,0.4-0.4,1,0,1.4L5.8,7l-5.2,5.2c-0.4,0.4-0.4,1,0,1.4c0.4,0.4,1,0.4,1.4,0l6.5-6.5L8.7,7L8.5,6.8 L2,0.3C1.6-0.1,1-0.1,0.6,0.3z"></path>
                          </g>
                        </svg>
                        <span>Next</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default SearchLandingPage;
