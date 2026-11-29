import "./App.css";
import { useState, useEffect, useRef } from "react";

const MIN_CHARS = 2;
const DEBOUNCE_MS = 300;

export default function App() {
  const [input, setInput] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Debounce + API fetching
  useEffect(() => {
    const query = input.trim();

    if (query.length < MIN_CHARS) {
      setRecipes([]);
      setIsOpen(false);
      setIsLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recipes");
        }

        const data = await response.json();

        setRecipes(data.recipes ?? []);
        setIsOpen(true);
        setHighlightedIndex(-1);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong. Please try again.");
          setRecipes([]);
          setIsOpen(true);
        }
      } finally {
        // Only the current request can update loading state
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [input]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Select a recipe
  function handleSelect(recipe) {
    setInput(recipe.name);
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }

  // Clear input
  function handleClear() {
    setInput("");
    setRecipes([]);
    setIsOpen(false);
    setError(null);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }

  // Keyboard navigation
  function handleKeyDown(e) {
    if (e.key === "Escape") {
      setIsOpen(false);
      setHighlightedIndex(-1);
      return;
    }

    if (!isOpen || recipes.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();

      setHighlightedIndex((prev) => (prev < recipes.length - 1 ? prev + 1 : 0));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();

      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : recipes.length - 1));
    }

    if (e.key === "Enter" && highlightedIndex >= 0) {
      e.preventDefault();
      handleSelect(recipes[highlightedIndex]);
    }
  }

  return (
    <div className="page">
      <div className="heading">Autocomplete Typeahead</div>

      <div className="search-shell" ref={containerRef}>
        <div className="input-row">
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search recipes..."
            value={input}
            autoComplete="off"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls="recipe-listbox"
            aria-autocomplete="list"
            onChange={(e) => {
              setInput(e.target.value);
              setHighlightedIndex(-1);
            }}
            onFocus={() => {
              if (input.trim().length >= MIN_CHARS) {
                setIsOpen(true);
              }
            }}
            onKeyDown={handleKeyDown}
          />

          {input.length > 0 && (
            <button
              type="button"
              className="clear-btn"
              onClick={handleClear}
              aria-label="Clear"
            >
              ✕
            </button>
          )}
        </div>

        {isOpen && (
          <ul id="recipe-listbox" className="dropdown" role="listbox">
            {isLoading && <li className="status-row">Loading...</li>}

            {!isLoading && error && (
              <li className="status-row error">{error}</li>
            )}

            {!isLoading && !error && recipes.length === 0 && (
              <li className="status-row">No recipes found</li>
            )}

            {!isLoading &&
              !error &&
              recipes.map((recipe, index) => (
                <li
                  key={recipe.id}
                  id={`recipe-option-${recipe.id}`}
                  role="option"
                  aria-selected={index === highlightedIndex}
                  className={`option ${
                    index === highlightedIndex ? "active" : ""
                  }`}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(recipe)}
                >
                  {recipe.name}
                </li>
              ))}
          </ul>
        )}
      </div>

      <p className="hint">
        Type 2+ characters · ↑↓ to navigate · Enter to select · Esc to close
      </p>
    </div>
  );
}
