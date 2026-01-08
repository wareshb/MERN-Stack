

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container text-center text-md-left">
        <div className="row text-center text-md-left">

          {/* Column 1: About */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Mern Stack</h5>
            <p>We are learning React and building full-stack applications with the MERN stack. Join our journey!</p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Links</h5>
            <p><a href="/" className="text-white" style={{ textDecoration: 'none' }}> Home Page</a></p>
            <p><a href="/about" className="text-white" style={{ textDecoration: 'none' }}> About Page</a></p>
            <p><a href="/contact" className="text-white" style={{ textDecoration: 'none' }}> Contact Page</a></p>
          </div>

          {/* Column 3: Contact */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-warning">Contact</h5>
            <p><i className="fas fa-home mr-3"></i> New York, NY 10012, US</p>
            <p><i className="fas fa-envelope mr-3"></i> info@example.com</p>
            <p><i className="fas fa-phone mr-3"></i> + 01 234 567 88</p>
          </div>

        </div>

        <hr className="mb-4" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p> Copyright ©2026 All rights reserved by:
              <a href="#" style={{ textDecoration: 'none' }}>
                <strong className="text-warning"> Bashar Alwaresh</strong>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;