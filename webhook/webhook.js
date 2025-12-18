const http = require("http");
const { exec } = require("child_process");

http.createServer((req, res) => {
  if (req.method === "POST") {
    exec("/home/ibyte/devops-setup/wordpress-docker/dc.sh",
      (err, stdout, stderr) => {
        console.log(stdout);
      }
    );
    res.end("Deployment Triggered");
  } else {
    res.end("Apache Webhook Running");
  }
}).listen(9000, () => {
  console.log("Webhook running on port 9000");
});
