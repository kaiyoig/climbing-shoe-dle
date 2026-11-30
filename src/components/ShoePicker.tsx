import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { Shoe } from "../Shoe";

const keyOf = (s: Shoe) => `${s.brand}|${s.name}`;

export function ShoePicker({
  shoes,
  guessed,
  onPick,
  autoFocus = false,
}: {
  shoes: Shoe[];
  guessed: Shoe[];
  onPick: (shoe: Shoe) => void;
  autoFocus?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const options = useMemo(() => {
    const taken = new Set(guessed.map(keyOf));
    const q = query.trim().toLowerCase();
    return shoes
      .filter((s) => !taken.has(keyOf(s)))
      .filter((s) => !q || `${s.brand} ${s.name}`.toLowerCase().includes(q))
      .sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  }, [shoes, guessed, query]);

  const pick = (shoe: Shoe) => {
    onPick(shoe);
    setQuery("");
    setActive(0);
    setOpen(false);
    inputRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const shoe = options[active];
      if (open && shoe) pick(shoe);
      else setOpen(true);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && options.length > 0;
  const activeId = showList ? `${listId}-${active}` : undefined;

  return (
    <div className="relative">
      <label htmlFor={`${listId}-input`} className="mb-1.5 block text-sm font-semibold">
        Pick a shoe to guess
      </label>
      <input
        ref={inputRef}
        id={`${listId}-input`}
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        autoComplete="off"
        autoFocus={autoFocus}
        spellCheck={false}
        placeholder="Search by brand or model"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className="sticker w-full border-2 border-ink px-4 py-3 text-lg font-semibold placeholder:font-normal placeholder:text-ink-soft focus-visible:outline-offset-0"
      />

      {open && options.length === 0 && (
        <p className="sticker absolute inset-x-0 top-full z-10 mt-1 border-2 border-ink px-4 py-3 text-base">
          {query
            ? `No shoe matches “${query}”. Try the brand name.`
            : "You’ve guessed every shoe on the shelf."}
        </p>
      )}

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Shoes"
          className="sticker absolute inset-x-0 top-full z-10 mt-1 max-h-80 overflow-y-auto border-2 border-ink py-1"
        >
          {options.map((s, i) => (
            <li
              key={keyOf(s)}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              // mousedown, not click, so the pick lands before the input blurs
              onMouseDown={(e) => {
                e.preventDefault();
                pick(s);
              }}
              onMouseMove={() => setActive(i)}
              className={`flex cursor-pointer items-baseline gap-2 px-4 py-2 ${
                i === active ? "bg-kraft/45" : ""
              }`}
            >
              <span className="text-base font-bold">{s.name}</span>
              <span className="text-sm text-ink-soft">{s.brand}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
