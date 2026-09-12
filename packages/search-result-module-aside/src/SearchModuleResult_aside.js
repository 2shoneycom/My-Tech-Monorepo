import styles from './css/search_module_result_aside.module.css';

// 이 컴포넌트는 상태를 갖지 않는다 — 검색어/필터 상태는 전부 SearchLandingPage가 들고
// 있고, 여긴 그 값을 그대로 그려주기만 하는 controlled 컴포넌트다.
function SearchResultsModule_aside({
  query = "",
  onQueryChange,
  suggestions = [],
  showSuggestions = false,
  onSuggestionSelect,
  onSearchFocus,
  onSearchBlur,
  categories = [],
  onCategoryToggle,
  tags = [],
  onTagToggle,
  appliedFilters = [],
  onRemoveFilter,
  onReset,
  isFiltersOpen = false,
  onToggleFilters,
}) {
  const hasActiveFilters = appliedFilters.length > 0;
  const collapsibleClassName = isFiltersOpen
    ? `${styles.SearchResultsModule_collapsible} ${styles.open}`
    : styles.SearchResultsModule_collapsible;

  return (
    <aside className={styles.SearchResultsModule_aside}>
      <div className={styles.SearchResultsModule_filter}>
        <div className={styles.SearchResultsModule_filter_header_wrapper}>
          <div className={styles.SearchResultsModule_filter_header}>
            <div className={styles.SearchResultsModule_filter_title}>
              Filters
            </div>
            {/* 데스크톱에선 항상 펼쳐져 있어서 이 버튼 자체가 안 보이고,
                모바일에서만 검색창+카테고리+태그 영역을 접었다 펼 수 있다 */}
            <button
              type="button"
              className={styles.SearchResultsModule_filters_toggle}
              onClick={onToggleFilters}
              aria-expanded={isFiltersOpen}
            >
              <span className={isFiltersOpen ? `${styles.FiltersToggle_icon} ${styles.open}` : styles.FiltersToggle_icon} aria-hidden="true" />
              <span className={styles.sr_only}>{isFiltersOpen ? "Hide filters" : "Show filters"}</span>
            </button>
            {hasActiveFilters && (
              <div className={styles.SearchResultsModule_applied}>
                <div className={styles.SearchResultsModule_applied_heading}>
                  Applied filters
                </div>
                <button type="button" className={styles.SearchResultsModule_applied_reset} onClick={onReset}>
                  Reset
                </button>
                <ul className={styles.SearchResultsModule_applied_list}>
                  {appliedFilters.map((filter) => (
                    <li className={styles.AppliedFilter} key={filter.key}>
                      <button
                        type="button"
                        className={styles.AppliedFilter_remove}
                        onClick={() => onRemoveFilter(filter.key)}
                        aria-label={`Remove filter: ${filter.label}`}
                      >
                        {filter.label}
                        <span aria-hidden="true">×</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className={collapsibleClassName}>
          <div className={styles.SearchResultsModule_aside_search}>
            <svg id="icon-magnify" viewBox="0 0 20 20">
              <g fill="none" fillRule="evenodd" transform="translate(1.667 1.667)">
                <circle cx="7.708" cy="7.708" r="5.208" stroke="currentColor" strokeWidth="1.5" transform="rotate(-45 7.708 7.708)"></circle>
                <path fill="currentColor" fillRule="nonzero" d="M11.243 11.244c.325-.325.853-.325 1.178 0l2.357 2.357c.326.326.326.853 0 1.179-.325.325-.853.325-1.178 0l-2.357-2.357c-.326-.326-.326-.853 0-1.179z"></path>
              </g>
            </svg>
            <input
              className={styles.SearchResultsModule_aisde_search_input}
              type="text"
              name="q"
              placeholder="Keyword search"
              aria-label="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onFocus={onSearchFocus}
              onBlur={onSearchBlur}
              autoComplete="off"
            />
            {query && (
              <div
                className={styles.SearchResultsModule_aside_search_clear}
                onClick={() => onQueryChange("")}
                role="button"
                aria-label="Clear search"
              >
                x
              </div>
            )}
            {showSuggestions && suggestions.length > 0 && (
              <ul className={styles.SearchSuggestions}>
                {suggestions.map((post) => (
                  <li key={post.id}>
                    {/* onMouseDown: input의 onBlur보다 먼저 발생해서 클릭이 씹히지 않는다 */}
                    <button
                      type="button"
                      className={styles.SearchSuggestions_item}
                      onMouseDown={() => onSuggestionSelect(post)}
                    >
                      {post.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={styles.SearchResultsModule_filter_content_wrapper}>
            <div className={styles.SearchResultsModule_filter_content}>
              <div className={styles.SearchFilter}>
                <div>
                  <div className={styles.SearchFilter_content}>
                    <div className={styles.SearchFilter_heading}>
                      <span>Category</span>
                    </div>
                    <ul className={styles.SearchFilter_items}>
                      {categories.map((category) => (
                        <li className={styles.SearchFilter_items_item} key={category.id}>
                          <div className={styles.SearchFilterInput}>
                            <div className={styles.CheckboxInput}>
                              <label className={styles.CheckboxInput_label}>
                                <input
                                  type="checkbox"
                                  checked={category.checked}
                                  onChange={() => onCategoryToggle(category.id)}
                                />
                                <span>{category.label}&nbsp;({category.count})</span>
                              </label>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className={styles.SearchFilter}>
                <div>
                  <div className={styles.SearchFilter_content}>
                    <div className={styles.SearchFilter_heading}>
                      <span>Tag</span>
                    </div>
                    <ul className={styles.SearchFilter_items}>
                      {tags.map((tag) => (
                        <li className={styles.SearchFilter_items_item} key={tag.label}>
                          <div className={styles.SearchFilterInput}>
                            <div className={styles.CheckboxInput}>
                              <label className={styles.CheckboxInput_label}>
                                <input
                                  type="checkbox"
                                  checked={tag.checked}
                                  onChange={() => onTagToggle(tag.label)}
                                />
                                <span>{tag.label}&nbsp;({tag.count})</span>
                              </label>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default SearchResultsModule_aside;
