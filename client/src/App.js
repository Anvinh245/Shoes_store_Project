import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductsPage from './pages/ProductsPage';
import Cart from './pages/Cart';
import Contact from './pages/Contact';
import ShoesDetail from './components/ShoesDetail';
import AdminEdit from './pages/AdminEdit';
import ShoesEdit from './components/ShoesEdit';
import AdminAdd from './pages/AdminAdd';
import AdminDelete from './pages/AdminDelete';
import ShoesDeleteConfirm from './components/ShoesDeleteConfirm';
import About from './pages/About';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [lengthRange, setLengthRange] = useState('24-30');

  useEffect(() => {
    fetch("http://localhost:5000/menu")
      .then(response => response.json())
      .then(data => setMenuItems(data))
      .catch(error => console.error("Error fetching menu:", error));
  }, []);

  return (
    <BrowserRouter>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        {/* HEADER */}
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 1100, backgroundColor: '#fff' }}>
          <Header />
        </div>
        
        <div style={{ display: 'flex', flex: 1, marginTop: '70px' }}>
          {/* SIDEBAR */}
          <div style={{ position: 'fixed', top: '70px', left: 0, width: '240px', zIndex: 1000 }}>
            <Sidebar 
              items={menuItems} 
              lengthRange={lengthRange} 
              setLengthRange={setLengthRange} 
            />
          </div>
          
          <main style={{ flex: 1, marginLeft: '240px', padding: '20px', minHeight: '100vh', backgroundColor: '#fff' }}>
            <Routes>
              {/* BASIC ROUTES */}
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/products/:id" element={<ShoesDetail/>} />

              {/* PRODUCTS ROUTES */}
              <Route 
                path="/products" 
                element={<ProductsPage lengthRange={lengthRange} setLengthRange={setLengthRange} />} 
              />
              <Route 
                path="/products/search/keyword" 
                element={<ProductsPage lengthRange={lengthRange} setLengthRange={setLengthRange} />} 
              />  
              <Route 
                path="/products/category/:categoryId" 
                element={<ProductsPage lengthRange={lengthRange} setLengthRange={setLengthRange} />} 
              /> 

              {/* ADMIN ROUTES */}
              <Route path="/admin/add" element={<AdminAdd />} />
              <Route path="/admin/edit" element={<AdminEdit />} />
              <Route path="/admin/edit/:id" element={<ShoesEdit />} />
              <Route path="/admin/delete" element={<AdminDelete />} />
              <Route path="/admin/delete/:id" element={<ShoesDeleteConfirm />} />
              
              <Route path="*" element={<h2 style={{ padding: '20px' }}>404 - Không tìm thấy trang!</h2>} />
            </Routes>
          </main>
        </div>
        
        <div style={{ marginLeft: '240px' }}>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;