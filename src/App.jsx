import { useEffect, useState } from "react";
import { getHealth } from "./api/api";

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getHealth();
        setHealth(data);
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (!health) return <p>Loading...</p>;
  return <p>Backend status: {health.status}</p>;
}

export default App;