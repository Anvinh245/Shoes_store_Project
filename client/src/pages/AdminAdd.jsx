import React, { useState } from 'react';
import './AdminAdd.css';

function AdminAdd() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Football');
  const [brand, setBrand] = useState('');
  const [tags, setTags] = useState('');
  const [material, setMaterial] = useState('');
  const [origin, setOrigin] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!imageFile) {
      alert("⚠️ Vui lòng tải lên một hình ảnh minh họa cho sản phẩm!");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('price', price);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('brand', brand);
    formData.append('tags', tags);
    formData.append('material', material);
    formData.append('origin', origin);
    formData.append('imageFile', imageFile);

    fetch('http://localhost:5000/api/products', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        alert("✅ Thêm sản phẩm thành công!");
        setName(''); setPrice(''); setDescription('');
        setBrand(''); setTags(''); setMaterial(''); setOrigin('');
        setImageFile(null); setPreviewUrl(null);
      })
      .catch(err => alert("❌ Có lỗi xảy ra: " + err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div className="admin-add-container">
      <div className="admin-header">
        <h2>📦 Thêm Sản Phẩm Mới</h2>
        <p>Thêm thông tin giày và hình ảnh để đưa lên kệ hàng.</p>
      </div>

      <form onSubmit={handleSubmit} className="admin-dashboard-layout">

        <div className="admin-card">
          <h3 className="card-title">Thông Tin Cơ Bản</h3>

          <div className="form-grid">
            <div className="form-group form-group-full">
              <label>Tên sản phẩm *</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Vd: Nike Air Zoom Pegasus 39"
                required
              />
            </div>

            <div className="form-group">
              <label>Giá tiền (VNĐ) *</label>
              <input
                type="number"
                className="form-input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Vd: 2500000"
                required
              />
            </div>

            <div className="form-group">
              <label>Danh mục *</label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Football">Giày Đá Bóng</option>
                <option value="Running">Giày Chạy Bộ</option>
                <option value="Basketball">Giày Bóng Rổ</option>
                <option value="Badminton">Giày Cầu Lông</option>
                <option value="Tennis">Giày Tennis</option>
              </select>
            </div>

            <div className="form-group form-group-full">
              <label>Thương hiệu *</label>
              <input
                type="text"
                className="form-input"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Vd: Nike, Adidas, Puma..."
                required
              />
            </div>

            <div className="form-group">
              <label>Chất liệu</label>
              <input
                type="text"
                className="form-input"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder="Vd: Vải Mesh, Da tổng hợp..."
              />
            </div>

            <div className="form-group">
              <label>Xuất xứ</label>
              <input
                type="text"
                className="form-input"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Vd: Việt Nam, Trung Quốc, Mỹ..."
              />
            </div>

            <div className="form-group form-group-full">
              <label>Nhãn dán (Tags)</label>
              <input
                type="text"
                className="form-input"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Vd: hot, new, running (cách nhau bằng dấu phẩy)"
              />
            </div>

            <div className="form-group form-group-full">
              <label>Miêu tả chi tiết</label>
              <textarea
                className="form-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mô tả công nghệ đệm, chất liệu, thiết kế..."
              ></textarea>
            </div>
          </div>
        </div>

        <div className="admin-card">
          <h3 className="card-title">Hình Ảnh Sản Phẩm</h3>

          <div className="upload-area">
            <div className="upload-icon">☁️</div>
            <p className="upload-text">Nhấn để chọn hoặc kéo thả file ảnh vào đây</p>
            <p style={{ fontSize: '0.8rem', color: '#999' }}>Định dạng JPG, PNG, WEBP (Tối đa 5MB)</p>
            <input
              type="file"
              className="upload-input"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {previewUrl && (
            <div className="image-preview-wrapper">
              <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '10px' }}>Xem trước ảnh tải lên:</p>
              <img src={previewUrl} alt="Preview UI" />
            </div>
          )}

          <button type="submit" className="btn-submit-add" disabled={loading}>
            {loading ? '⏳ ĐANG TẢI LÊN...' : 'LƯU SẢN PHẨM'}
          </button>
        </div>

      </form>
    </div>
  );
}

export default AdminAdd;