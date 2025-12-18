const express = require("express");
const { exec } = require("child_process");

const app = express();
app.use(express.json());

// ✅ GET route (health check)
app.get("/", (req, res) => {
  res.send("Webhook server is running");
});

// ✅ POST route (GitHub webhook)
app.post("/webhook", (req, res) => {
  exec("bash ../dc.sh", (err, stdout, stderr) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Deploy failed");
    }
    console.log(stdout);
    res.send("Deployed successfully");
  });
});

// ✅ listen
app.listen(9000, "0.0.0.0", () => {
  console.log("Webhook listening on port 9000");
});
