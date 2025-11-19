// --- CONNECT TO WEBSOCKET SERVER ---
const ws = new WebSocket("ws://localhost:8080");

// TELEMETRY ELEMENTS
const alt = document.getElementById("alt");
const spd = document.getElementById("spd");
const bat = document.getElementById("bat");
const latEl = document.getElementById("lat");
const lonEl = document.getElementById("lon");
const timeEl = document.getElementById("time");

// --- MAP SETUP ---
const map = L.map("map").setView([25.45, 86.12], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
}).addTo(map);

// Drone Marker
let marker = L.marker([25.45, 86.12]).addTo(map);

// --- RECEIVE LIVE DATA ---
ws.onmessage = (msg) => {
  const data = JSON.parse(msg.data);

  // Update UI
  alt.innerHTML = `Altitude: ${data.altitude} m`;
  spd.innerHTML = `Speed: ${data.speed} m/s`;
  bat.innerHTML = `Battery: ${data.battery}%`;
  latEl.innerHTML = `Lat: ${data.lat}`;
  lonEl.innerHTML = `Lon: ${data.lon}`;
  timeEl.innerHTML = `Time: ${new Date(data.timestamp).toLocaleTimeString()}`;

  // Update map
  const newPos = [data.lat, data.lon];
  marker.setLatLng(newPos);
  map.panTo(newPos);
};

// --- CONNECTION OPEN ---
ws.onopen = () => {
  console.log("Connected to WebSocket ✔");
};

// --- ERROR ---
ws.onerror = () => {
  console.log("❌ WebSocket connection error");
};
