


'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

import '../styles/Navbar.css';

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();


  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchQuery.trim() !== '') {
      closeSidebar();

      router.push(
        `/search/${encodeURIComponent(searchQuery.trim())}`
      );
    }
  };

  

  return (
    <>
      <nav className="navbar">

        <div className="navbar__logo navbar-item">
          <Link href="/">
            <img
              src="/protonmist-logo.png"
              alt="ProtonMist"
              className="navbar-large-logo"
            />

            <img
              src="/protonmist-icon.png"
              alt="ProtonMist"
              className="navbar-small-logo"
            />
          </Link>
        </div>

        <div className="navbar__search navbar-item">
          <form onSubmit={handleSearch} style={{ display: 'flex' }}>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button type="submit">
              <img src="/search.svg" alt="Search" />
            </button>
          </form>
        </div>

        <button
          type="button"
          className="navbar__menu-icon"
          onClick={toggleSidebar}
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
        >
          <img src="/menu-icon.svg" alt="" />
        </button>

      </nav>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>

        <button
          type="button"
          className="sidebar__close-icon"
          onClick={closeSidebar}
          aria-label="Close menu"
        >
          <img src="/close-icon.svg" alt="" />
        </button>

        <Link href="/blogs" onClick={closeSidebar}>
          Blogs
        </Link>

        

      </aside>

      {sidebarOpen && (
        <div
          className="sidebar__overlay"
          onClick={closeSidebar}
        />
      )}

    </>
  );
}
