import React, { useState, ChangeEvent, FormEvent } from 'react';
import axios from 'axios';
import { EnquiryFormData, EnquiryResponse } from '../types';

interface EnquiryFormProps {
  propertyId: string;
  propertyTitle: string;
}

interface StatusState {
  type: 'success' | 'error' | '';
  message: string;
}

const EnquiryForm: React.FC<EnquiryFormProps> = ({ propertyId, propertyTitle }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<StatusState>({ type: '', message: '' });
  const [loading, setLoading] = useState<boolean>(false);

  const apiUrl = process.env.GATSBY_API_URL || 'http://localhost:3000/api';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    
    // Build payload explicitly - NO formData object
    const payload = {
      name: name,
      email: email,
      phone: phone,
      propertyId: propertyId,  // Direct from prop
      message: message
    };
    
    console.log('📤 FINAL PAYLOAD:', JSON.stringify(payload, null, 2));
    
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await axios.post<EnquiryResponse>(
        `${apiUrl}/enquiry`,
        payload
      );

      console.log('✅ Response:', response.data);

      if (response.data.success) {
        setStatus({
          type: 'success',
          message: 'Enquiry submitted successfully! We will contact you soon.'
        });
        // Reset form
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch (error) {
      const axiosError = error as any;
      console.error('❌ Error:', axiosError.response?.data);
      const errorMsg = axiosError.response?.data?.details || axiosError.response?.data?.error || 'Something went wrong. Please try again.';
      setStatus({
        type: 'error',
        message: errorMsg
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="enquiry-form">
      <h3>Enquire about {propertyTitle}</h3>
      
      {/* Show property ID being sent */}
      <div style={{ 
        background: '#d4edda', 
        padding: '8px 12px', 
        margin: '10px 0', 
        fontSize: '14px',
        borderRadius: '4px',
        fontFamily: 'monospace'
      }}>
        ✅ Property ID being sent: <strong>{propertyId}</strong>
      </div>
      
      {status.message && (
        <div className={`alert alert-${status.type}`}>
          {status.message}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Message *</label>
          <textarea
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Send Enquiry'}
        </button>
      </form>
    </div>
  );
};

export default EnquiryForm;