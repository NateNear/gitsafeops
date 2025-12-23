import axios from "axios";

const github = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json"
  },
  timeout: 10000
});

// ---------- MOCK DATA FOR INTERVIEW ----------
const mockRepos = [
  {
    id: 1,
    name: "public-repo",
    private: false,
    default_branch: "main",
    protections: null,
    archived: false
  },
  {
    id: 2,
    name: "backend-service",
    private: true,
    default_branch: "main",
    protections: { required_reviews: false },
    archived: false
  }
];

export const githubClient = {
  async fetchRepositories() {
    if (process.env.MOCK_MODE === "true") {
      return mockRepos;
    }

    const res = await github.get(`/orgs/${process.env.GITHUB_ORG}/repos`);
    return res.data;
  },

  async fetchBranchProtection(repo, branch) {
    if (process.env.MOCK_MODE === "true") {
      return repo.protections;
    }

    try {
      const res = await github.get(
        `/repos/${process.env.GITHUB_ORG}/${repo}/branches/${branch}/protection`
      );
      return res.data;
    } catch {
      return null; // no protection
    }
  },

  async archiveRepo(repoName) {
    if (process.env.MOCK_MODE === "true") {
      console.log(`[MOCK] Archived repo: ${repoName}`);
      return;
    }

    await github.patch(`/repos/${process.env.GITHUB_ORG}/${repoName}`, {
      archived: true
    });
  }
};
