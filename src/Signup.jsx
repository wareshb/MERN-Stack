import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const TakeEmail = (event) => {
        setEmail(event.target.value);
    }

    const TakePassword = (e) => {
        setPassword(e.target.value);
    }

    const submitForm = (e) => {
        e.preventDefault();
        console.log("Full Name:", fullName, "Email:", email, "Password:", password);
        // Add signup logic here
    };

    return (
        <div className="signup-page py-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card border-0 shadow-lg rounded-4 p-4">
                            <div className="card-body">
                                <div className="text-center mb-4">
                                    <h2 className="fw-bold">Create <span className="text-warning">Account</span></h2>
                                    <p className="text-muted">Join us today!</p>
                                </div>
                                <form onSubmit={submitForm}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Full Name</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><i className="bi bi-person"></i></span>
                                            <input
                                                type="text"
                                                className="form-control bg-light border-0"
                                                placeholder="John Doe"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email Address</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><i className="bi bi-envelope"></i></span>
                                            <input
                                                type="email"
                                                className="form-control bg-light border-0"
                                                placeholder="name@example.com"
                                                value={email}
                                                onChange={TakeEmail}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Password</label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-0"><i className="bi bi-lock"></i></span>
                                            <input
                                                type="password"
                                                className="form-control bg-light border-0"
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={TakePassword}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button type="submit" className="btn btn-dark w-100 py-2 rounded-pill fw-bold shadow-sm mb-3">Sign Up</button>

                                    <div className="text-center position-relative my-4">
                                        <hr />
                                        <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted small">Or join with</span>
                                    </div>

                                    <div className="row g-2">
                                        <div className="col-6">
                                            <button type="button" className="btn btn-outline-secondary w-100 rounded-pill py-2 small d-flex align-items-center justify-content-center">
                                                <i className="bi bi-google me-2"></i> Google
                                            </button>
                                        </div>
                                        <div className="col-6">
                                            <button type="button" className="btn btn-outline-secondary w-100 rounded-pill py-2 small d-flex align-items-center justify-content-center">
                                                <i className="bi bi-facebook me-2"></i> Facebook
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-center mt-4 small text-muted">
                                        Already have an account? <Link to="/login" className="text-warning fw-bold text-decoration-none">Login</Link>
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

export default Signup;







// import React, { useState } from 'react';

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const TakeEmail = (e) => {
//     setEmail(e.target.value);
//   };

//   const submitForm = () => {
//     console.log(email, password);
//   };

//   return (
//     <div className="container">
//       <div className="form text-center">
//         <form action="">
//           <label htmlFor="">Enter Your Email</label> <br />
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={TakeEmail}
//           />
//           <br />
//           <label htmlFor="">Enter Your Password</label> <br />
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//         </form>
//         <button className="btn btn-warning" onClick={submitForm}>
//           Signup
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Signup;