import React, { useState, useEffect } from 'react';
import './Cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(savedCart);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = total > 2000000 || total === 0 ? 0 : 30000;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng của An đang trống, mua đồ đã nhé! 🛒");
      return;
    }

    const confirmPay = window.confirm(`Xác nhận thanh toán ${grandTotal.toLocaleString()}đ chứ An?`);

    if (confirmPay) {
      alert("🎉 CHÚC MỪNG BẠN! Thanh toán thành công. Đơn hàng đang được chuẩn bị!");

      setCartItems([]);
      localStorage.removeItem('cart');
    }
  };

  return (
    <div className="cart-page-container">
      <div className="cart-content-wrapper">

        <div className="cart-items-section">
          <h2 className="cart-title">🛒 GIỎ HÀNG</h2>
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Chưa có gì trong giỏ hết An ơi!</p>
            </div>
          ) : (
            <table className="cart-table">
              <thead>
                <tr>
                  <th>SẢN PHẨM</th>
                  <th>GIÁ</th>
                  <th>SL</th>
                  <th>TỔNG</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item._id}>
                    <td className="cart-item-info">
                      <img src={`http://localhost:5000${item.image}`} alt={item.name} className="cart-item-img" />
                      <div>
                        <p className="cart-item-name">{item.name}</p>
                        <small style={{ color: '#888' }}>Size: 42</small>
                      </div>
                    </td>
                    <td>{item.price?.toLocaleString()}đ</td>
                    <td>{item.quantity}</td>
                    <td>{(item.price * item.quantity).toLocaleString()}đ</td>
                    <td>
                      <button className="btn-delete" onClick={() => removeFromCart(item._id)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="cart-summary-card">
          <h3>TÓM TẮT ĐƠN HÀNG</h3>
          <div className="summary-row">
            <span>Tạm tính:</span>
            <span>{total.toLocaleString()}đ</span>
          </div>
          <div className="summary-row">
            <span>Phí ship:</span>
            <span className={shipping === 0 ? "free-ship" : ""}>
              {shipping === 0 ? "Miễn phí" : shipping.toLocaleString() + "đ"}
            </span>
          </div>
          <div className="summary-row">
            <span>Thuế (8%):</span>
            <span>{tax.toLocaleString()}đ</span>
          </div>
          <div className="summary-row total-row">
            <span>TỔNG CỘNG:</span>
            <span className="grand-total">{grandTotal.toLocaleString()}đ</span>
          </div>
          <button className="btn-checkout" onClick={handleCheckout}>
            THANH TOÁN NGAY
          </button>
          <div className="payment-methods">
            <p>Chấp nhận thanh toán:</p>
            <span>💳 🏦 🏧</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cart;