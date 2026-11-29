
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { client } from '../../sanity.js';
import '../styles/blogs-page.css';

export default function BlogListing({
  selectedCategory = 'Physics',
  showAll = false,
}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 10;

  // Fetch articles from Sanity
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const standardPosts = await client.fetch(`
          *[_type == "topic"] | order(_createdAt desc) {
            _id,
            title,
            slug,
            category,
            "image": mainImage.asset->url,
            intro
          }
        `);

        const allPosts = standardPosts.map(post => ({
          id: post._id,
          type: 'standard',
          title: post.title,
          slug: post.slug?.current || '',
          image: post.image,
          intro: post.intro,
          category: post.category || '',
        }));

        setPosts(allPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Filter articles according to selected category
  const filteredPosts = showAll
    ? posts
    : posts.filter(
        post =>
          post.category.toLowerCase() === selectedCategory.toLowerCase()
      );

  // Reset pagination whenever category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, showAll]);

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  const currentPosts = filteredPosts.slice(
    indexOfFirstPost,
    indexOfLastPost
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return (
      <div className="blogs-page-loading">
        Loading Posts...
      </div>
    );
  }

  if (!filteredPosts.length) {
    return (
      <div className="blogs-page-loading">
        No Posts Found.
      </div>
    );
  }

  return (
    <div className="blogs-container">

      {currentPosts.map(post => (

        <div key={post.id} className="blogs-container-postcard">

          <div className="search-page-item1">

            <Link
              href={`/blog-standard-post/${post.slug}`}
              className="blogs-link"
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="blogs-image"
                />
              )}
            </Link>

          </div>

          <div className="search-page-item2">

            <Link
              href={`/blog-standard-post/${post.slug}`}
              className="blogs-link"
            >
              <div className="blogs-title">
                {post.title}
              </div>
            </Link>

            <p className="blogs-description">
              {post.intro?.length > 100
                ? post.intro.slice(0, 100) + '...'
                : post.intro}
            </p>

          </div>

        </div>

      ))}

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

    </div>
  );
}
