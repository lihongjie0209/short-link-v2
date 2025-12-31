"use client";

import { createShortLink } from "@/app/actions";
import { useState, useEffect } from "react";
import { Link, Copy, Check, Sparkles } from 'lucide-react';
import { getClientUserId } from "@/lib/user";

export function LinkForm() {
  const [result, setResult] = useState<{
    success?: boolean;
    link?: {
      short_code: string;
      original_url: string;
    };
    error?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [userId, setUserId] = useState<string>('');

  useEffect(() => {
    // 初始化用户 ID
    setUserId(getClientUserId());
  }, []);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setResult(null);
    
    // 添加用户 ID 到 formData
    formData.append('userId', userId);
    
    const response = await createShortLink(formData);
    setResult(response);
    setIsLoading(false);
    
    // 清空表单
    if (response.success) {
      const form = document.querySelector("form") as HTMLFormElement;
      form?.reset();
      
      // 触发自定义事件通知列表刷新
      window.dispatchEvent(new Event('refreshLinks'));
    }
  }

  function getShortUrl(code: string) {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/${code}`;
    }
    return `/${code}`;
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="space-y-6">
      <form action={handleSubmit} className="space-y-4">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity blur-xl" />
          <div className="relative flex items-center gap-3 p-2 rounded-2xl glass-effect shadow-lg">
            <div className="pl-4">
              <Link className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="url"
              name="url"
              required
              placeholder="在此处输入或粘贴长链接..."
              className="flex-1 bg-transparent py-4 pr-4 text-lg outline-none placeholder:text-gray-400 text-gray-900 dark:text-gray-100"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>生成中</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>立即缩短</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {result?.error && (
        <div className="animate-in p-5 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/30">
          <p className="text-red-700 dark:text-red-400 font-medium">{result.error}</p>
        </div>
      )}

      {result?.success && result.link && (
        <div className="animate-in space-y-4">
          <div className="p-6 rounded-2xl glass-effect shadow-xl border border-green-200/50 dark:border-green-800/30">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-sm font-medium text-green-700 dark:text-green-400">短链接已生成</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex-1 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-mono break-all">
                  {getShortUrl(result.link.short_code)}
                </p>
              </div>
              
              <button
                onClick={() => result.link && copyToClipboard(getShortUrl(result.link.short_code))}
                className="p-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 group relative"
                title="复制链接"
              >
                {copied ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <Copy className="w-6 h-6" />
                )}
                {copied && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm rounded-lg whitespace-nowrap">
                    已复制！
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
