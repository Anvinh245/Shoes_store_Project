import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ShoesList from '../components/ShoesList';
import './ProductsPage.css';

function ProductsPage({ lengthRange, setLengthRange }) {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'All Products';
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 12;

  const currentRange = lengthRange || '24-30';
  const [minLen, maxLen] = currentRange.split('-').map(Number);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const getTitle = () => {
    if (!categoryFilter || categoryFilter === 'All Products') return 'ALL PRODUCTS';
    return categoryFilter.toUpperCase();
  };

  return (
    <div className="products-page-container">
      <div className="products-banner">
        <h1 className="banner-title">{getTitle()}</h1>
      </div>
      <div style={{ padding: '0 40px' }}>
        <ShoesList
          category={categoryFilter}
          minLen={minLen}
          maxLen={maxLen}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          setTotalItems={setTotalItems}
        />
      </div>
      {totalPages > 1 && (
        <div className="pagination-container">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`page-btn ${page === currentPage ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage(page);
                window.scrollTo({ top: 350, behavior: 'smooth' });
              }}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsPage;