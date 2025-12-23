import { logger } from "../utils/logger.js";

export const detectionService = {
  async analyze(repos, client) {
    const findings = [];

    for (const repo of repos) {
      
      // ------ 1. PUBLIC REPOSITORIES ------
      if (!repo.private) {
        findings.push({
          id: repo.id,
          repo: repo.name,
          type: "PUBLIC_REPO",
          severity: 9,
          description: "Repository is public and exposes code."
        });
      }

      // ------ 2. MISSING BRANCH PROTECTIONS ------
      const protection = await client.fetchBranchProtection(repo.name, repo.default_branch);

      if (!protection) {
        findings.push({
          id: repo.id,
          repo: repo.name,
          type: "NO_BRANCH_PROTECTION",
          severity: 7,
          description: "Branch protection missing on default branch."
        });
      }

      // ------ 3. ARCHIVAL RISK ------
      if (repo.archived) {
        findings.push({
          id: repo.id,
          repo: repo.name,
          type: "ARCHIVED_REPO_ACTIVE",
          severity: 5,
          description: "Repo is archived but still present."
        });
      }
    }

    logger.info(`Detected ${findings.length} findings`);
    return findings;
  }
};
