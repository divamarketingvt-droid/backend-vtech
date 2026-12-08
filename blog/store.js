/* =========================================================
   BLOG STORE — reads/writes blog posts, categories and settings

   WHY THE DATA LIVES OUTSIDE THE PROJECT FOLDER
   ---------------------------------------------------------
   Hostinger rebuilds the app folder from GitHub on every deploy.
   Anything the admin panel wrote inside the project (data/blog-posts.js,
   public/uploads/blog/*) was replaced by the copy in the repo — usually
   an empty list — so published posts "disappeared" and dropped out of
   the sitemap. Live data is now kept in BLOG_DATA_DIR (default:
   ~/verifitech-blog-data), which deploys never touch.

   The files in data/ are only used as the starting content the first
   time the server runs with an empty BLOG_DATA_DIR.
   Login accounts (data/blog-config.js) stay in the repo.
========================================================= */

const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const SEED_DIR = path.join(ROOT, "data");
const CONFIG_FILE = path.join(SEED_DIR, "blog-config.js");

const DATA_DIR = path.resolve(process.env.BLOG_DATA_DIR || path.join(os.homedir(), "verifitech-blog-data"));
const UPLOAD_DIR = path.join(DATA_DIR, "uploads", "blog");
const BACKUP_DIR = path.join(DATA_DIR, "backups");
const BACKUPS_TO_KEEP = 50;

const FILES = {
  posts: { file: path.join(DATA_DIR, "blog-posts.json"), seed: "blog-posts.js", fallback: [] },
  categories: { file: path.join(DATA_DIR, "blog-categories.json"), seed: "blog-categories.js", fallback: [] },
  settings: { file: path.join(DATA_DIR, "blog-settings.json"), seed: "blog-settings.js", fallback: {} }
};

const DEFAULT_SETTINGS = {
  headCode: "",
  footerCode: "",
  defaultExternalRel: "dofollow",
  externalNewTab: true,
  sitemapIncludeStatic: true,
  sitemapExclude: [],
  postChangefreq: "monthly",
  postPriority: "0.7"
};

/* ---------- first run: create the folder and copy the starting content ---------- */

function loadSeed(name, fallback) {
  const file = path.join(SEED_DIR, name);
  try {
    delete require.cache[require.resolve(file)];
    return require(file);
  } catch {
    return fallback;
  }
}

function init() {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  for (const { file, seed, fallback } of Object.values(FILES)) {
    if (!fs.existsSync(file)) writeJson(file, loadSeed(seed, fallback));
  }
  // Move images uploaded before this change (still in public/uploads/blog) to the safe folder
  const legacyUploads = path.join(ROOT, "public", "uploads", "blog");
  if (fs.existsSync(legacyUploads)) {
    for (const name of fs.readdirSync(legacyUploads)) {
      if (name.startsWith(".")) continue;
      const dest = path.join(UPLOAD_DIR, name);
      if (!fs.existsSync(dest)) fs.copyFileSync(path.join(legacyUploads, name), dest);
    }
  }
  console.log(`📝 Blog data folder: ${DATA_DIR}`);
}

/* ---------- read / write ---------- */

function writeJson(file, data) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmp, file); // atomic replace
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (err) {
    if (err.code !== "ENOENT") console.error(`❌ Could not read ${file}:`, err.message);
    return fallback;
  }
}

// Keep a copy of the previous version before every change, so nothing is ever lost for good
function backup(file) {
  if (!fs.existsSync(file)) return;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const base = path.basename(file, ".json");
  try {
    fs.copyFileSync(file, path.join(BACKUP_DIR, `${base}-${stamp}.json`));
    const old = fs.readdirSync(BACKUP_DIR).filter((n) => n.startsWith(base + "-")).sort();
    old.slice(0, Math.max(0, old.length - BACKUPS_TO_KEEP)).forEach((n) => fs.unlinkSync(path.join(BACKUP_DIR, n)));
  } catch (err) {
    console.error("⚠️  Blog backup failed:", err.message);
  }
}

function save(kind, data) {
  const { file } = FILES[kind];
  backup(file);
  writeJson(file, data);
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

// .env values win over data/blog-config.js
let tempSecret;
function getConfig() {
  delete require.cache[require.resolve(CONFIG_FILE)];
  const cfg = { ...require(CONFIG_FILE) };
  if (process.env.SITE_URL) cfg.siteUrl = process.env.SITE_URL.replace(/\/+$/, "");
  if (process.env.BLOG_SESSION_HOURS) cfg.sessionHours = Number(process.env.BLOG_SESSION_HOURS) || cfg.sessionHours;
  cfg.sessionSecret = process.env.BLOG_JWT_SECRET || cfg.sessionSecret;
  if (!cfg.sessionSecret || cfg.sessionSecret.length < 32) {
    if (!tempSecret) {
      tempSecret = crypto.randomBytes(48).toString("base64url");
      console.warn("⚠️  BLOG_JWT_SECRET missing/short in .env — using a temporary one (admins are logged out on every restart).");
    }
    cfg.sessionSecret = tempSecret;
  }
  return cfg;
}

const getPosts = () => readJson(FILES.posts.file, []);
const savePosts = (posts) => save("posts", posts);

const getCategories = () => readJson(FILES.categories.file, []);
const saveCategories = (cats) => save("categories", cats);

const getSettings = () => ({ ...DEFAULT_SETTINGS, ...readJson(FILES.settings.file, {}) });
const saveSettings = (settings) => save("settings", settings);

init();

module.exports = {
  DATA_DIR,
  UPLOAD_DIR,
  slugify,
  getSettings,
  saveSettings,
  getConfig,
  getPosts,
  savePosts,
  getCategories,
  saveCategories
};
