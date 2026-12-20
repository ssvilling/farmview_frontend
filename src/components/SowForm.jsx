import { useEffect, useState } from "react";
import { getSections, getEmptyPens, createSow } from "../api/api";

function SowForm({ farmId, onCreated }) {
  const [sections, setSections] = useState([]);
  const [pens, setPens] = useState([]);
  const [sectionId, setSectionId] = useState("");
  const [penId, setPenId] = useState("");
  const [earmark, setEarmark] = useState("");
  const [special, setSpecial] = useState("");
  const [virginId, setVirginId] = useState("");
  const [litter, setLitter] = useState("");
  const [tits, setTits] = useState("");
  const [lastEvent, setLastEvent] = useState("");
  const [lastEventDate, setLastEventDate] = useState("");
  const [error, setError] = useState(null);

  const today = new Date().toISOString().split("T")[0];
  const sectionName = sections.find((s) => String(s.id) === sectionId)?.name;
  const baseType = Number(litter || 0) > 0 ? "SOW" : "GILT";
  const type = sectionName === "FARROWING" && special ? special : baseType;

  useEffect(() => {
    setSections([]);
    setSectionId("");
    getSections(farmId)
      .then(setSections)
      .catch((e) => setError(e.message));
  }, [farmId]);

  useEffect(() => {
    setPens([]);
    setPenId("");
    if (sectionId) {
      getEmptyPens(farmId, sectionId)
        .then(setPens)
        .catch((e) => setError(e.message));
    }
  }, [farmId, sectionId]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    const sow = { earmark: Number(earmark), type, penId: Number(penId) };
    if (virginId !== "") sow.virginId = Number(virginId);
    if (litter !== "") sow.litter = Number(litter);
    if (tits !== "") sow.tits = Number(tits);
    if (lastEvent !== "" && lastEventDate !== "") {
      sow.lastEvent = lastEvent;
      sow.lastEventDate = lastEventDate;
    }
    try {
      await createSow(sow);
      setEarmark("");
      setVirginId("");
      setLitter("");
      setTits("");
      setLastEvent("");
      setLastEventDate("");
      setSpecial("");
      setPens(await getEmptyPens(farmId, sectionId));
      setPenId("");
      onCreated();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register sow</h2>

      <select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
        <option value="">Choose section</option>
        {sections.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <select value={penId} onChange={(e) => setPenId(e.target.value)}>
        <option value="">Choose pen</option>
        {pens.map((p) => (
          <option key={p.id} value={p.id}>
            Pen {p.label}
          </option>
        ))}
      </select>

      <input
        type="number"
        value={earmark}
        onChange={(e) => setEarmark(e.target.value)}
        placeholder="Earmark"
        required
      />

      <input
        type="number"
        value={litter}
        onChange={(e) => setLitter(e.target.value)}
        placeholder="Litter"
      />

      {sectionName === "FARROWING" ? (
        <select value={special} onChange={(e) => setSpecial(e.target.value)}>
          <option value="">{baseType}</option>
          <option value="A_SOW">A_SOW</option>
          <option value="CARE_SOW">CARE_SOW</option>
        </select>
      ) : (
        <span>Type: {type}</span>
      )}

      <input
        type="number"
        value={virginId}
        onChange={(e) => setVirginId(e.target.value)}
        placeholder="Virgin id"
      />
      <input
        type="number"
        value={tits}
        onChange={(e) => setTits(e.target.value)}
        placeholder="Tits"
      />

      <select value={lastEvent} onChange={(e) => setLastEvent(e.target.value)}>
        <option value="">Last event</option>
        <option value="INSEMINATION">Insemination</option>
        <option value="FARROWING">Farrowing</option>
        <option value="WEANING">Weaning</option>
      </select>
      <input
        type="date"
        max={today}
        value={lastEventDate}
        onChange={(e) => setLastEventDate(e.target.value)}
      />

      <button type="submit" disabled={!penId}>
        Register
      </button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default SowForm;