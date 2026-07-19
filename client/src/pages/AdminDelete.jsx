import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminEdit.css';

function AdminDelete() {
  const [products, setProducts] = useState([]);
  const [searchId, setSearchId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/ShoesList/json')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleSearchBtn = () => {
    if (!searchId) {
      alert("Vui lòng nhập ID sản phẩm cần xóa!");
      return;
    }
    navigate(`/admin/delete/${searchId}`);
  };

  return (
    <div className="admin-edit-page">
      <div className="admin-header-card">
        <h2>🗑️ XÓA SẢN PHẨM KHỎI HỆ THỐNG</h2>
        <p>Nhập mã ID hoặc duyệt qua danh sách để xóa sản phẩm vĩnh viễn khỏi cửa hàng.</p>

        <div className="search-box-wrapper">
          <input
            type="text"
            placeholder="🔍 Nhập ID cần xóa..."
            className="search-input-box"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button onClick={handleSearchBtn} className="btn-search-action" style={{ background: 'linear-gradient(135deg, #f5365c 0%, #f56036 100%)', boxShadow: '0 4px 15px rgba(245, 54, 92, 0.3)' }}>
            TÌM VÀ XÓA
          </button>
        </div>
      </div>

      <div className="admin-helper-table">
        <h3>📋 Danh sách Sản phẩm Cửa hàng</h3>
        <table className="helper-table">
          <thead>
            <tr>
              <th>HÌNH ẢNH</th>
              <th>TÊN GIÀY</th>
              <th>GIÁ TIỀN (VNĐ)</th>
              <th>THAO TÁC</th>
            </tr>
          </thead>
          <tbody>
            {products.map(item => (
              <tr key={item._id}>
                <td><img src={`http://localhost:5000${item.image}`} alt={item.name} className="mini-img" /></td>
                <td style={{ fontWeight: '600' }}>{item.name}</td>
                <td style={{ color: '#f5365c', fontWeight: 'bold' }}>{item.price?.toLocaleString()}đ</td>
                <td>
                  <button
                    className="btn-quick-edit"
                    style={{ color: '#f5365c', borderColor: '#fdd', background: '#ffebee' }}
                    onClick={() => navigate(`/admin/delete/${item._id}`)}
                  >
                    ❌ Xóa ngay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDelete;