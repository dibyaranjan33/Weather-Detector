let map, userMarker, searchMarker;
let followMe = true;

// Initialize map
map = L.map("map").setView([20, 0], 2);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// Toggle follow me
function toggleFollow() {
  followMe = !followMe;
  document.querySelector("button[onclick='toggleFollow()']").innerText =
    `📡 Follow Me: ${followMe ? "ON" : "OFF"}`;
}

// Update user marker
function updateUserMarker(lat, lon) {
  if (!userMarker) {
    userMarker = L.marker([lat, lon], {icon: L.icon({iconUrl: 'https://cdn-icons-png.flaticon.com/512/64/64113.png', iconSize: [25, 25]})}).addTo(map).bindPopup("You are here");
  } else {
    userMarker.setLatLng([lat, lon]);
  }

  if (followMe) {
    map.setView([lat, lon], 15);
  }

  document.getElementById("status").innerText = `📍 Your Location → Latitude: ${lat}, Longitude: ${lon}`;
}

// Watch real-time user location
if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      updateUserMarker(lat, lon);
    },
    err => {
      document.getElementById("status").innerText = "⚠️ Error: " + err.message;
    },
    { enableHighAccuracy: true }
  );
} else {
  document.getElementById("status").innerText = "❌ Geolocation not supported by your browser.";
}

// Search for any location
function searchLocation() {
  const location = document.getElementById("location-input").value;
  if (!location) {
    alert("Please enter a location name!");
    return;
  }

  fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}`)
    .then(res => res.json())
    .then(data => {
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);

        if (!searchMarker) {
          searchMarker = L.marker([lat, lon], {icon: L.icon({iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', iconSize: [25, 25]})}).addTo(map);
        } else {
          searchMarker.setLatLng([lat, lon]);
        }

        map.setView([lat, lon], 14);
        searchMarker.bindPopup(location).openPopup();
        followMe = false;
        document.querySelector("button[onclick='toggleFollow()']").innerText = "📡 Follow Me: OFF";

      } else {
        alert("❌ Location not found!");
      }
    })
    .catch(err => {
      console.error(err);
      alert("⚠️ Error fetching location.");
    });
}
