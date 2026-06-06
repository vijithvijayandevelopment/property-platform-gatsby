import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import { Enquiry, EnquiriesResponse } from '../types';

const EnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async (): Promise<void> => {
    try {
      const response = await axios.get<EnquiriesResponse>(
        `${process.env.GATSBY_API_URL}/enquiries?limit=20`
      );
      if (response.data.success) {
        setEnquiries(response.data.data);
      }
    } catch (err) {
      setError('Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status: string): string => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'processed': return 'status-processed';
      case 'failed': return 'status-failed';
      default: return '';
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout title="My Enquiries">
      <div className="container">
        <h1>My Enquiries</h1>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        {enquiries.length === 0 ? (
          <div className="loading">
            <p>No enquiries yet. Browse properties and submit an enquiry.</p>
          </div>
        ) : (
          <div className="enquiries-list">
            {enquiries.map((enquiry) => (
              <div key={enquiry.id} className="enquiry-item">
                <div className="enquiry-header">
                  <strong>Property ID:</strong> {enquiry.propertyId}
                  <span className={`status ${getStatusClass(enquiry.status)}`}>
                    {enquiry.status}
                  </span>
                </div>
                <div className="enquiry-details">
                  <p><strong>Name:</strong> {enquiry.name}</p>
                  <p><strong>Email:</strong> {enquiry.email}</p>
                  <p><strong>Date:</strong> {new Date(enquiry.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <style>{`
        .enquiries-list {
          margin-top: 2rem;
        }
        .enquiry-item {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1rem;
        }
        .enquiry-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.5rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid #eee;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .status {
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
        }
        .status-pending {
          background: #ffc107;
          color: #333;
        }
        .status-processed {
          background: #28a745;
          color: white;
        }
        .status-failed {
          background: #dc3545;
          color: white;
        }
        .loading {
          text-align: center;
          padding: 2rem;
        }
        .alert {
          padding: 1rem;
          border-radius: 4px;
          margin-bottom: 1rem;
        }
        .alert-error {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }
      `}</style>
    </Layout>
  );
};

export default EnquiriesPage;