import { v7 as uuidv7 } from 'uuid';

// 客户端使用 localStorage 管理用户 ID
export function getClientUserId(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  
  let userId = localStorage.getItem('shortlink_user_id');
  
  if (!userId) {
    userId = uuidv7();
    localStorage.setItem('shortlink_user_id', userId);
  }
  
  return userId;
}
