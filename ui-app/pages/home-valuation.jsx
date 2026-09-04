import React, { useState } from 'react';
import Head from 'next/head';

export default function HomeValuation() {
  const [address, setAddress] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    if (address.trim() !== '') {
      setIsModalOpen(true);
    }
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting to CRM Webhook:", { address, ...formData, source: 'Website_Home_Valuation' });
    setIsModalOpen(false);
    setIsSubmitted(true);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Head>
        <title>Free Home Valuation | Excel Legacy Realty Group</title>
      </Head>

      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '10px', borderBottom: '1px solid #ccc' }}>
        <h2 style={{ margin: 0 }}>Excel Legacy Realty Group</h2>
        <span>Menu ☰</span>
      </header>

      {isSubmitted ? (
        <div style={{ textAlign: 'center', padding: '50px 20px' }}>
          <h2>Success! We found your property.</h2>
          <p style={{ fontSize: '1.2em' }}>Estimated Baseline: <strong>$350,000 - $380,000</strong></p>
          <p>Hank Mendez is reviewing your specific details and will email your precise, expert-reviewed valuation shortly.</p>
        </div>
      ) : (
        <>
          <section style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div style={{ background: '#eee', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#666' }}>
              [ Hero Image: High-end SE Michigan Home ]
            </div>

            <h1 style={{ fontSize: '2.5em', marginBottom: '10px' }}>What is Your Home Worth?</h1>
            <p style={{ fontSize: '1.2em', color: '#555', marginBottom: '30px' }}>Get an instant baseline valuation for your Macomb or Oakland County home.</p>

            <form onSubmit={handleInitialSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
              <input
                type="text"
                placeholder="Enter your property address..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={{ padding: '15px', width: '80%', maxWidth: '500px', fontSize: '1.1em', borderRadius: '5px', border: '1px solid #ccc' }}
                required
              />
              <button type="submit" style={{ padding: '15px 30px', fontSize: '1.1em', background: '#0056b3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                GET MY FREE VALUATION
              </button>
            </form>
          </section>

          <section style={{ borderTop: '1px solid #eee', paddingTop: '30px' }}>
            <h3>Why Trust Our Valuation?</h3>
            <ul style={{ lineHeight: '1.6', color: '#444' }}>
              <li><strong>Real-time MLS Data:</strong> We don't rely on outdated public tax records.</li>
              <li><strong>Local Expertise:</strong> Decades of experience specifically in Southeast Michigan.</li>
              <li><strong>No Pressure:</strong> Just facts to help you make informed decisions.</li>
            </ul>
          </section>
        </>
      )}

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '90%', maxWidth: '400px' }}>
            <h3>We found your property!</h3>
            <p>Where should we send your full report?</p>
            <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input type="text" placeholder="Full Name" required onChange={(e) => setFormData({...formData, name: e.target.value})} style={{ padding: '10px' }} />
              <input type="email" placeholder="Email Address" required onChange={(e) => setFormData({...formData, email: e.target.value})} style={{ padding: '10px' }} />
              <input type="tel" placeholder="Phone Number" required onChange={(e) => setFormData({...formData, phone: e.target.value})} style={{ padding: '10px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px', background: '#ccc', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>View Report</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}