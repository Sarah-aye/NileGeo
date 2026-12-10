"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
// import { searchDictionary } from "@/app/actions/search";
import { searchDictionary } from "@/actions/search";

export default function SearchBar({ lang = "en" }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const containerRef = useRef(null);
  const isArabic = lang === "ar";
  const trimmedQuery = query.trim();

  // 1. Wait 3 seconds after typing stops before querying the server
  useEffect(() => {
    // Do not query if fewer than 3 letters
    if (trimmedQuery.length < 3) {
      setResults([]);
      setIsSearching(false);
      setHasSearched(false);
      return;
    }

    // While user is still typing, hide previous results & reset timer
    setHasSearched(false);
    setResults([]);

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await searchDictionary(trimmedQuery, lang);
        setResults(response?.results ?? []);
        setHasSearched(true);
        setIsOpen(true);
      } catch (err) {
        console.error("Search failed:", err);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 3000); // 3-second pause after typing stops

    return () => clearTimeout(timer);
  }, [trimmedQuery, lang]);

  // 2. Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      {/* Search Input & Button */}
      <div className="relative flex items-center">
        <input
          type="search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder={
            isArabic
              ? "ابحث (3 أحرف على الأقل)..."
              : "Search (min 3 letters)..."
          }
          aria-label={isArabic ? "بحث" : "Search"}
          aria-expanded={isOpen && trimmedQuery.length > 0}
          className="w-full rounded-full border border-emerald-700/40 bg-white/95 py-2 ps-4 pe-11 text-sm text-gray-900 placeholder:text-gray-500 focus:border-emerald-500 focus:outline-none"
        />

        <span
          aria-hidden="true"
          className="absolute end-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-800 text-white pointer-events-none"
        >
          {isSearching ? (
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          )}
        </span>
      </div>

      {/* Dropdown: Validation Hint, Loading State, or Server Results */}
      {isOpen && trimmedQuery.length > 0 && (
        <div
          role="listbox"
          className="absolute start-0 end-0 top-full mt-2 z-50 max-h-80 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg"
        >
          {trimmedQuery.length < 3 ? (
            <p className="px-4 py-3 text-xs text-gray-500">
              {isArabic
                ? "يرجى إدخال 3 أحرف على الأقل للبحث."
                : "Please enter at least 3 characters to search."}
            </p>
          ) : isSearching ? (
            <p className="px-4 py-3 text-xs text-emerald-700">
              {isArabic ? "جاري البحث..." : "Searching..."}
            </p>
          ) : hasSearched ? (
            results.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {results.map((item, idx) => (
                  <li key={`${item.href}-${idx}`}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setIsOpen(false);
                        setQuery("");
                      }}
                      className="flex flex-col px-4 py-2.5 hover:bg-emerald-50 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-900 line-clamp-1">
                        {item.title}
                      </span>
                      <span className="text-xs text-emerald-700 line-clamp-1">
                        {item.category} • {item.subtitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-3 text-sm text-gray-500">
                {isArabic
                  ? `لا توجد نتائج مطابقة لـ "${trimmedQuery}"`
                  : `No results found for "${trimmedQuery}"`}
              </p>
            )
          ) : null}
        </div>
      )}
    </div>
  );
}
