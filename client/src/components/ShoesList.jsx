import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SportItemCard from './ShoesCard';
import './ShoesList.css';

function ShoesList({ category, minLen, maxLen, currentPage, itemsPerPage, setTotalItems }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();

    const searchQuery = searchParams.get('value');

    useEffect(() => {
        setLoading(true);

        let apiUrl = 'http://localhost:5000/ShoesList/json';
        if (searchQuery) {
            apiUrl = `http://localhost:5000/products/search/keyword?value=${searchQuery}`;
        }

        fetch(apiUrl)
            .then(res => res.json())
            .then(data => {
                let result = [...data];

                if (!searchQuery && category && category !== 'All Products') {
                    result = result.filter(item => item.category === category);
                }

                const isDefaultRange = parseFloat(minLen) === 24 && parseFloat(maxLen) === 30;

                if (!isDefaultRange) {
                    result = result.filter(item => {
                        const shoeLen = item.technicalSpecs?.dimensions?.length;
                        return shoeLen >= parseFloat(minLen) && shoeLen <= parseFloat(maxLen);
                    });
                }

                if (setTotalItems) setTotalItems(result.length);

                const indexOfLastItem = (currentPage || 1) * (itemsPerPage || 12);
                const indexOfFirstItem = indexOfLastItem - (itemsPerPage || 12);
                const currentItems = result.slice(indexOfFirstItem, indexOfLastItem);

                setProducts(currentItems);
                setLoading(false);
            })
            .catch(err => {
                console.error("Lỗi lấy dữ liệu sản phẩm:", err);
                setLoading(false);
            });
    }, [category, minLen, maxLen, searchQuery, currentPage, itemsPerPage, setTotalItems]);

    if (loading) return <div className="loading-status">Đang tìm giày phù hợp...</div>;

    return (
        <div className="shoes-list-container">
            <div className="results-status-bar">
                <p className="results-status-text">
                    {searchQuery ? (
                        <>Kết quả cho: <strong className="highlight-keyword">"{searchQuery}"</strong></>
                    ) : (
                        <>Danh mục: <strong>{category}</strong></>
                    )}
                    <span style={{ marginLeft: '10px' }}>— Tìm thấy {products.length} sản phẩm</span>
                </p>
            </div>

            <div className="product-grid">
                {products.length > 0 ? (
                    products.map(item => (
                        <SportItemCard key={item._id || item.id} product={item} />
                    ))
                ) : (
                    <div className="empty-state">
                        <p className="empty-state-icon">
                            👟 Không tìm thấy sản phẩm nào phù hợp!
                        </p>
                        <p className="empty-state-sub">Thử tìm theo tên khác hoặc đổi bộ lọc chiều dài xem sao An nhé.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ShoesList;