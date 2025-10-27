

### **优化后的完整 Prompt 2：网站框架设计（简洁优雅科技风）**

**目标:** 构建一个具备多语言切换、基于Markdown加载的纯前端网站结构，并遵循**简洁、优雅、科技感**的设计原则。

**技术栈:** HTML5, **Tailwind CSS**, JavaScript (使用 `marked.js` 进行Markdown解析)。

**1. 文件结构 (Files and Folders):**

* `index.html`: 主入口文件。
* `js/app.js`: 核心逻辑JavaScript文件。
* `content/`: 文件夹，用于存放所有 `.zh.md` 和 `.en.md` 内容文件。
* `README.md`: 网站部署和内容更新指南。

**2. HTML (`index.html`) 结构与设计要求:**

* **引入:** 必须引入 **Tailwind CSS**（CDN）以实现简洁高效的样式，并引入 **marked.js**（CDN）和 `js/app.js`。
* **整体风格:**
    * 背景色使用深色调（如Tailwind `bg-gray-900` 或 `bg-black`）。
    * 文字使用高对比度的亮色（如 `text-gray-100` 或 `text-white`）。
    * 字体要求现代、简洁（如 `font-mono` 或 `font-sans`）。
    * 使用少量强调色（如蓝/青色，`text-cyan-400`）作为装饰。
* **结构容器:** 定义清晰的结构化容器，使用语义化ID：
    * `<header>`: 粘性导航栏。包含姓名和**高亮强调色**的语言切换按钮 (`id="lang-switch"`)。
    * `<main>`: 主要内容区域，最大宽度限制居中显示。
        * `<section id="summary-container">`: 摘要区。
        * `<section id="projects-container">`: 主项目区，包含四个子分区容器 (`id="ai-ml"`, `id="backend"`, `id="data-mining"`, `id="ee-embedded"`)。
        * `<section id="others-achievements">`: 实习、课程等内容。
        * `<section id="education-exp">`: 教育背景与课程。
* **项目和成就卡片效果 (Pre-design):** 所有Markdown渲染出的内容，尤其是项目列表 (`10_ai_ml` 到 `40_ee_embedded`) 和成就列表 (`90_others`)，必须包裹在**卡片 (`<div>`)** 中，并添加以下Tailwind样式，以实现科技感效果：
    * `bg-gray-800` 或 `bg-gray-800/50` (半透明深色背景)。
    * `rounded-lg` 或 `rounded-xl`。
    * `shadow-lg`。
    * **悬停效果:** 鼠标悬停时添加微妙的升起效果 (`hover:shadow-cyan-500/50 hover:translate-y-[-2px]`) 和边框高亮（可选）。

**3. JavaScript (`js/app.js`) 核心逻辑要求:**

* **全局状态:** 定义一个全局变量 `currentLang = 'zh';`。
* **核心数据结构 (JS Mapping Context):** 必须使用以下映射表进行内容加载和标题插入。

| 数组/对象名 (供JS使用) | 文件名 (无后缀) | HTML 容器 ID | 中文标题 (用于动态插入) | 英文标题 (用于动态插入) |
| :--- | :--- | :--- | :--- | :--- |
| **Summary** | `00_summary` | `summary-container` | `个人信息与愿景` | `Personal Summary & Vision` |
| **AI/ML** | `10_ai_ml` | `ai-ml` | `人工智能与机器学习` | `AI & Machine Learning` |
| **Backend** | `20_backend` | `backend` | `后端与系统开发` | `Backend & System Development` |
| **Data Mining** | `30_data_mining` | `data-mining` | `数据分析与挖掘` | `Data Analysis & Mining` |
| **EE/Embedded** | `40_ee_embedded` | `ee-embedded` | `电子信息与嵌入式` | `EE & Embedded Systems` |
| **Others** | `90_others` | `others-achievements` | `实习、课程与其他成就` | `Internships, Courses & Others` |
| **Education** | `91_edu_exp` | `education-exp` | `教育背景与核心课程` | `Education & Core Courses` |

* **Markdown加载函数 `loadContent(sectionId, fileName)`:**
    * 加载文件，解析Markdown。
    * **重要:** 解析完成后，必须使用DOM操作或字符串拼接，确保 Markdown 内容中的**每一个顶级项目/条目**都被包裹在上述要求的**卡片 (`<div>`)** 结构中，以应用预设的科技风样式。
* **初始化函数 `init()`:** 循环遍历映射表，按顺序调用 `loadContent()`。
* **分区标题插入:** 在加载内容前，必须根据当前的 `currentLang` 和映射表，动态插入一个使用**强调色**的 `<h2>` 标签作为该分区的标题（例如：`class="text-2xl font-bold text-cyan-400 mb-6"`）。
* **语言切换处理:** 绑定到 `lang-switch` 按钮，切换 `currentLang` 后调用 `init()`。

**请基于上述详细要求，提供完整的 `index.html` 和 `js/app.js` 初始代码，以及 `README.md` 的内容草稿。**