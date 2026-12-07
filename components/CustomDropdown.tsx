"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface DropdownOption {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  id: string;
  name: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  labelId?: string;
  placeholder?: string;
  disabled?: boolean;
}

export default function CustomDropdown({
  id,
  name,
  value,
  options,
  onChange,
  labelId,
  placeholder = "Select",
  disabled = false,
}: CustomDropdownProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [highlighted, setHighlighted] = useState<number>(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.find((o) => o.value === value);
  const selectedIndex = options.findIndex((o) => o.value === value);

  const openMenu = useCallback(() => {
    setHighlighted(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }, [selectedIndex]);

  const closeMenu = useCallback(() => {
    setOpen(false);
    setHighlighted(-1);
  }, []);

  const choose = (idx: number) => {
    const opt = options[idx];
    if (!opt) return;
    onChange(opt.value);
    closeMenu();
    btnRef.current?.focus();
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, closeMenu]);

  // Keep highlighted row visible when using the keyboard
  useEffect(() => {
    if (!open || highlighted < 0) return;
    const el = document.getElementById(`${id}-opt-${highlighted}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, highlighted, id]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) return openMenu();
        setHighlighted((i) => (i + 1) % options.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) return openMenu();
        setHighlighted((i) => (i - 1 + options.length) % options.length);
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setHighlighted(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setHighlighted(options.length - 1);
        }
        break;
      case "Enter":
      case " ":
        if (open && highlighted >= 0) {
          e.preventDefault();
          choose(highlighted);
        }
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          closeMenu();
          btnRef.current?.focus();
        }
        break;
      case "Tab":
        if (open) closeMenu();
        break;
    }
  };

  return (
    <div className="custom-dropdown" ref={wrapRef} onKeyDown={onKeyDown}>
      <button
        ref={btnRef}
        id={id}
        type="button"
        className={`custom-dropdown-btn ${open ? "open" : ""}`}
        onClick={() => (open ? closeMenu() : openMenu())}
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-labelledby={labelId ? `${labelId} ${id}` : undefined}
        aria-activedescendant={
          open && highlighted >= 0 ? `${id}-opt-${highlighted}` : undefined
        }
      >
        <span className={selected ? "" : "placeholder"}>
          {selected ? selected.label : placeholder}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`custom-dropdown-chevron ${open ? "open" : ""}`}
          aria-hidden="true"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <input type="hidden" name={name} value={value} />

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-labelledby={labelId}
            className="custom-dropdown-menu"
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlighted;
              return (
                <li
                  key={opt.value || opt.label}
                  id={`${id}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  className={`custom-dropdown-item${isSelected ? " selected" : ""}${
                    isHighlighted ? " highlighted" : ""
                  }`}
                  onClick={() => choose(idx)}
                  onMouseEnter={() => setHighlighted(idx)}
                >
                  <span>{opt.label}</span>
                  {isSelected && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}