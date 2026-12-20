import { useEffect, useState } from "react";
import { getSections, getSows } from "../api/api";

function SowList({ farmId, refresh }) {
  const [sows, setSows] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const sections = await getSections(farmId);
        const lists = await Promise.all(sections.map((s) => getSows(s.id)));
        setSows(lists.flat().sort((a, b) => a.earmark - b.earmark));
      } catch (e) {
        setError(e.message);
      }
    }
    load();
  }, [farmId, refresh]);

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Sows ({sows.length})</h2>
      <table>
        <thead>
          <tr>
            <th>Earmark</th>
            <th>Type</th>
            <th>Section</th>
            <th>Pen</th>
            <th>Litter</th>
            <th>Last event</th>
            <th>Date</th>
            <th>Days</th>
          </tr>
        </thead>
        <tbody>
          {sows.map((s) => (
            <tr key={s.earmark}>
              <td>{s.earmark}</td>
              <td>{s.type}</td>
              <td>{s.section}</td>
              <td>{s.penLabel}</td>
              <td>{s.litter}</td>
              <td>{s.lastEvent}</td>
              <td>{s.lastEventDate}</td>
              <td>{s.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SowList;