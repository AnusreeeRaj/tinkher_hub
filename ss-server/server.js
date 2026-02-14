const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/sos", (req, res) => {
  const { message } = req.body;

  console.log("🚨 SOS Received:", message);

  // Simulate processing
  setTimeout(() => {
    res.json({
      status: "ACKNOWLEDGED",
      responseMessage: "Help is on the way. Stay safe."
    });
  }, 2000);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
