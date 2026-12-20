import { useEffect, useState } from "react";
import { getFarms } from "../api/api";

function FarmPicker({ onSelect }) {
  const [farms, setFarms] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getFarms()
      .then(setFarms)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div>
      <h2>Choose farm</h2>
      {error && <p>{error}</p>}
      {farms.length === 0 && !error && <p>No farms yet</p>}
      <ul>
        {farms.map((f) => (
          <li key={f.id}>
            <button onClick={() => onSelect(f)}>{f.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FarmPicker;