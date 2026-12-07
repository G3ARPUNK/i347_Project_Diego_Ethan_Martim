<<<<<<< HEAD

=======
>>>>>>> d247ac5e38c7ef8eb36fc3d95500564974bc7327
const http = require("http");

const PORT = process.env.PORT || 3000;

const page = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello Docker</title>
<<<<<<< HEAD

  <style>
    body {
      font-family: sans-serif;
      display: grid;
      place-items: center;
      height: 100vh;
      margin: 0;
      background: #0f172a;
      color: #f8fafc;
    }

    .container {
      text-align: center;
    }

    h1 {
      font-size: 3rem;
    }

    #clock {
      font-size: 3rem;
      color: #38bdf8;
      font-weight: bold;
      margin: 20px;
    }

    select {
      padding: 12px;
      font-size: 1rem;
      border-radius: 8px;
      background: #1e293b;
      color: white;
      border: 1px solid #38bdf8;
      cursor: pointer;
    }
  </style>
</head>

<body>
  <div class="container">
    <h1>World Clock</h1>

    <p>Choisis une ville :</p>

    <select id="timezone">
      <option value="Europe/Zurich">Zurich 🇨🇭</option>
      <option value="Europe/Paris">Paris 🇫🇷</option>
      <option value="Europe/London">Londres 🇬🇧</option>
      <option value="Europe/Berlin">Berlin 🇩🇪</option>
      <option value="America/New_York">New York 🇺🇸</option>
      <option value="America/Los_Angeles">Los Angeles 🇺🇸</option>
      <option value="America/Sao_Paulo">São Paulo 🇧🇷</option>
      <option value="Asia/Tokyo">Tokyo 🇯🇵</option>
      <option value="Asia/Shanghai">Shanghai 🇨🇳</option>
      <option value="Asia/Dubai">Dubai 🇦🇪</option>
      <option value="Asia/Kolkata">Mumbai 🇮🇳</option>
      <option value="Australia/Sydney">Sydney 🇦🇺</option>
      <option value="Pacific/Auckland">Auckland 🇳🇿</option>
    </select>

    <div id="clock"></div>
  </div>

  <script>
    const timezoneSelect = document.getElementById("timezone");
    const clock = document.getElementById("clock");

    function updateClock() {
      const now = new Date();

      clock.textContent = now.toLocaleTimeString("fr-FR", {
        timeZone: timezoneSelect.value,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    timezoneSelect.addEventListener("change", updateClock);

    updateClock();
    setInterval(updateClock, 1000);
  </script>
=======
  <style>
    body { font-family: sans-serif; display: grid; place-items: center; height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
    h1 { font-size: 3rem; }
  </style>
</head>
<body>
  <h1>Tung tung tung sahur</h1>
>>>>>>> d247ac5e38c7ef8eb36fc3d95500564974bc7327
</body>
</html>`;

http
  .createServer((req, res) => {
<<<<<<< HEAD
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

=======
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
>>>>>>> d247ac5e38c7ef8eb36fc3d95500564974bc7327
    res.end(page);
  })
  .listen(PORT, "0.0.0.0", () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
