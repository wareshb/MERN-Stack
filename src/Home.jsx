import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products, features } from "./data";
import { useCart } from './context/CartContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';

const Home = () => {
  const { addToCart } = useCart();
  const { isDarkMode } = useTheme();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <i key={i} className={`bi ${i < Math.floor(rating) ? 'bi-star-fill text-warning' : 'bi-star text-secondary'} small`}></i>
    ));
  };

  return (
    <div className={isDarkMode ? 'bg-dark text-white' : ''}>
      {/* Hero Carousel */}
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1600&q=80" className="d-block w-100 slider-img" alt="Latest Laptops" />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-4">
              <h1 className="display-4 fw-bold">Future Tech <span className="text-warning">Today</span></h1>
              <p>Explore our premium collection of high-performance devices.</p>
            </div>
          </div>
          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80" className="d-block w-100 slider-img" alt="Smartphones & Tech" />
          </div>
          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1600&q=80" className="d-block w-100 slider-img" alt="IoT & Gadgets" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      <div className="container py-5">
        <h2 className="text-center mb-5 section-title">Explore Our Shop</h2>

        {/* Search and Filter */}
        <div className="row mb-5 g-3">
          <div className="col-md-6">
            <div className="input-group shadow-sm">
              <span className={`input-group-text border-0 ${isDarkMode ? 'bg-secondary text-white' : 'bg-white'}`}><i className="bi bi-search"></i></span>
              <input
                type="text"
                className={`form-control border-0 px-3 ${isDarkMode ? 'bg-secondary text-white placeholder-light' : 'bg-white'}`}
                placeholder="Search premium electronics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6 d-flex gap-2 flex-wrap justify-content-md-end">
            {categories.map(cat => (
              <button
                key={cat}
                className={`btn rounded-pill px-4 btn-sm fw-bold ${selectedCategory === cat ? 'btn-warning shadow-sm' : isDarkMode ? 'btn-outline-light' : 'btn-outline-dark'}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="row products g-5">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="col-lg-4 col-sm-6 col-12 text-center product-card-container">
                <div className={`product-card p-3 rounded-4 shadow-sm h-100 ${isDarkMode ? 'bg-secondary bg-opacity-25' : 'bg-white border'}`}>
                  <div className="img-container mb-3 shadow-sm border-0" style={{ width: '220px', height: '220px' }}>
                    <img src={product.img} alt={product.title} className="product-img" />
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
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <i className="bi bi-emoji-frown fs-1 text-muted"></i>
              <p className="mt-3 fs-5">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Features & Newsletter remain as styled previously */}
      <div className={`features-section mt-5 py-5 ${isDarkMode ? 'bg-secondary bg-opacity-25' : 'bg-light'}`}>
        <div className="container">
          <div className="row g-4 text-center">
            {features.map((feature) => (
              <div key={feature.id} className="col-md-3 col-sm-6">
                <div className="feature-item p-3">
                  <i className={`bi ${feature.icon} fs-1 text-warning mb-3`}></i>
                  <h4 className="fw-bold">{feature.title}</h4>
                  <p className="text-muted small">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="newsletter-section py-5 text-white">
        <div className="container text-center py-4">
          <h2 className="fw-bold mb-4">Tech Updates in Your Inbox</h2>
          <p className="mb-4 text-light">Join over 50,000+ tech enthusiasts for exclusive early access to new gadget launches.</p>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <div className="input-group shadow">
                <input type="text" className="form-control rounded-pill-start border-0 px-4" placeholder="Enter your email" />
                <button className="btn btn-warning rounded-pill-end px-4 fw-bold" type="button">Subscribe</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;