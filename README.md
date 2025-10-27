# Leiwencheng 个人简历网站

一个基于纯前端技术构建的现代化个人简历展示网站，支持中英文双语切换，采用简洁优雅的科技风格设计。

## 🌟 特性

- **双语支持**: 中英文无缝切换
- **响应式设计**: 适配各种设备尺寸
- **现代化UI**: 基于 Tailwind CSS 的科技风格界面
- **Markdown驱动**: 内容通过 Markdown 文件管理，易于更新
- **纯前端**: 无需服务器，可直接部署到静态托管平台

## 📁 项目结构

```
resumePage/
├── index.html              # 主页面文件
├── js/
│   └── app.js              # 核心逻辑文件
├── contents/               # Markdown 内容文件
│   ├── 00_summary.zh.md    # 个人信息（中文）
│   ├── 00_summary.en.md    # 个人信息（英文）
│   ├── 10_ai_ml.zh.md      # AI/ML项目（中文）
│   ├── 10_ai_ml.en.md      # AI/ML项目（英文）
│   ├── 20_backend.zh.md    # 后端项目（中文）
│   ├── 20_backend.en.md    # 后端项目（英文）
│   ├── 30_data_mining.zh.md # 数据挖掘项目（中文）
│   ├── 30_data_mining.en.md # 数据挖掘项目（英文）
│   ├── 40_ee_embedded.zh.md # 嵌入式项目（中文）
│   ├── 40_ee_embedded.en.md # 嵌入式项目（英文）
│   ├── 90_others.zh.md     # 其他成就（中文）
│   ├── 90_others.en.md     # 其他成就（英文）
│   ├── 91_edu_exp.zh.md    # 教育背景（中文）
│   └── 91_edu_exp.en.md    # 教育背景（英文）
└── README.md               # 项目说明文档
```

## 🚀 快速开始

### 本地运行

1. **克隆或下载项目**
   ```bash
   git clone <repository-url>
   cd resumePage
   ```

2. **启动本地服务器**
   
   由于浏览器的同源策略限制，需要通过HTTP服务器访问：
   
   **方法一：使用 Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **方法二：使用 Node.js**
   ```bash
   npx http-server -p 8000
   ```
   
   **方法三：使用 VS Code Live Server 扩展**
   - 安装 "Live Server" 扩展
   - 右键点击 `index.html` 选择 "Open with Live Server"

3. **访问网站**
   
   打开浏览器访问：`http://localhost:8000`

### 在线部署

#### GitHub Pages

1. 将项目推送到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择源分支（通常是 `main` 或 `master`）
4. 访问 `https://<username>.github.io/<repository-name>`

#### Netlify

1. 将项目文件拖拽到 [Netlify Drop](https://app.netlify.com/drop)
2. 或连接 GitHub 仓库进行自动部署

#### Vercel

1. 安装 Vercel CLI：`npm i -g vercel`
2. 在项目目录运行：`vercel`
3. 按照提示完成部署

## 📝 内容更新指南

### 更新个人信息

编辑 `contents/00_summary.zh.md` 和 `contents/00_summary.en.md` 文件：

```markdown
# 个人信息总览 (Summary)

**姓名**：Your Name
**教育背景**：Your Education
**联系方式**
* 电话：Your Phone
* 邮箱：Your Email

## 核心专业技能 (Core Technical Skills)
...
```

### 添加新项目

1. 在 `contents/` 目录下创建新的 Markdown 文件
2. 按照命名规范：`<序号>_<分类>.zh.md` 和 `<序号>_<分类>.en.md`
3. 在 `js/app.js` 中的 `contentMapping` 数组添加新项目映射

### 修改项目分类

编辑 `js/app.js` 文件中的 `contentMapping` 数组：

```javascript
const contentMapping = [
    {
        name: 'NewCategory',
        fileName: '50_new_category',
        containerId: 'new-category',
        titleZh: '新分类',
        titleEn: 'New Category'
    },
    // ... 其他分类
];
```

## 🎨 自定义样式

### 修改主题色彩

在 `index.html` 中修改 Tailwind 配置：

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#your-color',
                secondary: '#your-color'
            }
        }
    }
}
```

### 调整卡片样式

在 `js/app.js` 中修改 `wrapContentInCards` 函数中的样式类：

```javascript
cardElement.className = 'bg-gray-800/50 rounded-xl p-6 shadow-lg card-hover mb-6';
```

## 🔧 技术栈

- **HTML5**: 语义化标记
- **Tailwind CSS**: 实用优先的CSS框架
- **JavaScript (ES6+)**: 现代JavaScript特性
- **Marked.js**: Markdown解析库
- **Fetch API**: 异步内容加载

## 📱 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 📞 联系方式

- 邮箱：1371312849@qq.com
- 电话：(+86) 1817622815

---

**注意**: 确保所有 Markdown 文件都使用 UTF-8 编码，以正确显示中文字符。
