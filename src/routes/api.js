import express from "express";
import { githubClient } from "../config/githubClient.js";
import { detectionService } from "../services/detectionService.js";
import { findingStore } from "../services/findingStore.js";
import { remediationService } from "../services/remediationService.js";

const router = express.Router();

// ----------- RESCAN (MAIN PIPELINE) -----------
router.post("/rescan", async (req, res) => {
  findingStore.clear();

  const repos = await githubClient.fetchRepositories();
  const findings = await detectionService.analyze(repos, githubClient);

  findingStore.add(findings);

  res.json({
    total_findings: findings.length,
    findings
  });
});

// ----------- LIST FINDINGS -----------
router.get("/findings", (req, res) => {
  res.json(findingStore.list());
});

// ----------- REMEDIATE -----------
router.post("/remediate/:repo", async (req, res) => {
  const repo = req.params.repo;
  const result = await remediationService.archive(repo);
  res.json(result);
});

export default router;
