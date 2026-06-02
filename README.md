# AutoApply AI 🎯

> 智能简历诊断与职位投递工具原型  
> A smart resume analysis and job application assistant (prototype)

---

## 简介 / Overview

AutoApply AI 是一个纯前端简历分析工具，帮助求职者：

- **诊断简历**：分析简历结构、关键词密度、量化成果和联系方式完整性，给出评分和改进建议
- **匹配职位**：根据简历内容与内置职位进行多维度匹配（技能关键词、岗位意向、经历相关度、成果量化、地点偏好）
- **批量投递**：对匹配度 ≥80% 的职位生成投递任务，支持多种投递渠道（内推、招聘邮箱、BOSS直聘、猎聘等）
- **反馈追踪**：记录投递状态、预估回复和面试机会，支持 CSV 导出

AutoApply AI is a frontend-only resume analysis tool that helps job seekers diagnose their resumes, match with positions across multiple dimensions, batch-apply to high-match roles, and track application feedback.

---

## 功能 / Features

- 📄 **简历上传**：支持粘贴文本或上传 TXT / MD / PDF / DOCX 文件
- 🔍 **智能诊断**：从长度、量化成果、关键词、联系方式、项目叙述五个维度评分
- 📊 **多维度匹配**：技能关键词、岗位意向、经历相关度、成果量化、地点偏好
- 🎯 **批量投递**：一键投递匹配度超过阈值的职位
- 🤖 **AI 招呼语**：自动生成定制化投递招呼语
- 📈 **反馈看板**：投递数量、预估回复、面试机会总览
- 📥 **CSV 导出**：导出投递记录用于个人追踪

---

## 快速开始 / Quick Start

### 方式一：直接打开

用浏览器打开 `index.html` 即可使用。

### 方式二：本地服务器

```bash
# Python 自带 HTTP 服务器
python -m http.server 5173
# 然后访问 http://localhost:5173
```

---

## 技术栈 / Tech Stack

| 技术 | 用途 |
|------|------|
| HTML5 | 页面结构 |
| CSS3 | 样式与响应式布局（桌面/平板/手机三断点） |
| Vanilla JS | 纯 JavaScript 逻辑，无框架依赖 |
| Lucide Icons | 图标库 |
| PDF.js | PDF 文件解析 |
| Mammoth.js | DOCX 文件解析 |

---

## 项目结构 / Project Structure

```
autoapply-ai/
├── index.html      # 主页面
├── app.js          # 应用逻辑（简历分析、匹配算法、投递管理）
├── styles.css      # 样式（三断点响应式）
├── README.md       # 本文档
├── LICENSE         # MIT 许可证
└── vendor/         # 第三方依赖（可选）
```

---

## 后续方向 / Future Plans

- 简历解析增强：PDF/DOCX 统一后端处理，图片 OCR
- 职位数据源：招聘平台 API、企业招聘页抓取、内推联系人库
- 投递执行层：SMTP 邮件、平台授权 API、浏览器自动化队列
- 风控策略：频率限制、重复职位检测、平台规则校验
- 反馈闭环：邮件回执、平台消息、面试邀约、拒信原因归因

---

## 许可证 / License

[MIT](./LICENSE)
