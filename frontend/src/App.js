import { useEffect, useState } from 'react';

function App() {

  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    fetch('http://localhost:5000/api/message')
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <div style={{ padding: '40px' }}>
      <h1>Two Tier Application</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;
