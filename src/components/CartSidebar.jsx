import React from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const CartSidebar = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const { isDarkMode } = useTheme();

    return (
        <div className={`offcanvas offcanvas-end ${isDarkMode ? 'bg-dark text-white' : ''}`} tabIndex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
            <div className="offcanvas-header border-bottom">
                <h5 className="offcanvas-title fw-bold" id="cartOffcanvasLabel text-center">Your Shopping Cart</h5>
                <button type="button" className={`btn-close ${isDarkMode ? 'btn-close-white' : ''}`} data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
                {cartItems.length === 0 ? (
                    <div className="text-center mt-5">
                        <i className="bi bi-cart-x fs-1 text-muted"></i>
                        <p className="mt-3">Your cart is empty.</p>
                    </div>
                ) : (
                    <>
                        {cartItems.map(item => (
                            <div key={item.id} className="d-flex align-items-center mb-4 pb-3 border-bottom">
                                <img src={item.img} alt={item.title} className="rounded" style={{ width: '70px', height: '70px', objectFit: 'cover' }} />
                                <div className="ms-3 flex-grow-1">
                                    <h6 className="mb-0 fw-bold">{item.title}</h6>
                                    <p className="mb-0 text-warning fw-bold">${item.price}</p>
                                    <div className="d-flex align-items-center mt-2">
                                        <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span className="mx-2 small">{item.quantity}</span>
                                        <button className="btn btn-sm btn-outline-secondary py-0 px-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <button className="btn btn-sm text-danger" onClick={() => removeFromCart(item.id)}>
                                    <i className="bi bi-trash"></i>
                                </button>
                            </div>
                        ))}
                        <div className="mt-4">
                            <div className="d-flex justify-content-between mb-3">
                                <h5 className="fw-bold">Total:</h5>
                                <h5 className="fw-bold text-warning">${cartTotal.toFixed(2)}</h5>
                            </div>
                            <button className="btn btn-warning w-100 rounded-pill py-2 fw-bold">Checkout Now</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartSidebar;
