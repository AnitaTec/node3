import fs from "node:fs/promises";

async function main() {
  try {
    await fs.mkdir("myFolder");
    console.log("Folder created");

    await fs.rm("myFolder");
    console.log("Folder removed");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
