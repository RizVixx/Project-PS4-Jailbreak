import Head from 'next/head';

export default function Home() {
  const handleInject = async () => {
    const res = await fetch('/api/inject', {
      method: 'POST',
      body: JSON.stringify({ fw: '14.05', payload: 'base64string...' })
    });
    const data = await res.json();
    alert(`Injected via ${data.lang}!`);
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>PS4 Jailbreak</h1>
      <button onClick={handleInject}>INJECT PAYLOAD</button>
    </div>
  );
}