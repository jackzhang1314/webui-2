# 项目版本历史

## v1.0-draggable-timeline (2025-01-27)
- **位置**: `versions/v1.0-draggable-timeline/`
- **描述**: 实现可拖动时间轴回放功能
- **主要特性**:
  - 可拖动进度条
  - 任务回放系统
  - 实时状态切换
  - 视觉反馈和交互控制

## 如何使用版本管理

### 保存当前版本
```bash
# 创建新版本目录
mkdir -p versions/v1.1-new-feature

# 复制当前代码
cp -r src versions/v1.1-new-feature/
cp package.json versions/v1.1-new-feature/
cp tailwind.config.js versions/v1.1-new-feature/
cp vite.config.ts versions/v1.1-new-feature/

# 创建版本说明
echo "版本描述" > versions/v1.1-new-feature/VERSION_INFO.md
```

### 恢复到指定版本
```bash
# 备份当前版本
cp -r src src_backup_$(date +%Y%m%d_%H%M%S)

# 恢复指定版本
cp -r versions/v1.0-draggable-timeline/src ./
cp versions/v1.0-draggable-timeline/package.json ./
```

### 查看版本差异
```bash
# 比较两个版本的差异
diff -r versions/v1.0-draggable-timeline/src src
```

### 列出所有版本
```bash
ls -la versions/
```