/**
 * Visual comparison helper for Playwright screenshot tests.
 *
 * Usage: Referenced by the ui-testing skill.
 * The agent should adapt this logic based on the project's visual testing setup.
 *
 * This script provides utilities for comparing screenshots
 * and generating diff reports.
 */

const { existsSync, mkdirSync, writeFileSync } = require("fs");
const { join, dirname } = require("path");

const BASELINE_DIR = "__visual_baselines__";
const DIFF_DIR = "__visual_diffs__";

/**
 * Get the baseline screenshot path for a given test name.
 * @param {string} testDir - Directory of the test file
 * @param {string} name - Screenshot name (e.g., "button-primary-desktop")
 * @returns {string} Absolute path to baseline image
 */
function getBaselinePath(testDir, name) {
  return join(testDir, BASELINE_DIR, `${name}.png`);
}

/**
 * Get the diff output path for a failed comparison.
 * @param {string} testDir - Directory of the test file
 * @param {string} name - Screenshot name
 * @returns {string} Absolute path to diff image
 */
function getDiffPath(testDir, name) {
  return join(testDir, DIFF_DIR, `${name}-diff.png`);
}

/**
 * Ensure the baseline directory exists.
 * @param {string} testDir - Directory of the test file
 */
function ensureBaselineDir(testDir) {
  const dir = join(testDir, BASELINE_DIR);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

/**
 * Ensure the diff directory exists.
 * @param {string} testDir - Directory of the test file
 */
function ensureDiffDir(testDir) {
  const dir = join(testDir, DIFF_DIR);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

/**
 * Save a screenshot as a new baseline.
 * @param {string} testDir - Directory of the test file
 * @param {string} name - Screenshot name
 * @param {Buffer} screenshot - PNG buffer
 */
function saveBaseline(testDir, name, screenshot) {
  ensureBaselineDir(testDir);
  writeFileSync(getBaselinePath(testDir, name), screenshot);
}

/**
 * Check if a baseline exists for the given test.
 * @param {string} testDir - Directory of the test file
 * @param {string} name - Screenshot name
 * @returns {boolean}
 */
function hasBaseline(testDir, name) {
  return existsSync(getBaselinePath(testDir, name));
}

module.exports = {
  BASELINE_DIR,
  DIFF_DIR,
  getBaselinePath,
  getDiffPath,
  ensureBaselineDir,
  ensureDiffDir,
  saveBaseline,
  hasBaseline,
};
