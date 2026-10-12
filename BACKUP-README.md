# 项目备份与后续维护

本仓库根目录为 Next.js 应用，包含 2026-10-12 备份时的本地最新源码、产品数据、图片、测试与 Git 历史。backup-metadata 包含原项目外层交接文档、构建状态和 deployment 部署证据。

依赖 node_modules、框架产物 .next、TypeScript 缓存不入库，可通过 npm ci / npm run build 重建。私钥和真实环境凭据仅保存在原本的本地安全位置，不能提交到 GitHub。

## 从 GitHub 调整

git clone https://github.com/samsusan936602-pixel/keepsake-personalized-gifts.git
cd keepsake-personalized-gifts
npm ci
npm run dev

修改后运行 npm test、npm run lint、npm run build，再提交并推送。GitHub 推送不会自动更新服务器；当前没有配置自动部署。

## 服务器维护

站点：https://trevonmerchants.com
服务器：root@47.90.153.25
应用：/var/www/trevonmerchants/current（发布目录的符号链接）
服务：trevonmerchants.service
应用用户：trevonmerchants
端口：127.0.0.1:3217
Node：/opt/trevonmerchants/node-v22.23.2-linux-x64/bin/node
Nginx：/etc/nginx/conf.d/trevonmerchants.conf

先用 readlink -f /var/www/trevonmerchants/current 确認活动发布目录，再检查可编辑源码。部署记录表明运行的是 Next.js standalone 构建，服务器不一定保存完整源码；如缺少源码应从 GitHub 创建新的源码工作目录，构建新发布版本，再更新 current 并仅重启 trevonmerchants 服务。避免直接修改生成的 JS 作为长期方案。

详细配置和旧部署证据：backup-metadata/deployment/HANDOFF.md。部署路径以这份已上线交接和服务器实际状态为准，早期 plans 中的 /srv 路径属于计划。

当前功能范围：无真实支付和下单，客户账户接口仍为演示实现。2026-09-14 的测试证据为历史记录，本次备份未重新发布站点。
