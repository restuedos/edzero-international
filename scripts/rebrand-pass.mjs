#!/usr/bin/env node
/**
 * Controlled rebrand / domain-alignment pass for EDZero International.
 *
 * Passes (ordered, longest-first within each group):
 *  1) Legacy IJEF → EDZero International
 *  2) Intermediate nested hosts (cms.lpk.edzero.*) → flat siblings (cms.edzero.*)
 *  3) Email / infra cleanup
 *
 * Skips: node_modules, build artifacts, legacy docs, brand brief, this script, binaries.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");

const SKIP_DIR_NAMES = new Set([
  "node_modules",
  ".next",
  ".git",
  ".strapi",
  "dist",
  "build",
  "coverage",
]);

const SKIP_PATH_PREFIXES = [
  "docs/legacy-ijef",
  "scripts/rebrand-pass.mjs",
  "EDZero International — Brand Description.md",
  "EDZero International/",
];

const SKIP_EXT = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".ico",
  ".pdf",
  ".odt",
  ".zip",
  ".pem",
  ".woff",
  ".woff2",
  ".ttf",
  ".eot",
  ".mp4",
  ".lock",
  ".tsbuildinfo",
]);

/** @type {Array<[string, string]>} */
const REPLACEMENTS = [
  // --- Intermediate nested domains → flat siblings (current target) ---
  ["cms.lpk.edzero.co.id", "cms.edzero.co.id"],
  ["s3.lpk.edzero.co.id", "s3.edzero.co.id"],
  ["minio.lpk.edzero.co.id", "minio.edzero.co.id"],
  ["pgadmin.lpk.edzero.co.id", "pgadmin.edzero.co.id"],
  ["cms.lpk.edzero.test", "cms.edzero.test"],
  ["s3.lpk.edzero.test", "s3.edzero.test"],
  ["minio.lpk.edzero.test", "minio.edzero.test"],
  ["pgadmin.lpk.edzero.test", "pgadmin.edzero.test"],
  // Accidental email domain from earlier pass (ijefcorp.id → lpk.edzero.co.id)
  ["@lpk.edzero.co.id", "@edzero.co.id"],

  // --- Original IJEF domains → current target ---
  ["www.ijefcorp.id", "lpk.edzero.co.id"],
  ["cms.ijefcorp.id", "cms.edzero.co.id"],
  ["s3.ijefcorp.id", "s3.edzero.co.id"],
  ["minio.ijefcorp.id", "minio.edzero.co.id"],
  ["ijefcorp.id", "lpk.edzero.co.id"],
  ["www.ijefcorp.test", "lpk.edzero.test"],
  ["cms.ijefcorp.test", "cms.edzero.test"],
  ["s3.ijefcorp.test", "s3.edzero.test"],
  ["minio.ijefcorp.test", "minio.edzero.test"],
  ["pgadmin.ijefcorp.test", "pgadmin.edzero.test"],
  ["ijefcorp.test", "lpk.edzero.test"],

  // Emails
  ["@ijefcorp.com", "@edzero.co.id"],
  ["@ijefcorp.id", "@edzero.co.id"],
  ["@ijefcorp.test", "@edzero.test"],

  // Package / infra identifiers
  ["IJEF_DOCKER_STACK", "EDZERO_DOCKER_STACK"],
  ["ijef_compose", "edzero_compose"],
  ["ijef_pgadmin_data", "edzero_pgadmin_data"],
  ["ijef_schema_meta", "edzero_schema_meta"],
  ["POSTGRES_DB=ijef_corp", "POSTGRES_DB=edzero_international"],
  ["DATABASE_NAME=ijef_corp", "DATABASE_NAME=edzero_international"],
  ["POSTGRES_USER=ijef", "POSTGRES_USER=edzero"],
  ["DATABASE_USERNAME=ijef", "DATABASE_USERNAME=edzero"],
  ["POSTGRES_PASSWORD=ijef_secret", "POSTGRES_PASSWORD=edzero_secret"],
  ["DATABASE_PASSWORD=ijef_secret", "DATABASE_PASSWORD=edzero_secret"],
  ["AWS_BUCKET=ijefcorp", "AWS_BUCKET=edzero-lpk"],
  ['default: "ijefcorp"', 'default: "edzero-lpk"'],
  ["bucket: 'ijefcorp'", "bucket: 'edzero-lpk'"],

  // Role / permission codes
  ["ijef-content-admin", "edzero-content-admin"],
  ["ijef-developer", "edzero-developer"],
  ["IJEF_CONTENT_SUBJECTS", "EDZERO_CONTENT_SUBJECTS"],
  ["IJEF_ADMIN_EXTRA_PERMISSIONS", "EDZERO_ADMIN_EXTRA_PERMISSIONS"],

  // Code identifiers
  ["whyIjefDescription", "whyEdzeroDescription"],
  ["WhyIjefContent", "WhyEdzeroContent"],
  ["WhyIjefSection", "WhyEdzeroSection"],
  ["whyIjef", "whyEdzero"],
  ["Why IJEF", "Why EDZero"],
  ["why-ijef", "why-edzero"],
  ["about-ijef", "about-edzero"],
  ["ijef_locale", "edzero_locale"],
  ["ijef-locale", "edzero-locale"],
  ["ijef-dialog", "edzero-dialog"],
  ["ijefRowNumber", "edzeroRowNumber"],
  ["ijefRedLight", "edzeroRedLight"],
  ["ijefRedDark", "edzeroRedDark"],
  ["container_name: ijef-", "container_name: edzero-"],
  ["name: ijefcorp", "name: edzero-international"],
  ['"name": "ijefcorp"', '"name": "edzero-international"'],

  // Brand display strings
  ["LPK IJEF CORP", "EDZero International"],
  ["LPK IJEF Corp", "EDZero International"],
  ["International Japan Eco-Future Corp", "EDZero International"],
  ["Bridging Indonesia to Japan", "From Zero to Global Career"],
  ["Panel Admin IJEF", "Panel Admin EDZero"],
  ["IJEF Editorial", "EDZero Editorial"],
  ["IJEF CMS", "EDZero CMS"],
  ["IJEF CORP", "EDZero International"],
  ["IJEF Corp", "EDZero International"],
  ["About IJEF", "About EDZero"],
  ["Banner IJEF", "Banner EDZero"],
  ["IJEF banner", "EDZero banner"],
  ["IJEFバナー", "EDZeroバナー"],
  ["tim IJEF", "tim EDZero"],
  ["Tim IJEF", "Tim EDZero"],
  ["IJEF team", "EDZero team"],
  ["The IJEF team", "The EDZero team"],
  ["IJEFチーム", "EDZeroチーム"],
  ["kurikulum IJEF", "kurikulum EDZero"],
  ["Program Alumni IJEF", "Program Alumni EDZero"],
  ["peserta IJEF", "peserta EDZero"],
  ["IJEF participants", "EDZero participants"],
  ["IJEFの参加者", "EDZeroの参加者"],
  ["unggulan IJEF", "unggulan EDZero"],
  ["IJEF flagship", "EDZero flagship"],
  ["Alur Program Tokutei Ginou IJEF", "Alur Program Tokutei Ginou EDZero"],
  ["IJEF Tokutei Ginou Program Flow", "EDZero Tokutei Ginou Program Flow"],
  ["Mengapa Memilih IJEF?", "Mengapa Memilih EDZero?"],
  ["Why Choose IJEF?", "Why Choose EDZero?"],
  ["なぜIJEF？", "なぜEDZero？"],
  ["IJEF dalam Angka", "EDZero dalam Angka"],
  ["IJEF in Numbers", "EDZero in Numbers"],
  ["数字で見るIJEF", "数字で見るEDZero"],
  ["Layanan IJEF", "Layanan EDZero"],
  ["IJEF Services", "EDZero Services"],
  ["IJEFのサービス", "EDZeroのサービス"],
  ["Mitra IJEF", "Mitra EDZero"],
  ["IJEF Partners", "EDZero Partners"],
  ["IJEFのパートナー", "EDZeroのパートナー"],
  ["layanan IJEF", "layanan EDZero"],
  ["IJEF service", "EDZero service"],
  ["Brand Ambassador of IJEF CORP", "Brand Ambassador of EDZero International"],
  ["IJEF CORP Japan Director", "EDZero International Japan Director"],
  ["IJEF PostgreSQL", "EDZero PostgreSQL"],
  ["O=IJEF CORP Dev", "O=EDZero International Dev"],
  ["situs marketing IJEF", "situs marketing EDZero"],
  ["konten IJEF", "konten EDZero"],
  ["IJEF seed", "EDZero seed"],

  // Remaining bare IJEF tokens
  [" IJEF ", " EDZero "],
  [" IJEF.", " EDZero."],
  [" IJEF,", " EDZero,"],
  [" IJEF?", " EDZero?"],
  [" IJEF:", " EDZero:"],
  [" IJEF/", " EDZero/"],
  ["(IJEF)", "(EDZero)"],
  ["'IJEF'", "'EDZero'"],
  ['"IJEF"', '"EDZero"'],
  ["`IJEF`", "`EDZero`"],
  [">IJEF<", ">EDZero<"],
  ["IJEF ", "EDZero "],
  [" ijef-", " edzero-"],
  ["ijef-", "edzero-"],
  [" ijef_", " edzero_"],
  ["ijef_", "edzero_"],
  ["ijefcorp", "edzero-lpk"],
  ["Ijef", "Edzero"],
  ["IJEF", "EDZero"],

  // Translation namespace leftover
  ["ijef.", "edzero."],
];

const SCAN_MARKERS = [
  "ijef",
  "IJEF",
  "Ijef",
  "ijefcorp",
  "cms.lpk.edzero",
  "s3.lpk.edzero",
  "minio.lpk.edzero",
  "pgadmin.lpk.edzero",
  "@lpk.edzero.co.id",
];

function shouldSkip(filePath) {
  const rel = path.relative(ROOT, filePath).split(path.sep).join("/");
  for (const prefix of SKIP_PATH_PREFIXES) {
    if (rel === prefix || rel.startsWith(prefix)) return true;
  }
  for (const part of rel.split("/")) {
    if (SKIP_DIR_NAMES.has(part)) return true;
  }
  const ext = path.extname(filePath).toLowerCase();
  return SKIP_EXT.has(ext);
}

function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full).split(path.sep).join("/");
    if (entry.isDirectory()) {
      if (SKIP_DIR_NAMES.has(entry.name)) continue;
      if (rel.startsWith("docs/legacy-ijef")) continue;
      walk(full, out);
    } else if (entry.isFile() && !shouldSkip(full)) {
      out.push(full);
    }
  }
  return out;
}

function needsScan(text) {
  return SCAN_MARKERS.some((m) => text.includes(m));
}

function applyReplacements(text) {
  let next = text;
  for (const [from, to] of REPLACEMENTS) {
    if (next.includes(from)) next = next.split(from).join(to);
  }
  return next;
}

const files = walk(ROOT);
let changed = 0;
let scanned = 0;

for (const file of files) {
  let text;
  try {
    text = fs.readFileSync(file, "utf8");
  } catch {
    continue;
  }
  if (!needsScan(text)) continue;
  scanned++;
  const next = applyReplacements(text);
  if (next !== text) {
    fs.writeFileSync(file, next);
    changed++;
    console.log("updated:", path.relative(ROOT, file));
  }
}

console.log(`Scanned candidates: ${scanned}`);
console.log(`Files changed: ${changed}`);
console.log(`Root: ${ROOT}`);
