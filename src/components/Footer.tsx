// src/components/Footer.tsx

import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <p>ShopSphere Demo &copy; {new Date().getFullYear()} — built for learning purposes.</p>
    </footer>
  );
};

export default Footer;
