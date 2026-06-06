import React from 'react';
import { Link } from 'gatsby';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const details = property.propertyDetails || {};
  
  return (
    <div className="property-card">
      {property.featuredImage?.node?.localFile?.childImageSharp?.fluid && (
        <img 
          src={property.featuredImage.node.localFile.childImageSharp.fluid.src}
          alt={property.title}
          className="property-image"
        />
      )}
      <div className="property-info">
        <h3 className="property-title">{property.title}</h3>
        <div className="property-price">
          ${details.price?.toLocaleString() || 'Contact for price'}
        </div>
        <div className="property-details">
          <span>🛏️ {details.bedrooms || '?'} beds</span>
          <span>🚿 {details.bathrooms || '?'} baths</span>
          <span>📐 {details.area || '?'} sqft</span>
        </div>
        <Link to={`/property/${property.id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;