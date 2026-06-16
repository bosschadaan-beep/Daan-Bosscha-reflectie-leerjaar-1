import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support larger JSON payloads for base64 image data
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ limit: "25mb", extended: true }));

  // API Endpoint to permanently save the profile picture to the source folder
  app.post("/api/upload-profile", (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        return res.status(400).json({ error: "Geen afbeelding data meegegeven." });
      }

      // Decode the data URL (e.g. data:image/jpeg;base64,...)
      const matches = image.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ error: "Ongeldig afbeeldingsformaat." });
      }

      const base64Data = matches[2];
      const buffer = Buffer.from(base64Data, "base64");

      // Save over the default profile image
      const targetPath = path.join(process.cwd(), "src", "assets", "images", "daan_profile_1781200629483.jpg");

      // Ensure directory exists
      const dir = path.dirname(targetPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(targetPath, buffer);
      console.log(`[Server] Nieuwe profielfoto opgeslagen op: ${targetPath}`);

      return res.json({ success: true, path: "/src/assets/images/daan_profile_1781200629483.jpg" });
    } catch (error: any) {
      console.error("[Server] Fout bij opslaan profielfoto:", error);
      return res.status(500).json({ error: error.message || "Fout bij opslaan." });
    }
  });

  // Vite middleware for rendering the frontend assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server gestart op http://0.0.0.0:${PORT}`);
  });
}

startServer();
