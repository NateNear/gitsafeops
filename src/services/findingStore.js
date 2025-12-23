export const findingStore = {
  findings: [],

  add(newFindings) {
    this.findings.push(...newFindings);
  },

  list() {
    return this.findings;
  },

  clear() {
    this.findings = [];
  }
};
