"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "../css/languageSelect.module.css";

// 지원 언어 목록. 언어를 추가할 때는 여기에 한 줄만 추가하면 된다.
// - code:   locale 값 (Header의 locale prop과 동일)
// - label:  드롭다운에 보이는 이름 (항상 그 언어 자체로 표기)
// - prefix: URL 접두사. 기본 언어(ko)는 접두사 없음.
// - caption: 현재 언어가 이 언어일 때 버튼 앞에 붙는 "언어" 문구
export const LOCALES = [
  { code: "ko", label: "한국어", prefix: "", caption: "언어" },
  { code: "en", label: "English", prefix: "/en", caption: "Language" },
];

// 현재 경로에서 언어 접두사를 떼어낸 "기본 경로"를 구한다.
function stripLocalePrefix(pathname) {
  for (const { prefix } of LOCALES) {
    if (!prefix) continue;
    if (pathname === prefix) return "/";
    if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  }
  return pathname;
}

// 같은 페이지를 target 언어로 본 경로
function localeHref(target, pathname) {
  const base = stripLocalePrefix(pathname || "/");
  if (!target.prefix) return base;
  return base === "/" ? target.prefix : `${target.prefix}${base}`;
}

function GlobeIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-2.95a15.7 15.7 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.07 16Zm2.95-8H5.07a7.99 7.99 0 0 1 4.33-3.56A15.7 15.7 0 0 0 8.02 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.26 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38Z"
      />
    </svg>
  );
}

// "언어: 한국어 ▾" 형태의 버튼 + 클릭 시 언어 목록 드롭다운.
// align: 드롭다운을 버튼의 어느 쪽 끝에 맞출지 ("right" = 데스크톱 헤더 우측, "left" = 햄버거 메뉴)
function LanguageSelect({ locale, pathname, align = "right", className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current = LOCALES.find((l) => l.code === locale) || LOCALES[0];

  // 바깥 클릭 / Esc 로 닫기
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // 페이지가 바뀌면 닫기
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div ref={rootRef} className={`${styles.LanguageSelect} ${className || ""}`}>
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <GlobeIcon />
        <span className={styles.caption}>{current.caption}:</span>
        <span className={styles.current}>{current.label}</span>
        <svg className={styles.chevron} viewBox="0 0 8 8" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.98 1.77a.6.6 0 0 1 .84 0 .6.6 0 0 1 0 .85L4 6.4 .18 2.62a.6.6 0 0 1 0-.85.6.6 0 0 1 .84 0L4 4.72l2.98-2.95Z"
          />
        </svg>
      </button>

      {open && (
        <ul
          className={`${styles.menu} ${align === "left" ? styles.alignLeft : styles.alignRight}`}
          role="listbox"
          aria-label={current.caption}
        >
          {LOCALES.map((l) => {
            const selected = l.code === current.code;
            return (
              <li key={l.code} role="option" aria-selected={selected}>
                <Link
                  className={`${styles.option} ${selected ? styles.optionSelected : ""}`}
                  href={localeHref(l, pathname)}
                  hrefLang={l.code}
                  lang={l.code}
                  onClick={() => setOpen(false)}
                >
                  <span>{l.label}</span>
                  {selected && (
                    <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="currentColor" d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17Z" />
                    </svg>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default LanguageSelect;
