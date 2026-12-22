import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Display_Inventory, AddInventory } from "./to_inventory";

function App() {
  const [refresh, setRefresh] = useState(0);
  return (
    <div>
      <Display_Inventory refresh={refresh} />
      <hr />
      <AddInventory onAdded={() => setRefresh((r) => r + 1)} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
