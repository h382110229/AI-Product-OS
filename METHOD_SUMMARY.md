# AI Product OS 开发方法论总结

## 1. 开发方法论：CPEVO

**C**ontext → **P**lan → **E**xecute → **V**erify → **O**ptimize

### 核心原则

1. 没有上下文不编码
2. 没有计划不实现
3. 没有证据不算完成
4. 复杂 bug 需要反馈循环
5. 每个任务必须可验证

---

## 2. 工作流

### 2.1 开发流程

```
开始
  ↓
读取 Context.md
  ↓
读取 Architecture.md
  ↓
读取 Plan.md
  ↓
[任一文件缺失？] → 是 → 停止，请求澄清
  ↓ 否
执行开发
  ↓
验证（测试/证据/截图/日志）
  ↓
完成
```

### 2.2 调试流程（debugging.md）

```
Build feedback loop
  ↓
Reproduce（复现）
  ↓
Measure（测量）
  ↓
Fix（修复）
  ↓
Verify（验证）
```

### 2.3 验证要求（verification.md）

**禁止**：只说"应该能工作"（It should work）

**必须提供**：
- Tests（测试）
- Evidence（证据）
- Screenshots（截图）
- Logs（日志）

---

## 3. 必须遵守的规则

### 3.1 开发前检查（development.md）

- [ ] 读取 Context.md
- [ ] 读取 Architecture.md
- [ ] 读取 Plan.md
- [ ] 任一文件缺失 → **停止**并请求澄清

### 3.2 调试规范（debugging.md）

- [ ] 建立反馈循环
- [ ] 复现问题
- [ ] 测量/定位
- [ ] 修复
- [ ] 验证修复

### 3.3 验证规范（verification.md）

- [ ] 不能只说"应该能工作"
- [ ] 必须提供测试结果
- [ ] 必须提供证据
- [ ] 必须提供截图（如适用）
- [ ] 必须提供日志

---

## 4. 必需文档清单

| 文档 | 用途 |
|------|------|
| PRD.md | 产品需求文档 |
| Context.md | 项目上下文 |
| Architecture.md | 架构设计 |
| Plan.md | 实施计划 |
| Verification.md | 验证方案 |
| Postmortem.md | 复盘总结 |

---

## 5. 快速参考

### 开发前
```
✓ Context.md 存在？
✓ Architecture.md 存在？
✓ Plan.md 存在？
→ 全部存在才开始编码
```

### 完成前
```
✓ 测试通过？
✓ 有证据？
✓ 有截图/日志？
→ 全部满足才算完成
```

### 调试时
```
✓ 能复现？
✓ 能测量？
✓ 修复后验证？
→ 遵循反馈循环
```

---

*基于 `.aios/` 目录规则自动生成*