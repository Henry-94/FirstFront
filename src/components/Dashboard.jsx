import { useEffect, useState } from "react";
import { connectWebSocket } from "../services/websocket";
import HumidityCard from "./HumidityCard";
import LedControl from "./LedControl";

function Dashboard() {
  const [humidity, setHumidity] = useState(0);
  const [led, setLed] = useState(false);

  useEffect(() => {
    connectWebSocket((data) => {
      if (data.humidity !== undefined) {
        setHumidity(data.humidity);
      }

      if (data.led !== undefined) {
        setLed(data.led);
      }
    });
  }, []);

  return (
    <div className="container">
      <h1 className="title">IoT Dashboard</h1>

      <HumidityCard humidity={humidity} />
      <LedControl led={led} />
    </div>
  );
}

export default Dashboard;