import React, { useState, useEffect, useRef } from 'react';
import styles from './Autocomplete.module.css';

interface AutocompleteOption {
  id: number;
  name: string;
}

interface AutocompleteProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSelect?: (option: AutocompleteOption) => void;
  onCreateNew?: (name: string) => Promise<AutocompleteOption>;
  searchFunction: (query: string) => Promise<AutocompleteOption[]>;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

export const Autocomplete: React.FC<AutocompleteProps> = ({
  label,
  value,
  onChange,
  onSelect,
  onCreateNew,
  searchFunction,
  error,
  required = false,
  placeholder = 'Escribe para buscar...',
}) => {
  const [options, setOptions] = useState<AutocompleteOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setOptions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const results = await searchFunction(query);
      setOptions(results);
      setIsOpen(true);
    } catch (error) {
      console.error('Error searching:', error);
      setOptions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);

    // Debounce
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      performSearch(newValue);
    }, 300);
  };

  const handleSelect = (option: AutocompleteOption) => {
    onChange(option.name);
    if (onSelect) {
      onSelect(option);
    }
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleCreateNew = async () => {
    if (!onCreateNew || !value.trim()) return;

    try {
      setIsLoading(true);
      const newOption = await onCreateNew(value);
      handleSelect(newOption);
    } catch (error) {
      console.error('Error creating new option:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && options.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && options[highlightedIndex]) {
          handleSelect(options[highlightedIndex]);
        } else if (onCreateNew && value.trim() && !options.find((o) => o.name === value)) {
          handleCreateNew();
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  const inputId = `autocomplete-${label.toLowerCase().replace(/\s+/g, '-')}`;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={styles.container} ref={containerRef}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
        {required && <span className={styles.required}> *</span>}
      </label>
      <div className={styles.inputWrapper}>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (value.trim()) {
              performSearch(value);
            }
          }}
          className={`${styles.input} ${error ? styles.error : ''}`}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={errorId}
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={`${inputId}-listbox`}
        />
        {isLoading && <span className={styles.loader}>Buscando...</span>}
      </div>
      {isOpen && (options.length > 0 || (onCreateNew && value.trim())) && (
        <ul
          id={`${inputId}-listbox`}
          className={styles.optionsList}
          role="listbox"
        >
          {options.map((option, index) => (
            <li
              key={option.id}
              className={`${styles.option} ${
                index === highlightedIndex ? styles.highlighted : ''
              }`}
              onClick={() => handleSelect(option)}
              role="option"
              aria-selected={index === highlightedIndex}
            >
              {option.name}
            </li>
          ))}
          {onCreateNew &&
            value.trim() &&
            !options.find((o) => o.name.toLowerCase() === value.toLowerCase()) && (
              <li
                className={`${styles.option} ${styles.createOption}`}
                onClick={handleCreateNew}
                role="option"
              >
                + Crear "{value}"
              </li>
            )}
        </ul>
      )}
      {error && (
        <span id={errorId} className={styles.errorMessage} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

