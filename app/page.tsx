import { LinkForm } from "@/components/LinkForm";
import { LinkList } from "@/components/LinkList";
import { Link2, Zap, Shield, TrendingUp } from 'lucide-react';

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-gray-900/[0.04] dark:bg-grid-white/[0.02] bg-[size:60px_60px]" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 sm:py-32">
          {/* Logo & Badge */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/30">
              <Link2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">极简短链接工具</span>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-16 animate-in">
            <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-gray-100 dark:to-white bg-clip-text text-transparent">
              简洁不凡
              <br />
              <span className="text-blue-600 dark:text-blue-400">短而强大</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              极简短链接生成工具，提升品牌形象，追踪每一次点击
            </p>
          </div>

          {/* Main Form */}
          <div className="max-w-3xl mx-auto mb-20">
            <LinkForm />
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
            <div className="group p-6 rounded-2xl glass-effect hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">速度快</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">毫秒级生成，即时可用</p>
            </div>

            <div className="group p-6 rounded-2xl glass-effect hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">永久有效</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">本地存储，长期保存</p>
            </div>

            <div className="group p-6 rounded-2xl glass-effect hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">统计分析</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">追踪每次点击数据</p>
            </div>
          </div>
        </div>
      </div>

      {/* Links List Section */}
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">已创建的短链接</h2>
          <p className="text-gray-600 dark:text-gray-400">管理您的所有短链接</p>
        </div>
        <LinkList />
      </div>
    </main>
  );
}
