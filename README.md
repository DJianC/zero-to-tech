# Zero to Tech

轻量级静态网页项目，用于练习本地 Git 提交、推送至 GitHub 远程仓库以及部署到服务器。

## 项目文件

- `index.html`：页面结构（可修改 `#version-badge` 中的 `v1.0.0` 来验证部署更新）
- `style.css`：页面样式，支持浅色 / 深色主题
- `script.js`：主题切换、访问环境识别与交互逻辑

## 常用 Git 提交流程

```bash
# 1. 查看修改状态
git status

# 2. 添加所有改动到暂存区
git add .

# 3. 提交到本地仓库
git commit -m "init: add static webpage"

# 4. 推送到 GitHub 远程仓库（当前默认分支为 master）
git push origin master
```

## 服务器同步示例

```bash
# 首次拉取到服务器网站目录
git clone git@github.com:DJianC/zero-to-tech.git

# 后续更新代码
cd zero-to-tech
git pull origin master
```
