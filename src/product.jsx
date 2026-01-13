import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const Products = ({ productList, title }) => {
    const { addToCart } = useCart();
    const { isDarkMode } = useTheme();

    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <i key={i} className={`bi ${i < Math.floor(rating) ? 'bi-star-fill text-warning' : 'bi-star text-secondary'} small`}></i>
        ));
    };

    return (
        <div className={isDarkMode ? 'bg-dark text-white min-vh-100' : 'min-vh-100'}>
            <div className="container py-5">
                <h2 className="text-center mb-5 section-title">{title}</h2>

                <div className="row products g-5">
                    {productList.map((product) => (
                        <div key={product.id} className="col-lg-4 col-sm-6 col-12 text-center product-card-container">
                            <div className={`product-card p-3 rounded-4 shadow-sm h-100 ${isDarkMode ? 'bg-secondary bg-opacity-25' : 'bg-white border'}`}>
                                <div className="img-container mb-3 shadow-sm border-0 mx-auto" style={{ width: '220px', height: '220px' }}>
                                    <img src={product.img} alt={product.title} className="product-img w-100 h-100 object-fit-cover rounded-3" />
                                </div>
                                <div className="text-start px-2">
                                    <span className="badge bg-warning text-dark mb-2">{product.category}</span>
                                    <Link to={`/product/${product.id}`} className="text-decoration-none">
                                        <h5 className={`fw-bold mb-1 text-truncate ${isDarkMode ? 'text-white' : 'text-dark hover-warning'}`}>{product.title}</h5>
                                    </Link>
                                    <div className="mb-2">{renderStars(product.rating)}</div>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <span className="price fs-4">${product.price}</span>
                                        <button
                                            className="btn btn-dark rounded-circle p-2 shadow-sm"
                                            onClick={() => addToCart(product)}
                                        >
                                            <i className="bi bi-cart-plus fs-5"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
