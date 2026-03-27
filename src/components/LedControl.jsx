import { sendMessage } from "../services/websocket";

function LedControl({ led }) {
  const toggleLed = () => {
    sendMessage({ led: !led });
  };

  return (
    <div className="card">
      <h2>LED Control</h2>
      <button
        onClick={toggleLed}
        className={`button ${led ? "button-on" : "button-off"}`}
      >
        {led ? "Allumer" : "Éteindre"}
      </button>
    </div>
  );
}

export default LedControl;