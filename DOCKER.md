# Docker 部署指南

## 构建和运行

### 使用 Docker

```bash
# 构建镜像
docker build -t short-link-v2:latest .

# 运行容器
docker run -d \
  -p 8080:8080 \
  -v ${PWD}/data:/app/data \
  --name short-link \
  short-link-v2:latest

# 查看日志
docker logs -f short-link

# 停止容器
docker stop short-link

# 删除容器
docker rm short-link
```

### 使用 Docker Compose

```bash
# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down

# 重新构建并启动
docker-compose up -d --build
```

## 镜像特性

✅ **多阶段构建** - 3个阶段优化镜像大小
✅ **Alpine Linux** - 基础镜像仅约 150MB
✅ **非 root 用户** - 安全运行（nextjs:nodejs）
✅ **健康检查** - 自动监测应用状态
✅ **数据持久化** - SQLite 数据库通过 volume 保存
✅ **生产优化** - Standalone 输出模式

## 访问应用

应用运行后访问: http://localhost:8080
