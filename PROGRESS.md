# 2030 一句话预言 · 实施记录

1. **规则核对**：在临时目录解压官方 kit，核对 `kit.json` 中 8 个文件的大小和 SHA-256，完整阅读 `RULES.txt` 和 `competition.yaml`。本赛事使用 `program/v1`：根目录 `main.ts` 或 `main.py` 写出 `/output/entry.txt`，UTF-8 非空单行，最多 180 个字符。指定原文实测 159 字符，不修剪。官方仅提供本地 `check`，评分在服务器完成。
