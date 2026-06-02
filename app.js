const sampleResume = `张三 | AI 产品经理
电话：13800000000 | 邮箱：zhangsan@example.com | 上海

求职目标：AI 产品经理 / 增长产品经理

工作经历
星河科技  AI 产品经理  2022.06-至今
- 负责智能客服 Copilot，从 0 到 1 完成需求调研、PRD、数据埋点、灰度上线和商业化包装。
- 联合算法、前端、后端团队上线 RAG 问答、意图识别和质检摘要，将客服平均处理时长降低 28%。
- 建立 A/B 实验体系，推动线索转化率提升 18%，月活跃企业客户增长 36%。

云杉数据  产品运营  2020.07-2022.05
- 负责 B 端 SaaS 数据看板和客户成功流程，沉淀 20+ 行业模板。
- 通过自动化触达和客户分层，把续费率从 72% 提升到 84%。

技能：AI Agent、RAG、LLM、SaaS、B端产品、SQL、数据分析、A/B测试、用户增长、项目管理
教育：复旦大学 信息管理 本科`;

const jobs = [
  {
    title: "AI 产品经理",
    company: "智链未来",
    city: "上海",
    salary: "30-45K",
    tags: ["LLM", "RAG", "B端"],
    keywords: ["AI", "产品经理", "RAG", "LLM", "SaaS", "B端", "数据", "A/B", "商业化"],
    channel: "内推联系人",
  },
  {
    title: "增长产品经理",
    company: "曜石互动",
    city: "杭州",
    salary: "25-38K",
    tags: ["增长", "实验", "转化"],
    keywords: ["增长", "A/B", "转化", "数据分析", "用户", "SQL", "运营", "留存"],
    channel: "公司招聘邮箱",
  },
  {
    title: "高级前端工程师",
    company: "青枫科技",
    city: "深圳",
    salary: "28-42K",
    tags: ["React", "工程化", "性能"],
    keywords: ["React", "TypeScript", "前端", "工程化", "性能", "组件", "Node"],
    channel: "Boss直聘",
  },
  {
    title: "客户成功经理",
    company: "北辰云",
    city: "北京",
    salary: "18-28K",
    tags: ["SaaS", "续费", "交付"],
    keywords: ["客户成功", "SaaS", "续费", "分层", "交付", "数据看板", "模板"],
    channel: "猎聘",
  },
  {
    title: "AI 解决方案顾问",
    company: "明象智能",
    city: "上海",
    salary: "32-50K",
    tags: ["售前", "Agent", "行业方案"],
    keywords: ["AI", "Agent", "LLM", "行业", "客户", "方案", "商业化", "项目管理"],
    channel: "内推联系人",
  },
  {
    title: "数据产品经理",
    company: "蓝湖数科",
    city: "广州",
    salary: "24-35K",
    tags: ["BI", "SQL", "指标体系"],
    keywords: ["数据", "SQL", "看板", "指标", "B端", "产品经理", "分析", "模板"],
    channel: "公司招聘邮箱",
  },
];

const state = {
  resumeText: "",
  resumeScore: 0,
  issues: [],
  matches: [],
  deliveries: [],
};

const $ = (selector) => document.querySelector(selector);

if (window.pdfjsLib) {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, " ");
}

function hasAny(text, words) {
  const lower = normalize(text);
  return words.some((word) => lower.includes(word.toLowerCase()));
}

function countMatches(text, words) {
  const lower = normalize(text);
  return words.filter((word) => lower.includes(word.toLowerCase())).length;
}

function analyzeResume() {
  const text = $("#resumeText").value.trim();
  state.resumeText = text;
  const issues = [];
  let score = 55;

  if (text.length < 250) {
    issues.push("内容偏短：建议补充最近两段经历的业务背景、职责范围、项目结果和技术/工具栈。");
    score -= 12;
  } else {
    score += 8;
  }

  if (!hasAny(text, ["提升", "降低", "增长", "%", "倍", "节省", "转化", "收入"])) {
    issues.push("成果量化不足：把“负责/参与”改成“通过什么动作带来多少提升”。");
    score -= 10;
  } else {
    score += 12;
  }

  if (!hasAny(text, ["AI", "LLM", "RAG", "Agent", "SQL", "React", "Python", "SaaS", "A/B"])) {
    issues.push("关键词密度不够：目标岗位高频技能需要出现在经历和技能区，而不是只写在求职意向里。");
    score -= 10;
  } else {
    score += 10;
  }

  if (!hasAny(text, ["邮箱", "@", "电话", "手机"])) {
    issues.push("联系方式不完整：自动投递前需要确保邮箱和手机号清晰可识别。");
    score -= 8;
  } else {
    score += 5;
  }

  if (!hasAny(text, ["项目", "上线", "团队", "负责", "推动", "协作"])) {
    issues.push("项目叙事偏弱：建议按“场景-动作-结果-协作对象”组织每条经历。");
    score -= 8;
  } else {
    score += 6;
  }

  if (issues.length === 0) {
    issues.push("整体结构完整，可以进一步针对不同岗位生成定制版简历，提高平台筛选通过率。");
  }

  state.resumeScore = Math.max(35, Math.min(96, score));
  state.issues = issues;
  renderResumeResult();
  matchJobs();
}

function calculateDimensions(text, job) {
  const skill = Math.round((countMatches(text, job.keywords) / job.keywords.length) * 100);
  const titleIntent = hasAny(text, job.title.split(/[/\s]/).filter(Boolean)) ? 85 : 55;
  const experience = hasAny(text, ["负责", "推动", "上线", "项目", "团队", "客户", "商业化"]) ? 84 : 58;
  const outcome = hasAny(text, ["%", "提升", "降低", "增长", "续费", "转化"]) ? 88 : 52;
  const location = hasAny(text, [job.city]) ? 82 : 70;

  return {
    技能关键词: clamp(skill + 14),
    岗位意向: clamp(titleIntent),
    经历相关性: clamp(experience + Math.floor(skill / 8)),
    成果量化: clamp(outcome),
    地点偏好: clamp(location),
  };
}

function clamp(value) {
  return Math.max(35, Math.min(98, value));
}

function matchJobs() {
  const text = state.resumeText || $("#resumeText").value.trim();
  state.matches = jobs
    .map((job) => {
      const dimensions = calculateDimensions(text, job);
      const values = Object.values(dimensions);
      const score = Math.round(values.reduce((sum, item) => sum + item, 0) / values.length);
      return { ...job, dimensions, score };
    })
    .sort((a, b) => b.score - a.score);

  renderJobs();
  updateGreeting();
}

function renderResumeResult() {
  const score = state.resumeScore || 0;
  const ring = $(".score-ring");
  if (ring) {
    ring.style.background = `conic-gradient(var(--green) 0deg, var(--green) ${score * 3.6}deg, #e8efeb 0deg)`;
  }
  const el = $("#resumeScore");
  if (el) animateScore(el, score);
  $("#resumeIssues").innerHTML = state.issues.map((issue) => `<li>${issue}</li>`).join("");
}

function renderJobs() {
  const threshold = Number($("#threshold").value);
  $("#thresholdValue").textContent = `${threshold}%`;
  $("#jobGrid").innerHTML = state.matches
    .map((job) => {
      const badgeClass = job.score >= threshold ? "" : job.score >= 70 ? "warn" : "low";
      const dimensions = Object.entries(job.dimensions)
        .map(
          ([name, value]) => `
            <div class="dimension-row">
              <span>${name}</span>
              <div class="bar"><span style="width:${value}%"></span></div>
              <strong>${value}</strong>
            </div>
          `
        )
        .join("");

      return `
        <article class="job-card">
          <div>
            <h3>${job.title}</h3>
            <div class="job-meta"><span>${job.company} · ${job.city}</span><span>${job.salary}</span></div>
          </div>
          <span class="match-badge ${badgeClass}">${job.score}% 匹配</span>
          <div class="dimension-list">${dimensions}</div>
          <div class="tags">${job.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </article>
      `;
    })
    .join("");
}

function getSelectedPlatforms() {
  return Array.from(document.querySelectorAll(".platform-list input:checked")).map((item) => item.value);
}

function updateGreeting() {
  const topJob = state.matches[0] || jobs[0];
  const topKeywords = topJob.keywords.slice(0, 4).join("、");
  $("#greetingText").value = `您好，我对「${topJob.company} - ${topJob.title}」很感兴趣。我的经历与岗位中的 ${topKeywords} 要求匹配度较高，曾在相关项目中推动上线、跨团队协作并带来可量化业务提升。附件是我的简历，期待有机会进一步沟通，谢谢。`;
}

function sendApplications() {
  if (!state.matches.length) {
    analyzeResume();
  }

  const threshold = Number($("#threshold").value);
  const selectedPlatforms = getSelectedPlatforms();
  const deliverable = state.matches.filter((job) => job.score >= threshold);

  if (!deliverable.length) {
    showToast(`当前没有匹配度达到 ${threshold}% 的岗位，可以降低阈值或先优化简历。`);
    return;
  }

  state.deliveries = deliverable.map((job, index) => {
    const preferred = selectedPlatforms.includes(job.channel) ? job.channel : selectedPlatforms[0] || job.channel;
    return {
      ...job,
      deliveryChannel: preferred,
      status: index % 3 === 0 ? "已进入跟进队列" : "已投递",
      next: index % 3 === 0 ? "48 小时后自动跟进" : "等待 HR 查看",
    };
  });

  renderFeedback();
  showToast(`已生成 ${state.deliveries.length} 条投递任务。真实平台接入时会在这里替换为平台 API、邮箱 SMTP 或浏览器自动化队列。`);
}

function renderFeedback() {
  $("#sentCount").textContent = state.deliveries.length;
  $("#replyCount").textContent = Math.max(1, Math.round(state.deliveries.length * 0.36));
  $("#interviewCount").textContent = Math.max(0, Math.round(state.deliveries.length * 0.18));

  if (!state.deliveries.length) {
    $("#feedbackRows").innerHTML = `<tr><td colspan="6">还没有投递记录。</td></tr>`;
    return;
  }

  $("#feedbackRows").innerHTML = state.deliveries
    .map(
      (item) => `
        <tr>
          <td>${item.title}</td>
          <td>${item.company}</td>
          <td>${item.score}%</td>
          <td>${item.deliveryChannel}</td>
          <td>${item.status}</td>
          <td>${item.next}</td>
        </tr>
      `
    )
    .join("");
}

function exportCsv() {
  if (!state.deliveries.length) {
    showToast("暂无投递记录可导出。");
    return;
  }

  const header = ["岗位", "公司", "匹配度", "渠道", "状态", "下一步"];
  const rows = state.deliveries.map((item) => [item.title, item.company, `${item.score}%`, item.deliveryChannel, item.status, item.next]);
  const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "autoapply-feedback.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function showToast(message) {
  const existing = $(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

async function readUploadedFile(file) {
  const name = file.name.toLowerCase();

  if (name.endsWith(".pdf")) {
    if (!window.pdfjsLib) {
      showToast("PDF 解析库还没有加载完成，请稍后重试。");
      return "";
    }
    const bytes = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: bytes }).promise;
    const pages = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => item.str).join(" "));
    }
    return pages.join("\n\n");
  }

  if (name.endsWith(".docx")) {
    if (!window.mammoth) {
      showToast("DOCX 解析库还没有加载完成，请稍后重试。");
      return "";
    }
    const result = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value;
  }

  if (name.endsWith(".doc")) {
    showToast("旧版 DOC 格式建议先另存为 DOCX 后上传。");
    return "";
  }

  return file.text();
}

function animateScore(el, target) {
  const current = parseInt(el.textContent, 10) || 0;
  const step = Math.max(1, Math.floor((target - current) / 12));
  let val = current;
  const timer = setInterval(() => {
    val += step;
    if (val >= target) {
      val = target;
      clearInterval(timer);
    }
    el.textContent = val;
  }, 28);
}

function showLoading() {
  const overlay = $("#loadingOverlay");
  if (overlay) overlay.hidden = false;
}

function hideLoading() {
  const overlay = $("#loadingOverlay");
  if (overlay) overlay.hidden = true;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function renderAll() {
  renderResumeResult();
  renderJobs();
  renderFeedback();
  refreshIcons();
}

function scrollToSection(sectionId) {
  const el = document.querySelector(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  // Update nav active state
  document.querySelectorAll(".nav-list a").forEach((a) => a.classList.remove("active"));
  const target = document.querySelector(`.nav-list a[href="${sectionId}"]`);
  if (target) target.classList.add("active");
}

function setupScrollSpy() {
  const sections = document.querySelectorAll(".band");
  const navLinks = document.querySelectorAll(".nav-list a");
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      }
    },
    { rootMargin: "-100px 0px -40% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

function bindEvents() {
  // Nav smooth scrolling
  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection(link.getAttribute("href"));
    });
  });

  $("#sampleBtn").addEventListener("click", () => {
    $("#resumeText").value = sampleResume;
    analyzeResume();
  });

  $("#analyzeBtn").addEventListener("click", () => {
    showLoading();
    setTimeout(() => {
      analyzeResume();
      hideLoading();
      refreshIcons();
    }, 280);
  });

  $("#matchBtn").addEventListener("click", () => {
    matchJobs();
    refreshIcons();
  });
  $("#sendBtn").addEventListener("click", sendApplications);
  $("#runAllBtn").addEventListener("click", () => {
    showLoading();
    setTimeout(() => {
      analyzeResume();
      sendApplications();
      hideLoading();
      refreshIcons();
      scrollToSection("#feedback");
    }, 360);
  });
  $("#exportBtn").addEventListener("click", exportCsv);

  $("#threshold").addEventListener("input", renderJobs);
  $("#resumeText").addEventListener("input", () => {
    state.resumeText = $("#resumeText").value.trim();
  });

  $("#resumeFile").addEventListener("change", async (event) => {
    const [file] = event.target.files;
    if (!file) return;
    showLoading();
    try {
      const text = await readUploadedFile(file);
      if (text) {
        $("#resumeText").value = text;
        analyzeResume();
      }
    } finally {
      hideLoading();
      refreshIcons();
    }
  });

  setupScrollSpy();
}

bindEvents();
$("#resumeText").value = sampleResume;
analyzeResume();
if (window.lucide) {
  window.lucide.createIcons();
}

setupScrollSpy();
