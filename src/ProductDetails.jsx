import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, products1, products2, products3 } from './data';
import { useCart } from './context/CartContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const { isDarkMode } = useTheme();

    const allProducts = [...products, ...products1, ...products2, ...products3];
    const product = allProducts.find(p => p.id === parseInt(id));
    if (!product) {
        return (
            <div className={`container py-5 text-center ${isDarkMode ? 'text-white' : ''}`}>
                <h2>Product Not Found</h2>
                <Link to="/" className="btn btn-warning mt-3">Back to Shop</Link>
            </div>
        );
    }

    return (
        <div className={`product-details-page ${isDarkMode ? 'bg-dark text-white' : 'bg-light'} py-5 min-vh-100`}>
            <div className="container">
                <nav aria-label="breadcrumb" className="mb-4">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
                        <li className="breadcrumb-item active">{product.category}</li>
                        <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
                    </ol>
                </nav>

                <div className={`row g-5 align-items-center p-4 rounded-4 shadow-sm ${isDarkMode ? 'bg-secondary bg-opacity-25' : 'bg-white'}`}>
                    <div className="col-md-6 text-center">
                        <img src={product.img} alt={product.title} className="img-fluid rounded-4 shadow" style={{ maxHeight: '500px', objectFit: 'cover' }} />
                    </div>
                    <div className="col-md-6">
                        <span className="badge bg-warning text-dark mb-2">{product.category}</span>
                        <h1 className="display-5 fw-bold mb-3">{product.title}</h1>
                        <div className="d-flex align-items-center mb-3">
                            <div className="text-warning me-2">
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={`bi ${i < Math.floor(product.rating) ? 'bi-star-fill' : 'bi-star'}`}></i>
                                ))}
                            </div>
                            <span className="text-muted">({product.rating} / 5.0) Customer Rating</span>
                        </div>
                        <h2 className="text-warning fw-bold mb-4">${product.price}</h2>
                        <p className="lead mb-4">
                            Experience the next level of technology with the {product.title}.
                            Engineered for high performance and reliability, this {product.category.toLowerCase()}
                            is perfect for professionals and enthusiasts alike.
                        </p>
                        <div className="features-list mb-4">
                            <div className="d-flex mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                <span>Official Manufacturer Warranty</span>
                            </div>
                            <div className="d-flex mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                <span>Free Express Shipping</span>
                            </div>
                            <div className="d-flex mb-2">
                                <i className="bi bi-check-circle-fill text-success me-2"></i>
                                <span>30-Day Easy Returns</span>
                            </div>
                        </div>
                        <div className="d-grid gap-2 d-md-flex">
                            <button className="btn btn-warning btn-lg px-5 rounded-pill fw-bold" onClick={() => addToCart(product)}>
                                <i className="bi bi-cart-plus me-2"></i> Add to Cart
                            </button>
                            <Link to="/" className={`btn btn-lg px-5 rounded-pill fw-bold ${isDarkMode ? 'btn-outline-light' : 'btn-outline-dark'}`}>
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
