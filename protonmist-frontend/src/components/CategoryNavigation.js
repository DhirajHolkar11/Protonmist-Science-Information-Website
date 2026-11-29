
'use client';

import React from 'react';
import '../styles/CategoryNavigation.css';

export const DEFAULT_CATEGORIES = [
  'Physics',
  'Technology',
  'Chemistry',
  'Biology',
  'Astronomy',
  'Mathematics',
  'Engineering',
  'How It Works'
];

export default function CategoryNavigation({
  selectedCategory = 'Physics',
  onCategoryChange,
  categories = DEFAULT_CATEGORIES,
}) {
  return (
    <nav className="category-navigation" aria-label="Science categories">
      <div className="category-navigation-container">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-navigation-item ${
              selectedCategory === category ? 'active' : ''
            }`}
            onClick={() => onCategoryChange?.(category)}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
}
