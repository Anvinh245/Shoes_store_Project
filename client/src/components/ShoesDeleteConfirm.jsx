import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ShoesDeleteConfirm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product does not exist');
        return res.json();
      })
      .then(data => {
        if (!data || Object.keys(data).length === 0) {
          setError(true);
        } else {
          // Normalize tags to string
          if (Array.isArray(data.tags)) {
            data.tagsStr = data.tags.join(', ');
          } else {
            data.tagsStr = data.tags || '';
          }
          setProduct(data);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setIsLoading(false);
      });
  }, [id]);

  const handleConfirmDelete = () => {
    if (window.confirm(`Xác nhận xóa: ${product?.name} khỏi cơ sở dữ liệu?`)) {
      fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' })
        .then(() => {
          alert("✅ Đã xóa sản phẩm khỏi hệ thống thành công!");
          navigate('/admin/delete');
        });
    }
  };

  if (isLoading) return <div className="admin-edit-page" style={{ textAlign: 'center', paddingTop: '100px' }}>Đang tìm thông tin giày...</div>;

  if (error || !product) {
    return (
      <div className="admin-edit-page">
        <div className="admin-header-card" style={{ color: '#f5365c' }}>
          <h2>❌ Không tìm thấy sản phẩm!</h2>
          <p>Có thể ID <strong>{id}</strong> này đã bị xóa hoặc hệ thống đang lỗi.</p>
          <button onClick={() => navigate(-1)} className="btn-quick-edit" style={{ marginTop: '20px' }}>Quay Lại</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-edit-page">
      <div className="admin-header" style={{ marginBottom: '30px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: '#4facfe', fontWeight: 'bold', cursor: 'pointer', marginBottom: '10px', fontSize: '1rem' }}>
          ← Quay lại danh sách xóa
        </button>
        <h2 style={{ color: '#f5365c', fontSize: '2rem', marginBottom: '8px' }}>⚠️ XÁC NHẬN XÓA: {product.name}</h2>
        <p style={{ color: '#6c757d', fontSize: '1.05rem' }}>Kiểm tra lại toàn bộ thông tin bên dưới. Hành động này KHÔNG THỂ KHÔI PHỤC!</p>
      </div>

      <div className="admin-dashboard-layout">

        <div className="admin-card">
          <h3 className="card-title">Data to Delete</h3>

          <div className="form-grid">
            <div className="form-group form-group-full">
              <label>Tên sản phẩm</label>
              <input type="text" className="form-input" value={product.name || ''} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group">
              <label>Giá tiền (VNĐ)</label>
              <input type="text" className="form-input" value={product.price?.toLocaleString() || ''} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group">
              <label>Danh mục</label>
              <input type="text" className="form-input" value={product.category || ''} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group form-group-full">
              <label>Thương hiệu</label>
              <input type="text" className="form-input" value={product.brand || '---'} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group">
              <label>Chất liệu</label>
              <input type="text" className="form-input" value={product.technicalSpecs?.material || '---'} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group">
              <label>Xuất xứ</label>
              <input type="text" className="form-input" value={product.technicalSpecs?.origin || '---'} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group form-group-full">
              <label>Nhãn dán (Tags)</label>
              <input type="text" className="form-input" value={product.tagsStr || '---'} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }} />
            </div>

            <div className="form-group form-group-full">
              <label>Miêu tả chi tiết</label>
              <textarea className="form-input" rows="3" value={product.description || '---'} disabled style={{ background: '#f8fafc', cursor: 'not-allowed', color: '#64748b', borderColor: '#e2e8f0' }}></textarea>
            </div>
          </div>
        </div>

        <div className="admin-card" style={{ height: 'fit-content' }}>
          <h3 className="card-title">Product Image</h3>

          <div className="image-preview-wrapper" style={{ background: '#f8fafc', border: '1px solid #e1e5eb', marginTop: '0', padding: '15px' }}>
            <img
              src={product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/300?text=No+Image'}
              alt={product.name}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px' }}>
            <button onClick={handleConfirmDelete} className="btn-search-action" style={{ background: 'linear-gradient(135deg, #f5365c 0%, #f56036 100%)', boxShadow: '0 4px 15px rgba(245, 54, 92, 0.3)', padding: '16px', width: '100%', borderRadius: '10px', fontSize: '1.05rem' }}>
              ❌ ĐỒNG Ý XÓA
            </button>

            <button onClick={() => navigate(-1)} className="btn-quick-edit" style={{ width: '100%', padding: '16px', borderRadius: '10px', textAlign: 'center', fontSize: '1.05rem', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#64748b' }}>
              Hủy Bỏ / Quay Lại
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ShoesDeleteConfirm;