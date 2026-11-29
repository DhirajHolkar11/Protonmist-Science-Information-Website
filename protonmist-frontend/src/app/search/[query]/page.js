
'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { client } from '../../../../sanity.js';
import '../../../styles/search.css';

function SearchContent() {
  const params = useParams();

  const query = params?.query;

  const decodedQuery = Array.isArray(query)
    ? decodeURIComponent(query[0] || '').toLowerCase()
    : decodeURIComponent(query || '').toLowerCase();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const resultsPerPage = 10;

  useEffect(() => {
    if (!decodedQuery) {
      setResults([]);
      setLoading(false);
      return;
    }

    let isActive = true;

    const fetchResults = async () => {
      setLoading(true);

      try {
        const fetchedResults = await client.fetch(
          `
          *[
            _type == "topic" &&
            (
              $query in tags ||
              title match $searchTerm ||
              intro match $searchTerm
            )
          ] | order(_createdAt desc) {
            _id,
            title,
            "slug": slug.current,
            "image": mainImage.asset->url,
            intro,
            category
          }
          `,
          {
            query: decodedQuery,
            searchTerm: `*${decodedQuery}*`,
          }
        );

        if (isActive) {
          setResults(fetchedResults || []);
          setCurrentPage(1);
        }
      } catch (error) {
        console.error('Error fetching search results:', error);

        if (isActive) {
          setResults([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      isActive = false;
    };
  }, [decodedQuery]);

  // Generate article URL using the new category/slug structure
  const getDetailsLink = (item) => {
    if (!item.category || !item.slug) {
      return '/blogs';
    }

    return `/${item.category.toLowerCase()}/${item.slug}`;
  };

  const totalPages = Math.ceil(results.length / resultsPerPage);

  const indexOfLast = currentPage * resultsPerPage;
  const indexOfFirst = indexOfLast - resultsPerPage;

  const currentResults = results.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="search-container">
      <div className="search-results-container">

        {loading ? (
          <p className="search-loading">Searching...</p>
        ) : currentResults.length > 0 ? (
          <>
            {currentResults
              .filter((item) => item.slug && item.category)
              .map((item) => (
                <Link
                  key={item._id}
                  href={getDetailsLink(item)}
                  className="search-result-item"
                >
                  <div className="search-result-image-container">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="search-square-image"
                      />
                    )}
                  </div>

                  <div className="search-result-content">
                    <div className="search-result-title">
                      {item.title}
                    </div>

                    {item.intro && (
                      <p className="search-result-description">
                        {item.intro.length > 150
                          ? item.intro.slice(0, 150) + '...'
                          : item.intro}
                      </p>
                    )}
                  </div>
                </Link>
              ))}

            {totalPages > 1 && (
              <div className="pagination-buttons">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`page-button ${
                      currentPage === i + 1 ? 'active' : ''
                    }`}
                    onClick={() => handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="search-no-results">
            No results found.
          </p>
        )}

      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="search-loading">
          Searching...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
