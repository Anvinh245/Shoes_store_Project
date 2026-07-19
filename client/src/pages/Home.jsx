import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('idle');

  useEffect(() => {
    fetch('http://localhost:5000/ShoesList/json')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProduct = currentCart.find(item => item._id === product._id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(currentCart));
    alert(`Added ${product.name} to cart!`);

    window.dispatchEvent(new Event('storage'));
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    setSubscribeStatus('loading');

    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');

      setTimeout(() => setSubscribeStatus('idle'), 3000);
    }, 1200);
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '100px', fontSize: '1.2rem', fontWeight: 'bold' }}>Loading data...</div>;

  return (
    <div style={{ backgroundColor: '#f9f9f9', minHeight: '100vh', paddingBottom: '50px' }}>

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '60px 8% 20px', backgroundColor: '#fff', marginBottom: '60px'
      }}>
        <div style={{ flex: 1, paddingRight: '50px' }}>
          <span style={{ backgroundColor: '#ff5722', color: '#fff', padding: '5px 15px', fontSize: '0.8rem', fontWeight: 'bold' }}>
            NEW SEASON 2026
          </span>
          <h1 style={{ fontSize: '4rem', fontWeight: '900', color: '#111', lineHeight: '1.1', margin: '20px 0' }}>
            WELCOME TO<br />
            <span style={{ color: '#ff5722' }}>SPORT STORE</span>
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '500px', marginBottom: '30px' }}>
            Elevate your performance with the latest professional sneaker collections from top global brands.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button
              onClick={() => navigate('/products')}
              style={{
                padding: '15px 35px', backgroundColor: '#ff5722', color: '#fff', border: 'none',
                fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 20px rgba(255,87,34,0.3)', transition: '0.3s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#e64a19'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#ff5722'}
            >
              SHOP NOW
            </button>
            <button
              onClick={() => navigate('/products?category=Running')}
              style={{
                padding: '15px 35px', border: '2px solid #111', backgroundColor: 'transparent',
                fontWeight: 'bold', cursor: 'pointer', transition: '0.3s'
              }}
              onMouseEnter={(e) => { e.target.style.backgroundColor = '#111'; e.target.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#111'; }}
            >
              EXPLORE
            </button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: '380px', height: '420px', backgroundColor: '#111', transform: 'rotate(-5deg)', overflow: 'hidden', borderRadius: '10px' }}>
            <img
              src="http://localhost:5000/images/baner-shoe.jpg"
              alt="Hero"
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'rotate(5deg) scale(1.1)' }}
            />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: '900', textTransform: 'uppercase', margin: 0 }}>Latest arrivals</h2>
            <div style={{ width: '80px', height: '4px', backgroundColor: '#ff5722', marginTop: '10px' }}></div>
          </div>
          <button
            onClick={() => navigate('/products')}
            style={{ color: '#ff5722', fontWeight: 'bold', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}
          >
            VIEW ALL COLLECTIONS →
          </button>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', gap: '25px', minHeight: '650px'
        }}>

          {products[0] && (
            <div style={{
              gridRow: 'span 2', backgroundColor: '#fff', padding: '30px',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderRadius: '8px'
            }}>
              <span style={{ position: 'absolute', top: '25px', right: '25px', backgroundColor: '#fff5f0', color: '#ff5722', padding: '5px 12px', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '4px' }}>
                TRENDING
              </span>
              <h3 style={{ color: '#f0f0f0', fontSize: '5rem', fontWeight: '900', margin: 0, position: 'absolute', top: '10px', left: '20px', zIndex: 0 }}>
                {products[0].brand?.toUpperCase()}
              </h3>
              <img
                src="http://localhost:5000/images/nike-mercurial.jpg"
                style={{ width: '100%', height: '300px', objectFit: 'contain', zIndex: 1, margin: '40px 0' }}
                alt={products[0].name}
              />
              <div style={{ zIndex: 1 }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '1.4rem', fontWeight: 'bold' }}>{products[0].name}</h4>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.5' }}>{products[0].description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.6rem', fontWeight: '900', color: '#111' }}>{products[0].price?.toLocaleString()}đ</span>
                  <button
                    onClick={() => addToCart(products[0])}
                    style={{ backgroundColor: '#111', color: '#fff', border: 'none', width: '45px', height: '45px', borderRadius: '50%', cursor: 'pointer', transition: '0.3s' }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    🛒
                  </button>
                </div>
              </div>
            </div>
          )}

          {products.slice(1, 5).map((item) => (
            <div key={item._id || item.id} style={{
              backgroundColor: '#fff', padding: '20px', borderRadius: '8px',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)', transition: '0.3s'
            }}>
              <div style={{ textAlign: 'right', cursor: 'pointer' }}>❤️</div>
              <img
                src={`http://localhost:5000${item.image}`}
                style={{ width: '100%', height: '140px', objectFit: 'contain', cursor: 'pointer' }}
                alt={item.name}
                onClick={() => navigate(`/products/${item._id || item.id}`)}
              />
              <div style={{ marginTop: '15px' }}>
                <h5 style={{ margin: '0 0 5px 0', fontSize: '0.95rem', fontWeight: 'bold', color: '#333' }}>{item.name}</h5>
                <span style={{ color: '#ff5722', fontWeight: 'bold', fontSize: '1.1rem' }}>{item.price?.toLocaleString()}đ</span>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    width: '100%', marginTop: '15px', padding: '8px',
                    backgroundColor: 'transparent', border: '1px solid #eee',
                    fontSize: '0.75rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s'
                  }}
                  onMouseEnter={(e) => { e.target.style.backgroundColor = '#111'; e.target.style.color = '#fff'; }}
                  onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#111'; }}
                >
                  QUICK ADD
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '80px', backgroundColor: '#111', color: '#fff', padding: '60px', borderRadius: '12px',
          backgroundImage: 'linear-gradient(45deg, #111 50%, #1a1a1a 100%)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', margin: 0 }}>JOIN THE CLUB.</h2>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#ff5722', margin: 0 }}>GET 15% OFF.</h2>
            <p style={{ opacity: 0.6, marginTop: '10px' }}>Sign up to be the first to know about new collections.</p>
          </div>
          <form style={{ display: 'flex', gap: '15px', position: 'relative' }} onSubmit={handleSubscribe}>
            <input
              type="text"
              placeholder="Your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: '15px 25px', width: '320px', border: 'none', borderRadius: '4px', outline: 'none' }}
              disabled={subscribeStatus === 'loading'}
            />
            <button
              type="submit"
              disabled={subscribeStatus === 'loading'}
              style={{
                padding: '15px 35px',
                backgroundColor: subscribeStatus === 'loading' ? '#999' : '#ff5722',
                border: 'none', color: '#fff', fontWeight: 'bold', borderRadius: '4px', cursor: 'pointer',
                transition: '0.3s'
              }}
            >
              {subscribeStatus === 'loading' ? 'WAIT...' : 'SIGN UP'}
            </button>

            {subscribeStatus === 'success' && (
              <div style={{
                position: 'absolute', top: '65px', left: '0', color: '#a0aec0', fontSize: '0.9rem', fontWeight: 'bold'
              }}>
                ✓ Thanks for subscribing to our club!
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Home;