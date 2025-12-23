import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import apiRoutes from "./routes/api.js";
import { logger } from "./utils/logger.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
console.log("directory name", __dirname);

const app = express();
app.use(express.json());

app.use("/api", apiRoutes);

const distPath = path.join(__dirname, "../dist");
app.use(express.static(distPath));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(process.env.PORT || 3000, () => {
  logger.info(`GitSafeOps running on port ${process.env.PORT}`);
});
