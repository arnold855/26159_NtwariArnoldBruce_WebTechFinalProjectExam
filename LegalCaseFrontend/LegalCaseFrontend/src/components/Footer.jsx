import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Legal Case Management System &mdash; KG 7 Ave, Kigali, Rwanda
      </div>
    </footer>
  );
}

export default Footer;
