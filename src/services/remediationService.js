import { githubClient } from "../config/githubClient.js";
import { logger } from "../utils/logger.js";

export const remediationService = {
  async archive(repo) {
    await githubClient.archiveRepo(repo);
    logger.warn(`Archived repo: ${repo}`);

    return { message: `Repository ${repo} archived` };
  }
};
