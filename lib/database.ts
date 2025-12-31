import Database from "better-sqlite3";
import path from "path";

let db: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    const dbPath = path.join(process.cwd(), "shortlinks.db");
    db = new Database(dbPath);
    
    // 创建表
    db.exec(`
      CREATE TABLE IF NOT EXISTS links (
        id TEXT PRIMARY KEY,
        short_code TEXT UNIQUE NOT NULL,
        original_url TEXT NOT NULL,
        user_id TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        clicks INTEGER DEFAULT 0
      );
      
      CREATE INDEX IF NOT EXISTS idx_short_code ON links(short_code);
      CREATE INDEX IF NOT EXISTS idx_user_id ON links(user_id);
    `);
  }
  
  return db;
}

export interface Link {
  id: string;
  short_code: string;
  original_url: string;
  user_id: string;
  created_at: number;
  clicks: number;
}

export function createLink(id: string, shortCode: string, originalUrl: string, userId: string): Link {
  const db = getDatabase();
  const stmt = db.prepare(
    "INSERT INTO links (id, short_code, original_url, user_id, created_at) VALUES (?, ?, ?, ?, ?)"
  );
  
  const createdAt = Date.now();
  stmt.run(id, shortCode, originalUrl, userId, createdAt);
  
  return {
    id,
    short_code: shortCode,
    original_url: originalUrl,
    user_id: userId,
    created_at: createdAt,
    clicks: 0,
  };
}

export function getLinkByShortCode(shortCode: string): Link | null {
  const db = getDatabase();
  const stmt = db.prepare("SELECT * FROM links WHERE short_code = ?");
  const link = stmt.get(shortCode) as Link | undefined;
  
  return link || null;
}

export function incrementClicks(shortCode: string): void {
  const db = getDatabase();
  const stmt = db.prepare("UPDATE links SET clicks = clicks + 1 WHERE short_code = ?");
  stmt.run(shortCode);
}

export function getAllLinks(): Link[] {
  const db = getDatabase();
  const stmt = db.prepare("SELECT * FROM links ORDER BY created_at DESC");
  return stmt.all() as Link[];
}

export function getLinksByUserId(userId: string): Link[] {
  const db = getDatabase();
  const stmt = db.prepare("SELECT * FROM links WHERE user_id = ? ORDER BY created_at DESC");
  return stmt.all(userId) as Link[];
}
