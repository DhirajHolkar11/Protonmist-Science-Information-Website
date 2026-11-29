

'use client';

import Banner from '@/components/Banner.js';
import CategoryNavigation from '@/components/CategoryNavigation.js';
import BlogListing from '@/components/BlogListing.js';
import { useCategory } from '@/components/CategoryContext';

export default function Page() {
  const { selectedCategory, setSelectedCategory } = useCategory();

  return (
    <>
      <CategoryNavigation
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <Banner />

      <BlogListing
        selectedCategory={selectedCategory}
      />
    </>
  );
}
