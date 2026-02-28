import crypto from "./config.js";

const app = await crypto();

function getKey(key) {
  return app.createHash("sha256").update(key).digest();
}

console.log(getKey("nabilaapuspitasari").toString("hex"));
