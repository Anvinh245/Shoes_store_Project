import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ShoesDetail.css';

function ShoesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/ShoesList/json`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(item => String(item._id) === String(id) || String(item.id) === String(id));
        setProduct(found);
      })
      .catch(err => console.error("Lỗi fetch chi tiết:", err));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item._id === product._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
    alert(`Đã thêm ${product.name} vào giỏ hàng rồi nhé An! 👟`);
  };

  if (!product) return <div className="loading-text">Đang tải thông tin sản phẩm...</div>;

  return (
    <div className="detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <span>←</span> QUAY LẠI
      </button>

      <div className="detail-content">
        <div className="detail-image-wrapper">
          <img
            src={`http://localhost:5000${product.image}`}
            alt={product.name}
            className="product-img-detail"
          />
        </div>

        <div className="detail-info-wrapper">
          <span className="brand-category">
            {product.brand} • {product.category}
          </span>

          <h1 className="product-name-title">{product.name}</h1>

          <div className="tags-list">
            {product.tags?.map(tag => (
              <span key={tag} className="tag-item">#{tag.toUpperCase()}</span>
            ))}
          </div>

          <p className="product-price-detail">
            {product.price?.toLocaleString()}đ
          </p>

          <p className="product-desc">{product.description}</p>

          <div className="specs-section">
            <h4>Thông số kỹ thuật:</h4>
            <div className="specs-grid">
              <div className="spec-box">
                <div className="spec-label">Chất liệu</div>
                <div className="spec-value">{product.technicalSpecs?.material}</div>
              </div>
              <div className="spec-box">
                <div className="spec-label">Xuất xứ</div>
                <div className="spec-value">{product.technicalSpecs?.origin}</div>
              </div>
            </div>
          </div>
          <button className="btn-add-cart" onClick={handleAddToCart}>
            THÊM VÀO GIỎ HÀNG
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShoesDetail;