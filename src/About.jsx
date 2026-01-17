import React from 'react';

const About = () => {
    const team = [
        { id: 1, name: "Bashar Alwaresh", role: "CEO", img: "/image/Bashar Alwaresh.jpg" },
        { id: 2, name: "Affaq Khan", role: "Design Lead", img: "/image/affaq khan.png" },
        { id: 3, name: "ellon mask", role: "Developer", img: "/image/ellon mask.png" }
    ];

    return (
        <div className="about-page">
            <div className="page-header py-5 text-center bg-dark text-white mb-5">
                <div className="container">
                    <h1 className="display-4 fw-bold">About <span className="text-warning">Us</span></h1>
                    <p className="lead">We provide the best luxury products with premium quality.</p>
                </div>
            </div>

            <div className="container">
                <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                        <img src="https://swyply.com/wp-content/uploads/2024/08/Programmers-discussing-technology-stack-choices-in-the-development-team-1536x1024.jpg" alt="Our Tech Team" className="img-fluid rounded shadow-lg" />
                    </div>
                    <div className="col-md-6 mt-4 mt-md-0">
                        <h2 className="section-title mb-4">Our Tech Journey</h2>
                        <p className="text-muted">Founded in 2024, our store has been at the forefront of the technological revolution. We believe in innovation, performance, and customer satisfaction above all else. Our mission is to bring you the finest collection of laptops, smartphones, and smart gadgets from around the world.</p>
                        <p className="text-muted">Every device in our catalog is rigorously tested by our team of hardware experts to ensure it meets our standards of excellence and reliability.</p>
                        <button className="btn btn-warning rounded-pill px-4">See Tech Specs</button>
                    </div>
                </div>

                <div className="team-section py-5">
                    <h2 className="text-center mb-5 section-title">Our Team</h2>
                    <div className="row text-center g-4">
                        {team.map(member => (
                            <div key={member.id} className="col-md-4">
                                <div className="team-card p-3">
                                    <div className="img-container mb-3" style={{ width: '200px', height: '200px' }}>
                                        <img src={member.img} alt={member.name} className="rounded-circle product-img" />
                                    </div>
                                    <h4 className="fw-bold">{member.name}</h4>
                                    <p className="text-warning fw-semibold">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
