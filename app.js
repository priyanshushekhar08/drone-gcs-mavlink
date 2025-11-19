const root = document.getElementById('root');

const ws = new WebSocket("ws://localhost:8080");

ws.onmessage = (msg)=>{
  const data = JSON.parse(msg.data);
  root.innerHTML = `
    <h2>Telemetry Data</h2>
    <p>Altitude: ${data.altitude} m</p>
    <p>Speed: ${data.speed} m/s</p>
    <p>Battery: ${data.battery}%</p>
    <p>Lat: ${data.lat}</p>
    <p>Lon: ${data.lon}</p>
    <p>Time: ${new Date(data.timestamp).toLocaleTimeString()}</p>
  `;
};