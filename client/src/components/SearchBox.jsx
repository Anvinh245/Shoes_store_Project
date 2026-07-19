import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBox.css';

function SearchBox() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const wrapperRef = useRef(null);


  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!keyword.trim()) {
      setSuggestions([]);
      return;
    }

    const timerId = setTimeout(() => {
      setIsLoading(true);
      fetch(`http://localhost:5000/products/search/keyword?value=${encodeURIComponent(keyword.trim())}`)
        .then(res => res.json())
        .then(data => {
          setSuggestions(data.slice(0, 5));
          setIsLoading(false);
        })
        .catch(err => {
          console.error(err);
          setIsLoading(false);
        });
    }, 400);

    return () => clearTimeout(timerId);
  }, [keyword]);

  const handleSearch = (e) => {
    e.preventDefault();
    const searchValue = keyword.trim();
    if (!searchValue) return;

    setIsFocused(false);
    navigate(`/products/search/keyword?value=${encodeURIComponent(searchValue)}`);
    setKeyword("");
  };

  const handleSuggestionClick = (shoeId) => {
    setIsFocused(false);
    setKeyword("");
    navigate(`/products/${shoeId}`);
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          className="search-input-field"
          placeholder="Tìm tên, chất liệu, xuất xứ..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setIsFocused(true)}
        />
        <button
          type="submit"
          className="search-submit-btn"
        >
          SEARCH
        </button>
      </form>

      {isFocused && keyword.trim() && (
        <div className="search-suggestions">
          {isLoading ? (
            <div className="search-loading-text">⏳ Đang tìm kiếm...</div>
          ) : suggestions.length > 0 ? (
            suggestions.map(item => (
              <div
                key={item._id}
                className="search-suggestion-item"
                onClick={() => handleSuggestionClick(item._id)}
              >
                <img
                  src={`http://localhost:5000${item.image}`}
                  alt={item.name}
                  className="search-suggestion-img"
                />
                <div className="search-suggestion-info">
                  <span className="search-suggestion-name">{item.name}</span>
                  <span className="search-suggestion-price">{item.price?.toLocaleString()}đ</span>
                </div>
              </div>
            ))
          ) : (
            <div className="search-loading-text">🚫 Không có sản phẩm nào khớp</div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;