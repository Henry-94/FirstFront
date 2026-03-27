function HumidityCard({ humidity }) {
  return (
    <div className="card">
      <h2>Humidité du sol</h2>
      <p>{humidity} %</p>
    </div>
  );
}

export default HumidityCard;