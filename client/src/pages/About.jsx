import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>Về Sneaker Hub</h1>
          <p>Điểm đến lý tưởng cho những người đam mê giày thể thao - Nâng niu từng bước chân của bạn.</p>
        </div>
      </div>
      
      <div className="about-content">
        <section className="about-section mission-vision">
          <div className="card-glass">
            <div className="card-icon">👟</div>
            <h2>Tầm Nhìn</h2>
            <p>Trở thành hệ thống phân phối giày thể thao hàng đầu, mang lại những bộ sưu tập Sneaker độc quyền và xu hướng mới nhất để bạn luôn tự tin khẳng định phong cách.</p>
          </div>
          <div className="card-glass">
            <div className="card-icon">⭐</div>
            <h2>Sứ Mệnh</h2>
            <p>Cam kết cung cấp những đôi giày hiệu năng cao từ các thương hiệu đỉnh cao. Chúng tôi chú trọng trải nghiệm êm ái, bứt phá năng lượng giúp bạn chinh phục mọi giới hạn.</p>
          </div>
        </section>

        <section className="about-section why-choose">
          <h2>Vì Sao Chọn Mua Giày Tại Đây?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">🏅</span>
              <h3>Cam Kết Chính Hãng</h3>
              <p>100% giày được chọn lọc từ các thương hiệu uy tín toàn cầu. Uy tín và chất lượng mũi kim mũi chỉ là ưu tiên hàng đầu.</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📦</span>
              <h3>Đổi Size Trực Tuyến</h3>
              <p>Không sợ mang chật hay lỏng chân. Chính sách đổi size tận nhà linh hoạt, nhanh chóng và cực kỳ tiện lợi cho mọi đơn hàng.</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💡</span>
              <h3>Tư Vấn Chuẩn Form</h3>
              <p>Đội ngũ nhân viên am hiểu form giày, đệm khí, và bề mặt đế luôn sẵn sàng hỗ trợ tìm ra đôi giày sinh ra dành cho chính bạn.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
