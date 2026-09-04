import React, { useState } from 'react';
import Head from 'next/head';

export default function DreamHomeFinder() {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({});

  const handleSelection = (key, value) => {
    setPreferences({ ...preferences, [key]: value });
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting Buyer Profile to CRM:", preferences);
    setStep(4);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
      <Head>
        <title>Dream Home Finder | Excel Legacy Realty Group</title>
      </Head>

      <h2 style={{ marginBottom: '30px' }}>Dream Home Finder Quiz</h2>

      {step < 4 && (
        <div style={{ background: '#eee', height: '10px', borderRadius: '5px', marginBottom: '40px', overflow: 'hidden' }}>
          <div style={{ background: '#0056b3', height: '100%', width: `${(step / 3) * 100}%`, transition: 'width 0.3s' }}></div>
        </div>
      )}

      {step === 1 && (
        <div>
          <h3>Question 1: What is your ideal vibe?</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '30px' }}>
            <button onClick={() => handleSelection('vibe', 'Suburban Quiet')} style={btnStyle}>Suburban Quiet</button>
            <button onClick={() => handleSelection('vibe', 'Downtown Walkable')} style={btnStyle}>Downtown Walkable</button>
            <button onClick={() => handleSelection('vibe', 'Acreage/Rural')} style={btnStyle}>Acreage / Rural</button>
            <button onClick={() => handleSelection('vibe', 'Waterfront')} style={btnStyle}>Waterfront</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Question 2: What is your estimated budget?</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '30px' }}>
            <button onClick={() => handleSelection('budget', 'Under $250k')} style={btnStyle}>Under $250k</button>
            <button onClick={() => handleSelection('budget', '$250k - $400k')} style={btnStyle}>$250k - $400k</button>
            <button onClick={() => handleSelection('budget', '$400k - $750k')} style={btnStyle}>$400k - $750k</button>
            <button onClick={() => handleSelection('budget', '$750k+')} style={btnStyle}>$750k+</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Almost done! Where should we send your matched listings?</h3>
          <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '30px', alignItems: 'center' }}>
            <input type="text" placeholder="Full Name" required onChange={(e) => setPreferences({...preferences, name: e.target.value})} style={inputStyle} />
            <input type="email" placeholder="Email Address" required onChange={(e) => setPreferences({...preferences, email: e.target.value})} style={inputStyle} />
            <input type="tel" placeholder="Phone Number" required onChange={(e) => setPreferences({...preferences, phone: e.target.value})} style={inputStyle} />
            <button type="submit" style={{ padding: '15px 30px', fontSize: '1.1em', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '80%' }}>
              Send My Matches
            </button>
          </form>
        </div>
      )}

      {step === 4 && (
        <div style={{ padding: '40px 0' }}>
          <h2>Success!</h2>
          <p style={{ fontSize: '1.2em' }}>We are building your custom list of off-market and active properties that match your vibe ({preferences.vibe}).</p>
          <p>Check your email inbox shortly!</p>
        </div>
      )}
    </div>
  );
}

const btnStyle = {
  padding: '20px',
  fontSize: '1em',
  background: '#f8f9fa',
  border: '2px solid #0056b3',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  color: '#0056b3'
};

const inputStyle = {
  padding: '15px',
  width: '80%',
  fontSize: '1em',
  borderRadius: '5px',
  border: '1px solid #ccc'
};