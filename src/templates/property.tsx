import React from 'react';
import { graphql, PageProps } from 'gatsby';
import Layout from '../components/Layout';
import EnquiryForm from '../components/EnquiryForm';

interface PropertyTemplateProps extends PageProps {
  data: {
    wpProperty: {
      id: string;
      databaseId: number;
      title: string;
      content: string;
    };
  };
}

const PropertyTemplate: React.FC<PropertyTemplateProps> = ({ data }) => {
  const property = data.wpProperty;
  
  // DEBUG: Log everything
  console.log('========== PROPERTY DATA ==========');
  console.log('property.id:', property.id);
  console.log('property.databaseId:', property.databaseId);
  console.log('property.title:', property.title);
  console.log('====================================');
  
  const numericPropertyId = property.databaseId?.toString();
  console.log('numericPropertyId being passed:', numericPropertyId);

  return (
    <Layout title={property.title}>
      <div className="container">
        <div className="property-detail">
          <h1>{property.title}</h1>
          
          {/* Display debug info on page */}
          <div style={{ background: '#ffcccc', padding: '10px', margin: '10px 0', border: '1px solid red' }}>
            <strong>DEBUG INFO:</strong><br />
            ID (base64): {property.id}<br />
            Database ID: {property.databaseId}<br />
            Numeric ID to send: {numericPropertyId}
          </div>
          
          <div className="property-price">Contact for price</div>
          
          <div className="property-specs">
            <span>🛏️ Contact for details</span>
            <span>🚿 Contact for details</span>
            <span>📐 Contact for details</span>
            <span>📍 Location upon request</span>
          </div>
          
          <div className="property-description">
            <h3>Description</h3>
            <div dangerouslySetInnerHTML={{ __html: property.content || '' }} />
          </div>
          
          <div className="enquiry-section">
            <EnquiryForm 
              propertyId={numericPropertyId || "13"}
              propertyTitle={property.title}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export const query = graphql`
  query($id: String!) {
    wpProperty(id: { eq: $id }) {
      id
      databaseId
      title
      content
    }
  }
`;

export default PropertyTemplate;