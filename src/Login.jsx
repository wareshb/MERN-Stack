import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="login-page py-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card border-0 shadow-lg rounded-4 p-4">
                            <div className="card-body">
                                <div className="text-center mb-4">
                                    <h2 className="fw-bold">Welcome <span className="text-warning">Back</span></h2>
                                    <p className="text-muted">Login to stay connected.</p>
                                </div>
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><i className="bi bi-envelope"></i></span>
                                            <input type="email" className="form-control bg-light border-0" placeholder="name@example.com" />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Password</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><i className="bi bi-lock"></i></span>
                                            <input type="password" className="form-control bg-light border-0" placeholder="••••••••" />
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-between mb-4">
                                        <div className="form-check">
                                            <input type="checkbox" className="form-check-input" id="remember" />
                                            <label className="form-check-label small" htmlFor="remember">Remember me</label>
                                        </div>
                                        <a href="#" className="text-warning small text-decoration-none">Forgot Password?</a>
                                    </div>
                                    <button className="btn btn-dark w-100 py-2 rounded-pill fw-bold shadow-sm mb-3">Sign In</button>

                                    <div className="text-center position-relative my-4">
                                        <hr />
                                        <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted small">Or continue with</span>
                                    </div>

                                    <div className="row g-2">
                                        <div className="col-6">
                                            <button className="btn btn-outline-secondary w-100 rounded-pill py-2 small d-flex align-items-center justify-content-center">
                                                <i className="bi bi-google me-2"></i> Google
                                            </button>
                                        </div>
                                        <div className="col-6">
                                            <button className="btn btn-outline-secondary w-100 rounded-pill py-2 small d-flex align-items-center justify-content-center">
                                                <i className="bi bi-facebook me-2"></i> Facebook
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-center mt-4 small text-muted">
                                        Don't have an account? <Link to="/signup" className="text-warning fw-bold text-decoration-none">Create Account</Link>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
