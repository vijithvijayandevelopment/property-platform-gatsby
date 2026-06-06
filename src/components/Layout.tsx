import React, { ReactNode } from 'react';
import { Link } from 'gatsby';
import './layout.css';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = "Property Platform" }) => {
  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <h1 className="logo">
            <Link to="/">{title}</Link>
          </h1>
          <nav className="nav">
            <Link to="/">Properties</Link>
            <Link to="/enquiries">My Enquiries</Link>
          </nav>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Property Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;