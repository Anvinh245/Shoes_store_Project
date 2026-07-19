import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ShoesEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({ technicalSpecs: {} });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data) {
          if (Array.isArray(data.tags)) {
            data.tagsStr = data.tags.join(', ');
          } else {
            data.tagsStr = data.tags || '';
          }
          if (!data.technicalSpecs) data.technicalSpecs = {};
          setProduct(data);
        }
      })
      .catch(err => console.error("Lỗi tìm sản phẩm:", err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSpecsChange = (e) => {
    setProduct({
      ...product,
      technicalSpecs: {
        ...product.technicalSpecs,
        [e.target.name]: e.target.value
      }
    });
  };

  const handleUpdate = () => {
    setLoading(true);
    const { tagsStr, ...submitData } = product;
    if (tagsStr) {
      submitData.tags = tagsStr.split(',').map(t => t.trim()).filter(t => t !== "");
    }

    fetch(`http://localhost:5000/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submitData)
    })
      .then(res => res.json())
      .then(() => {
        alert("✅ Cập nhật thay đổi thành công!");
        navigate('/admin/edit');
      })
      .catch(err => alert("Lỗi: " + err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div className="admin-add-container">
      <div className="admin-header">
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#4facfe', fontWeight: 'bold', cursor: 'pointer', marginBottom: '10px', fontSize: '1rem' }}>
          ← Quay lại danh sách
        </button>
        <h2>✏️ Cập nhật: {product.name || 'Đang tải...'}</h2>
        <p>Điều chỉnh thông tin và thông số của sản phẩm này.</p>
      </div>

      <div className="admin-dashboard-layout">

        <div className="admin-card">
          <h3 className="card-title">Edit Information</h3>

          <div className="form-grid">
            <div className="form-group form-group-full">
              <label>Tên sản phẩm</label>
              <input type="text" name="name" className="form-input" value={product.name || ''} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Giá tiền (VNĐ)</label>
              <input type="number" name="price" className="form-input" value={product.price || ''} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Danh mục</label>
              <select name="category" className="form-select" value={product.category || 'Football'} onChange={handleChange}>
                <option value="Football">Giày Đá Bóng</option>
                <option value="Running">Giày Chạy Bộ</option>
                <option value="Basketball">Giày Bóng Rổ</option>
                <option value="Badminton">Giày Cầu Lông</option>
                <option value="Tennis">Giày Tennis</option>
              </select>
            </div>

            <div className="form-group form-group-full">
              <label>Thương hiệu</label>
              <input type="text" name="brand" className="form-input" value={product.brand || ''} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Chất liệu</label>
              <input type="text" name="material" className="form-input" value={product.technicalSpecs?.material || ''} onChange={handleSpecsChange} />
            </div>

            <div className="form-group">
              <label>Xuất xứ</label>
              <input type="text" name="origin" className="form-input" value={product.technicalSpecs?.origin || ''} onChange={handleSpecsChange} />
            </div>

            <div className="form-group form-group-full">
              <label>Nhãn dán (Tags)</label>
              <input type="text" name="tagsStr" className="form-input" value={product.tagsStr || ''} onChange={handleChange} />
            </div>

            <div className="form-group form-group-full">
              <label>Miêu tả chi tiết</label>
              <textarea name="description" className="form-input" rows="4" value={product.description || ''} onChange={handleChange}></textarea>
            </div>
          </div>
        </div>

        <div className="admin-card" style={{ height: 'fit-content' }}>
          <h3 className="card-title">Original Image</h3>

          <div className="image-preview-wrapper" style={{ background: '#fafbfc', border: 'none', marginTop: '0' }}>
            <img
              src={product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/300?text=No+Image'}
              alt={product.name}
            />
            <p style={{ marginTop: '15px', color: '#888', fontSize: '0.9rem' }}>*Chức năng thay đổi hình ảnh chưa được hỗ trợ trên trang này.</p>
          </div>

          <button onClick={handleUpdate} className="btn-submit-add" disabled={loading} style={{ marginTop: '20px' }}>
            {loading ? '⏳ ĐANG LƯU DỮ LIỆU...' : 'LƯU THAY ĐỔI TRÊN HỆ THỐNG'}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ShoesEdit;