import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminSearchBox.css';

function AdminSearchBox() {
  const [searchId, setSearchId] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!searchId) {
      alert("Vui lòng nhập ID sản phẩm!");
      return;
    }
    navigate(`/admin/edit/${searchId}`);
  };

  return (
    <div className="search-box-wrapper">
      <input
        type="text"
        className="search-input-box"
        placeholder="Nhập mã _id cần sửa..."
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />
      <button
        className="btn-search-action"
        onClick={handleSearch}
      >
        TÌM ĐỂ SỬA
      </button>
    </div>
  );
}

export default AdminSearchBox;