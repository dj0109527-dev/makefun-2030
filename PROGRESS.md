# 2030 一句话预言 · 实施记录

1. **规则核对**：在临时目录解压官方 kit，核对 `kit.json` 中 8 个文件的大小和 SHA-256，完整阅读 `RULES.txt` 和 `competition.yaml`。本赛事使用 `program/v1`：根目录 `main.ts` 或 `main.py` 写出 `/output/entry.txt`，UTF-8 非空单行，最多 180 个字符。指定原文实测 159 字符，不修剪。官方仅提供本地 `check`，评分在服务器完成。
2. **仓库初始化**：建立独立的 `main` 分支仓库。外层 kit 和内层 harness 都没有 `starter/`、`vendor/` 或独立许可证，按官方目录约定建仓，`LICENSE` 使用 kit CLI 内置的 MIT 模板和 SPDX 声明。任务输入、日志、报告、会话包和本地输出不入库。离线预检已识别本次 Codex 会话。
3. **程序入口**：实现 `main.ts`，按 harness 的 `MAKEFUN_OUTPUT_DIR` 约定写入 `entry.txt`（评测路径为 `/output/entry.txt`）。用临时输出目录运行，文件与指定句子逐字节相同，159 字节，无尾换行。
4. **本地预览**：没有评测挂载或指定目录时，`node main.ts` 直接输出这句话；指定目录时自动创建目录，只写文件，不重复打印。
5. **运行说明**：README 记录了 make.fun 赛事、原文、Node 版本、预览和文件模式。三个徽章使用赛事 slug、本机 GitHub CLI 当前用户名和工作目录名；发布时须与最终远端仓库核对。
