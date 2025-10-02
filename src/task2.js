import fs from "node:fs/promises";

async function main() {
  try {
    await fs.writeFile("info.txt", "Node.js is awesome!");
    console.log("File written successfully");

    const content = await fs.readFile("info.txt", "utf-8");
    console.log("File content:", content);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
