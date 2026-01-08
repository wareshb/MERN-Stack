import React from 'react';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="page-header py-5 text-center bg-dark text-white mb-5">
                <div className="container">
                    <h1 className="display-4 fw-bold">Contact <span className="text-warning">Us</span></h1>
                    <p className="lead">Have any questions? We'd love to hear from you.</p>
                </div>
            </div>

            <div className="container py-5">
                <div className="row g-5">
                    <div className="col-md-4">
                        <div className="contact-info bg-light p-4 rounded shadow-sm h-100">
                            <h3 className="mb-4">Get In Touch</h3>
                            <div className="d-flex mb-3">
                                <i className="bi bi-geo-alt-fill text-warning fs-4 me-3"></i>
                                <div>
                                    <h6 className="mb-0">Our Location</h6>
                                    <p className="text-muted small">123 Street, Sana'a, Yemen</p>
                                </div>
                            </div>
                            <div className="d-flex mb-3">
                                <i className="bi bi-telephone-fill text-warning fs-4 me-3"></i>
                                <div>
                                    <h6 className="mb-0">Phone Number</h6>
                                    <p className="text-muted small">+967 123 456 789</p>
                                </div>
                            </div>
                            <div className="d-flex mb-3">
                                <i className="bi bi-envelope-fill text-warning fs-4 me-3"></i>
                                <div>
                                    <h6 className="mb-0">Email Address</h6>
                                    <p className="text-muted small">info@mernstack.com</p>
                                </div>
                            </div>
                            <hr />
                            <h5 className="mb-3">Follow Us</h5>
                            <div className="d-flex gap-3">
                                <a href="#" className="text-dark fs-5"><i className="bi bi-facebook"></i></a>
                                <a href="#" className="text-dark fs-5"><i className="bi bi-twitter-x"></i></a>
                                <a href="#" className="text-dark fs-5"><i className="bi bi-instagram"></i></a>
                                <a href="#" className="text-dark fs-5"><i className="bi bi-linkedin"></i></a>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-8">
                        <div className="contact-form bg-white p-4 rounded shadow-lg border">
                            <h3 className="mb-4">Send a Message</h3>
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" className="form-control" placeholder="Ali Ahmed" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-control" placeholder="ali@example.com" />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Subject</label>
                                        <input type="text" className="form-control" placeholder="Inquiry about Product" />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Message</label>
                                        <textarea className="form-control" rows="5" placeholder="Write your message here..."></textarea>
                                    </div>
                                    <div className="col-12 text-end">
                                        <button className="btn btn-warning px-5 rounded-pill fw-bold">Submit Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
