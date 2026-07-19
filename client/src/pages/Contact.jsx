import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="contact-container">
      <h2 className="contact-title">📞 LIÊN HỆ VỚI CHÚNG TÔI</h2>

      <div className="contact-layout">
        <div className="contact-card info-section">
          <h3>Thông tin cửa hàng</h3>
          <p>📍 Địa chỉ: 45 Nguyễn Khắc Nhu, Quận 1, TP.HCM</p>
          <p>📧 Email: support@sportstore.com</p>
          <p>📱 Hotline: 1900 1234</p>
          <div className="map-wrapper">
            <img src="http://localhost:5000/images/map.png" alt="Map" className="map-img" />
          </div>
        </div>

        <div className="contact-card form-section">
          <h3>Gửi tin nhắn cho chúng tôi</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Họ và tên"
              className="contact-input"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email của bạn"
              className="contact-input"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Nội dung cần hỗ trợ..."
              rows="5"
              className="contact-textarea"
              required
            ></textarea>
            <button
              type="submit"
              className="btn-send-contact"
              disabled={status === 'loading'}
              style={{
                backgroundColor: status === 'success' ? '#2ecc71' : '',
                borderColor: status === 'success' ? '#27ae60' : '',
                cursor: status === 'loading' ? 'wait' : 'pointer',
                opacity: status === 'loading' ? 0.7 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              {status === 'loading' ? 'ĐANG GỬI...' : status === 'success' ? 'ĐÃ GỬI THÀNH CÔNG ✔' : 'GỬI TIN NHẮN'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;