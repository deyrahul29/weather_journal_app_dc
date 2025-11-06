const API_BASE = "http://localhost:5000";

async function getWeather() {
  const city = document.getElementById("city").value;
  const res = await fetch(`${API_BASE}/weather/${city}`);
  const data = await res.json();
  if (data.error) {
    document.getElementById("weather").innerText = "City not found!";
    return;
  }
  document.getElementById("weather").innerText =
    `${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`;
}

async function saveEntry() {
  const city = document.getElementById("city").value;
  const note = document.getElementById("note").value;

  await fetch(`${API_BASE}/journal`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ city, note })
  });

  loadEntries();
}

async function loadEntries() {
  const res = await fetch(`${API_BASE}/journal`);
  const data = await res.json();
  const list = document.getElementById("entries");
  list.innerHTML = "";
  data.forEach(e => {
    const li = document.createElement("li");
    li.textContent = `${e.city} - ${e.note} (${e.created_at})`;
    list.appendChild(li);
  });
}

loadEntries();
