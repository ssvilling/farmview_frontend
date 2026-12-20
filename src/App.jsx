import { useState } from "react";
import Login from "./components/Login";
import FarmPicker from "./components/FarmPicker";
import SowForm from "./components/SowForm";
import SowList from "./components/SowList";

function App() {
  const [user, setUser] = useState(localStorage.getItem("username"));
  const [farm, setFarm] = useState(() => {
    const saved = localStorage.getItem("farm");
    return saved ? JSON.parse(saved) : null;
  });
  const [refresh, setRefresh] = useState(0);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("farm");
    setUser(null);
    setFarm(null);
  }

  function handleSelectFarm(selected) {
    localStorage.setItem("farm", JSON.stringify(selected));
    setFarm(selected);
  }

  function handleChangeFarm() {
    localStorage.removeItem("farm");
    setFarm(null);
  }

  if (!user) return <Login onLogin={setUser} />;
  if (!farm) return <FarmPicker onSelect={handleSelectFarm} />;

  return (
    <div>
      <p>
        Logged in as {user} - Farm: {farm.name}
      </p>
      <button onClick={handleChangeFarm}>Change farm</button>
      <button onClick={handleLogout}>Log out</button>
      <SowForm farmId={farm.id} onCreated={() => setRefresh(refresh + 1)} />
      <SowList farmId={farm.id} refresh={refresh} />
    </div>
  );
}

export default App;