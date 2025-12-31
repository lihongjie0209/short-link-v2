"use server";

import { v7 as uuidv7 } from "uuid";
import { createLink, getLinkByShortCode, incrementClicks, getLinksByUserId } from "@/lib/database";
import { generateShortCode, isValidUrl } from "@/lib/shortlink";

export async function createShortLink(formData: FormData) {
  const originalUrl = formData.get("url") as string;
  const userId = formData.get("userId") as string;
  
  if (!originalUrl || !isValidUrl(originalUrl)) {
    return { error: "请输入有效的 URL" };
  }
  
  if (!userId) {
    return { error: "用户 ID 无效" };
  }
  
  try {
    const id = uuidv7();
    const shortCode = generateShortCode();
    
    const link = createLink(id, shortCode, originalUrl, userId);
    
    return { success: true, link };
  } catch (error) {
    console.error("Error creating short link:", error);
    return { error: "创建短链失败，请重试" };
  }
}

export async function redirectToOriginalUrl(shortCode: string) {
  const link = getLinkByShortCode(shortCode);
  
  if (!link) {
    return null;
  }
  
  // 增加点击次数
  incrementClicks(shortCode);
  
  return link.original_url;
}

export async function getLinks(userId: string) {
  if (!userId) {
    return [];
  }
  
  return getLinksByUserId(userId);
}
