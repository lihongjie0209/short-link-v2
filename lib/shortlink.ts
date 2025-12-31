import { v7 as uuidv7 } from "uuid";
import baseX from "base-x";

// Base62 字符集 (0-9, A-Z, a-z)
const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const base62 = baseX(BASE62);

/**
 * 生成短链码
 * 使用 UUIDv7 生成唯一ID，然后转换为 Base62 编码
 */
export function generateShortCode(): string {
  // 生成 UUIDv7
  const uuid = uuidv7();
  
  // 移除连字符，将 UUID 转换为字节数组
  const hex = uuid.replace(/-/g, "");
  const bytes = Buffer.from(hex, "hex");
  
  // 转换为 Base62
  const encoded = base62.encode(bytes);
  
  // 取前10个字符作为短码（可以根据需要调整长度）
  return encoded.substring(0, 10);
}

/**
 * 验证 URL 格式
 */
export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === "http:" || urlObj.protocol === "https:";
  } catch {
    return false;
  }
}
