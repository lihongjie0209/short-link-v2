"use client";

import { useState, useEffect } from 'react';
import { getLinks } from "@/app/actions";
import { getClientUserId } from "@/lib/user";
import { ExternalLink, MousePointerClick, Calendar } from 'lucide-react';

interface Link {
  id: string;
  short_code: string;
  original_url: string;
  user_id: string;
  created_at: number;
  clicks: number;
}

export function LinkList() {
  const [links, setLinks] = useState<Link[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string>('');

  useEffect(() => {
    // 初始化用户 ID
    const id = getClientUserId();
    setUserId(id);
  }, []);

  const loadLinks = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    const data = await getLinks(userId);
    setLinks(data);
    setIsLoading(false);
  };

  useEffect(() => {
    if (userId) {
      loadLinks();
    }
  }, [userId]);

  useEffect(() => {
    // 监听刷新事件
    const handleRefresh = () => {
      loadLinks();
    };
    
    window.addEventListener('refreshLinks', handleRefresh);
    
    return () => {
      window.removeEventListener('refreshLinks', handleRefresh);
    };
  }, [userId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin" />
          <p className="text-gray-600 dark:text-gray-400">加载中...</p>
        </div>
      </div>
    );
  }

  if (links.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <ExternalLink className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-400">还没有创建任何短链接</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">在上方输入长链接开始使用</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {links.map((link, index) => (
        <div
          key={link.id}
          className="group p-6 rounded-2xl glass-effect hover:shadow-xl transition-all duration-300 animate-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-3">
              {/* Short Link */}
              <div className="flex items-center gap-3">
                <a
                  href={`/${link.short_code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl font-bold font-mono text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group/link flex items-center gap-2"
                >
                  {typeof window !== "undefined" && `${window.location.origin}/`}{link.short_code}
                  <ExternalLink className="w-5 h-5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              </div>

              {/* Original URL */}
              <div className="flex items-start gap-2">
                <ExternalLink className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-600 dark:text-gray-400 break-all">{link.original_url}</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                <div className="flex items-center gap-1.5">
                  <MousePointerClick className="w-4 h-4" />
                  <span>{link.clicks} 次点击</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(link.created_at).toLocaleString('zh-CN', { 
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
