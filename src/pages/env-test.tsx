import React from 'react';
import Layout from '../components/Layout';

const EnvTestPage: React.FC = () => {
  return (
    <Layout title="Env Test">
      <div className="container">
        <h1>Environment Variable Test</h1>
        <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '8px' }}>
          {`GATSBY_API_URL: ${process.env.GATSBY_API_URL || 'NOT FOUND'}`}
        </pre>
        <p>
          {process.env.GATSBY_API_URL 
            ? '✅ Environment variable is working!' 
            : '❌ Environment variable not found. Check .env.development file'}
        </p>
      </div>
    </Layout>
  );
};

export default EnvTestPage;