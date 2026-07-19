import React from 'react';
import './Categories.css';

function Categories() {
  const categories = [
    { id: 1, name: "Bóng Đá", icon: "⚽", count: "120 sản phẩm", color: "#e67e22" },
    { id: 2, name: "Chạy Bộ", icon: "🏃‍♂️", count: "85 sản phẩm", color: "#2ecc71" },
    { id: 3, name: "Cầu Lông", icon: "🏸", count: "40 sản phẩm", color: "#3498db" },
    { id: 4, name: "Phụ Kiện", icon: "🎒", count: "200 sản phẩm", color: "#9b59b6" }
  ];

  return (
    <div className="categories-container">
      <h2 className="categories-title"> KHÁM PHÁ DANH MỤC</h2>
      <div className="categories-grid">
        {categories.map(cat => (
          <div
            key={cat.id}
            className="category-card"
            style={{ borderTop: `5px solid ${cat.color}` }}>
            <div className="category-icon">{cat.icon}</div>
            <h3 className="category-name">{cat.name}</h3>
            <p className="category-count">{cat.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;