export default async function crypto() {
  try {
    return await import("node:crypto");
  } catch (err) {
    console.log("unsuported crypto module: " + err.message);
  }
}
