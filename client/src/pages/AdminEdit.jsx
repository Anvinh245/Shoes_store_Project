import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSearchBox from '../components/AdminSearchBox';
import './AdminEdit.css';

function AdminEdit() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Load danh sách lên
  useEffect(() => {
    fetch('http://localhost:5000/ShoesList/json')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="admin-edit-page">

      <div className="admin-header-card">
        <h2>✏️ CHỌN SẢN PHẨM CẦN SỬA</h2>
        <p>Nhập mã ID sản phẩm vào ô dưới đây để tiến hành chỉnh sửa thông tin.</p>

        <AdminSearchBox />
      </div>

      <div className="admin-helper-table">
        <h3>📋 Danh sách Sản phẩm</h3>
        <table className="helper-table">
          <thead>
            <tr>
              <th>HÌNH ẢNH</th>
              <th>TÊN SẢN PHẨM</th>
              <th>THAO TÁC NHANH</th>
            </tr>
          </thead>
          <tbody>
            {products.map(item => (
              <tr key={item._id}>
                <td>
                  <img
                    src={`http://localhost:5000${item.image}`}
                    alt={item.name}
                    className="mini-img"
                  />
                </td>
                <td style={{ fontWeight: 'bold' }}>{item.name}</td>
                <td>
                  <button
                    className="btn-quick-edit"
                    onClick={() => navigate(`/admin/edit/${item._id}`)}
                  >
                    Sửa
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

export default AdminEdit;