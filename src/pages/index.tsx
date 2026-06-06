import React from 'react';
import { graphql, PageProps, Link } from 'gatsby';
import Layout from '../components/Layout';

interface Property {
  id: string;           // This is base64 ID (cG9zdDoxMw==)
  title: string;
  databaseId?: number;  // This is numeric (13)
}

interface IndexPageProps extends PageProps {
  data: {
    allWpProperty: {
      nodes: Property[];
    };
  };
}

const IndexPage: React.FC<IndexPageProps> = ({ data }) => {
  const properties = data.allWpProperty?.nodes || [];

  return (
    <Layout title="Property Platform">
      <div className="hero">
        <div className="container">
          <h1>Find Your Dream Property</h1>
          <p>Browse our curated collection of premium properties</p>
        </div>
      </div>

      <div className="container">
        <div className="properties-grid">
          {properties.map((property) => (
            <div key={property.id} className="property-card">
              <div className="property-image-placeholder">🏠</div>
              <div className="property-card-content">
                <h3>{property.title}</h3>
                <div className="property-price">Contact for Price</div>
                {/* Use property.id (base64) for the link */}
                <Link to={`/property/${property.id}`} className="btn">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          color: white;
          padding: 4rem 0;
          text-align: center;
          margin-bottom: 2rem;
          border-radius: 12px;
        }
        .hero h1 { font-size: 2.5rem; margin-bottom: 1rem; }
        .hero p { font-size: 1.2rem; opacity: 0.9; }
        .properties-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
          margin: 2rem 0;
        }
        .property-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s;
        }
        .property-card:hover { transform: translateY(-5px); }
        .property-image-placeholder {
          height: 200px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
        }
        .property-card-content { padding: 1.5rem; }
        .property-card h3 { margin: 0 0 0.5rem; color: #1a1a2e; }
        .property-price { color: #e94560; font-size: 1.3rem; font-weight: bold; margin-bottom: 0.75rem; }
        .btn {
          display: inline-block;
          padding: 0.6rem 1.2rem;
          background: #e94560;
          color: white;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.3s;
        }
        .btn:hover { background: #c72a48; }
        @media (max-width: 768px) {
          .hero h1 { font-size: 1.8rem; }
          .properties-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </Layout>
  );
};

export const query = graphql`
  query {
    allWpProperty {
      nodes {
        id           # This is base64: "cG9zdDoxMw=="
        title
        databaseId   # This is numeric: 13
      }
    }
  }
`;

export default IndexPage;