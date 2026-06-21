const Database = require("better-sqlite3");

const db = new Database("crm.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    note TEXT,
    status TEXT DEFAULT 'New',
    follow_up_date TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

const columns = db.prepare("PRAGMA table_info(leads)").all();
const hasFollowUpDate = columns.some((column) => column.name === "follow_up_date");

if (!hasFollowUpDate) {
  db.prepare("ALTER TABLE leads ADD COLUMN follow_up_date TEXT").run();
}

module.exports = db;