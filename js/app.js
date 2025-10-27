// 全局状态管理
let currentLang = 'zh';
let currentSlide = 0;
const totalSlides = 3;

// 标签文本映射
const tabTexts = {
    zh: {
        home: '首页',
        projects: '项目',
        personal: '个人内容',
        contact: '联系方式',
        skills: '核心技能',
        featured: '特色项目',
        contactTitle: '联系方式',
        educationTitle: '教育背景',
        locationTitle: '所在地'
    },
    en: {
        home: 'Home',
        projects: 'Projects',
        personal: 'Personal',
        contact: 'Contact',
        skills: 'Core Skills',
        featured: 'Featured Projects',
        contactTitle: 'Contact Information',
        educationTitle: 'Education',
        locationTitle: 'Location'
    }
};

// 内容映射表 - 按照新的要求调整
const contentMapping = [
    {
        name: 'Summary',
        fileName: '00_summary',
        containerId: 'summary-container',
        contentType: 'MD',
        titleZh: '个人信息与愿景',
        titleEn: 'Personal Summary & Vision'
    },
    {
        name: 'AI/ML',
        fileName: '10_ai_ml',
        containerId: 'ai-ml',
        contentType: 'JSON',
        titleZh: '人工智能与机器学习',
        titleEn: 'AI & Machine Learning'
    },
    {
        name: 'Backend',
        fileName: '20_backend',
        containerId: 'backend',
        contentType: 'JSON',
        titleZh: '后端与系统开发',
        titleEn: 'Backend & System Development'
    },
    {
        name: 'Data Mining',
        fileName: '30_data_mining',
        containerId: 'data-mining',
        contentType: 'JSON',
        titleZh: '数据分析与挖掘',
        titleEn: 'Data Analysis & Mining'
    },
    {
        name: 'EE/Embedded',
        fileName: '40_ee_embedded',
        containerId: 'ee-embedded',
        contentType: 'JSON',
        titleZh: '电子信息与嵌入式',
        titleEn: 'EE & Embedded Systems'
    },
    {
        name: 'Others',
        fileName: '90_others',
        containerId: 'others-achievements',
        contentType: 'MD',
        titleZh: '实习、课程与其他成就',
        titleEn: 'Internships, Courses & Others'
    },
    {
        name: 'Education',
        fileName: '91_edu_exp',
        containerId: 'education-exp',
        contentType: 'MD',
        titleZh: '教育背景与核心课程',
        titleEn: 'Education & Core Courses'
    }
];

// 语言切换文本映射
const langTexts = {
    zh: {
        switchButton: 'English',
        footer: '© 2024 Leiwencheng. 用技术创造价值。',
        contact: {
            title: '联系方式',
            email: '邮箱',
            phone: '电话',
            education: '教育背景',
            location: '所在地',
            locationText: '中国 | Hong Kong',
            availability: '全球可用',
            social: '社交网络',
            wechat: '微信',
            wechatHint: '点击查看二维码',
            wechatModalTitle: '添加微信'
        }
    },
    en: {
        switchButton: '中文',
        footer: '© 2024 Leiwencheng. Creating Value with Technology.',
        contact: {
            title: 'Contact Information',
            email: 'Email',
            phone: 'Phone',
            education: 'Education',
            location: 'Location',
            locationText: 'China | Hong Kong',
            availability: 'Available for opportunities globally',
            social: 'Social Networks',
            wechat: 'WeChat',
            wechatHint: 'Click to view QR code',
            wechatModalTitle: 'Add WeChat'
        }
    }
};

/**
 * 渲染项目卡片
 * @param {Object} projectData - 项目数据对象
 * @returns {string} - 项目卡片的HTML字符串
 */
function renderProjectCard(projectData) {
    const { title, time, techStack, role, achievement } = projectData;
    
    // 将 role 和 achievement 中的 Markdown 转换为 HTML
    const roleHtml = marked.parse(role);
    const achievementHtml = marked.parse(achievement);
    
    // 生成技术栈标签
    const techStackHtml = techStack.map(tech => 
        `<span class="tech-tag inline-block px-3 py-1 rounded-md text-xs font-medium mr-2 mb-2 code-border" style="background: rgba(6, 182, 212, 0.1); color: #06b6d4; border: 1px solid rgba(6, 182, 212, 0.3); font-family: 'JetBrains Mono', monospace;">${tech}</span>`
    ).join('');
    
            return `
                <div class="rounded-xl p-6 shadow-lg card-hover mb-6 code-border" style="background: #121212; border: 1px solid rgba(6, 182, 212, 0.3);">
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="project-title text-xl font-bold pr-4" style="color: #ffffff;">${title}</h3>
                        <span class="text-sm px-3 py-1 rounded-full whitespace-nowrap code-border" style="background: #0a0a0f; color: #a1a1aa; border: 1px solid rgba(6, 182, 212, 0.3);">${time}</span>
                    </div>

                    <div class="mb-4">
                        <h4 class="text-sm font-semibold mb-3 flex items-center" style="color: #06b6d4;">
                    <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
                    </svg>
                    技术栈
                </h4>
                <div class="flex flex-wrap">
                    ${techStackHtml}
                </div>
            </div>
            
                    <div class="mb-4">
                        <h4 class="text-sm font-semibold mb-3 flex items-center" style="color: #06b6d4;">
                            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                            </svg>
                            项目职责
                        </h4>
                <div class="text-sm leading-relaxed" style="color: #a1a1aa;">
                    ${roleHtml}
                </div>
            </div>
            
                    <div>
                        <h4 class="text-sm font-semibold mb-3 flex items-center" style="color: #06b6d4;">
                            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                            </svg>
                            核心成果
                        </h4>
                <div class="text-sm leading-relaxed" style="color: #a1a1aa;">
                    ${achievementHtml}
                </div>
            </div>
        </div>
    `;
}

/**
 * 加载Markdown内容并渲染到指定容器
 * @param {Object} item - 内容映射项
 */
async function loadContent(item) {
    try {
        const container = document.getElementById(item.containerId);
        if (!container) {
            console.error(`Container with ID '${item.containerId}' not found`);
            return;
        }

        // 检查容器是否已经有预设的静态内容
        // 只有特定的容器（personal-tab中的 others-achievements 和 education-exp）才会跳过
        const skipContainers = ['others-achievements', 'education-exp'];
        if (skipContainers.includes(item.containerId) && container.hasChildNodes() && !container.querySelector('.dynamic-content-marker')) {
            console.log(`Container ${item.containerId} already has static content, skipping load`);
            return;
        }

        // 清空容器内容
        container.innerHTML = '';

        // 插入分区标题
        const title = currentLang === 'zh' ? item.titleZh : item.titleEn;
        const titleElement = document.createElement('h2');
        titleElement.className = 'text-2xl font-bold text-cyan-400 mb-6';
        titleElement.textContent = title;
        container.appendChild(titleElement);

        // 根据内容类型选择不同的加载方式
        if (item.contentType === 'MD') {
            await loadMarkdownContent(item, container);
        } else if (item.contentType === 'JSON') {
            await loadJsonContent(item, container);
        }
        
    } catch (error) {
        console.error(`Error loading content for ${item.containerId}:`, error);
        const container = document.getElementById(item.containerId);
        if (container) {
            container.innerHTML = `
                <div class="bg-red-900/20 border border-red-500/30 rounded-lg p-4 text-red-300">
                    <p>加载内容时出错: ${error.message}</p>
                </div>
            `;
        }
    }
}

/**
 * 加载Markdown内容
 * @param {Object} item - 内容映射项
 * @param {HTMLElement} container - 容器元素
 */
async function loadMarkdownContent(item, container) {
    const filePath = `contents/${item.fileName}.${currentLang}.md`;
    
    const response = await fetch(filePath);
    if (!response.ok) {
        throw new Error(`Failed to load ${filePath}: ${response.status}`);
    }
    
    const markdownText = await response.text();
    const htmlContent = marked.parse(markdownText);
    
    // 创建内容包装器
    const contentWrapper = document.createElement('div');
    contentWrapper.innerHTML = htmlContent;
    
    // 为Markdown内容添加卡片样式
    contentWrapper.className = 'bg-gray-800/50 rounded-xl p-6 shadow-lg dynamic-content-marker';
    
    container.appendChild(contentWrapper);
}

/**
 * 加载JSON内容并渲染项目卡片
 * @param {Object} item - 内容映射项
 * @param {HTMLElement} container - 容器元素
 */
async function loadJsonContent(item, container) {
    const filePath = `contents/${item.fileName}.${currentLang}.json`;
    
    const response = await fetch(filePath);
    if (!response.ok) {
        throw new Error(`Failed to load ${filePath}: ${response.status}`);
    }
    
    const jsonData = await response.json();
    
    // 创建项目容器
    const projectsContainer = document.createElement('div');
    projectsContainer.className = 'space-y-6 dynamic-content-marker';
    
    // 遍历JSON数组，为每个项目创建卡片
    jsonData.forEach(projectData => {
        const cardHtml = renderProjectCard(projectData);
        projectsContainer.innerHTML += cardHtml;
    });
    
    container.appendChild(projectsContainer);
}

/**
 * 更新语言切换按钮和页脚文本
 */
function updateLanguageUI() {
    const langSwitch = document.getElementById('lang-switch');
    const langText = document.getElementById('lang-text');
    const footerText = document.getElementById('footer-text');
    
    if (langSwitch && langText) {
        langText.textContent = langTexts[currentLang].switchButton;
    }
    
    if (footerText) {
        footerText.textContent = langTexts[currentLang].footer;
    }
    
    // 更新联系方式页面的文本
    updateContactTabTexts();
}

/**
 * 更新联系方式页面的文本
 */
function updateContactTabTexts() {
    const contactTitle = document.getElementById('contact-title');
    const contactEmailTitle = document.getElementById('contact-email-title');
    const contactPhoneTitle = document.getElementById('contact-phone-title');
    const contactEducationTitle = document.getElementById('contact-education-title');
    const contactLocationTitle = document.getElementById('contact-location-title');
    const contactLocationText = document.getElementById('contact-location-text');
    const contactAvailability = document.getElementById('contact-availability');
    const socialNetworksTitle = document.getElementById('social-networks-title');
    const wechatTitle = document.getElementById('wechat-title');
    const wechatHint = document.getElementById('wechat-hint');
    const wechatModalTitle = document.getElementById('wechat-modal-title');
    const copyWechatButton = document.getElementById('copy-wechat-button');
    
    const texts = langTexts[currentLang].contact;
    
    if (contactTitle) contactTitle.textContent = texts.title;
    if (contactEmailTitle) contactEmailTitle.textContent = texts.email;
    if (contactPhoneTitle) contactPhoneTitle.textContent = texts.phone;
    if (contactEducationTitle) contactEducationTitle.textContent = texts.education;
    if (contactLocationTitle) contactLocationTitle.textContent = texts.location;
    if (contactLocationText) contactLocationText.textContent = texts.locationText;
    if (contactAvailability) contactAvailability.textContent = texts.availability;
    if (socialNetworksTitle) socialNetworksTitle.textContent = texts.social;
    if (wechatTitle) wechatTitle.textContent = texts.wechat;
    if (wechatHint) wechatHint.textContent = texts.wechatHint;
    if (wechatModalTitle) wechatModalTitle.textContent = texts.wechatModalTitle;
    if (copyWechatButton) copyWechatButton.textContent = currentLang === 'zh' ? '复制微信号' : 'Copy WeChat ID';
}

/**
 * 切换标签
 * @param {string} tabName - 标签名称
 */
function switchTab(tabName) {
    // 隐藏所有标签内容
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 移除所有标签按钮的active状态
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 激活选中的标签
    const activeTab = document.getElementById(`${tabName}-tab`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
    
    // 如果切换到landing页面，初始化首页内容
    if (tabName === 'landing') {
        initLandingPage();
    }
    
    // 重新初始化侧边栏导航
    initSidebar();
}

/**
 * 初始化首页内容
 */
function initLandingPage() {
    loadLandingContent();
}

/**
 * 加载Landing页面内容
 */
async function loadLandingContent() {
    try {
        // 加载特色项目
        const featuredProjects = await loadFeaturedProjects();
        renderFeaturedProjects(featuredProjects);
        
        // 加载技能
        const skills = await loadSkills();
        renderSkills(skills);
        
    } catch (error) {
        console.error('Failed to load landing content:', error);
    }
}

/**
 * 加载特色项目
 */
async function loadFeaturedProjects() {
    // 这里可以从JSON文件加载，现在先返回示例数据
    return [
        {
            title: '远程智能陪伴机器人系统',
            time: '2024.06 - 2024.12',
            techStack: ['Node.js', 'Express.js', 'PostgreSQL', 'Docker']
        },
        {
            title: '自动化内容生产与多平台发布工作流',
            time: '2024.01 - 2024.03',
            techStack: ['LLM', 'Gemini DeepResearch', 'API集成']
        }
    ];
}

/**
 * 渲染特色项目
 */
function renderFeaturedProjects(projects) {
    const container = document.getElementById('featured-projects');
    if (!container) return;
    
    container.innerHTML = projects.map(project => `
        <div class="rounded-xl p-6 shadow-lg card-hover code-border" style="background: #121212; border: 1px solid rgba(6, 182, 212, 0.3);">
            <h4 class="text-lg font-bold mb-3 project-title" style="color: #ffffff;">${project.title}</h4>
            <p class="text-sm mb-3" style="color: #a1a1aa;">${project.time}</p>
            <div class="flex flex-wrap gap-2">
                ${project.techStack.map(tech => 
                    `<span class="tech-tag inline-block px-2 py-1 rounded-md text-xs code-border" style="background: rgba(6, 182, 212, 0.1); color: #06b6d4; border: 1px solid rgba(6, 182, 212, 0.3); font-family: 'JetBrains Mono', monospace;">${tech}</span>`
                ).join('')}
            </div>
        </div>
    `).join('');
}

/**
 * 加载技能
 */
async function loadSkills() {
    return [
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'C/C++', level: 88 },
        { name: 'Machine Learning', level: 82 },
        { name: 'Backend Development', level: 85 },
        { name: 'Data Analysis', level: 80 },
        { name: 'Embedded Systems', level: 75 },
        { name: 'AI/ML', level: 88 }
    ];
}

/**
 * 渲染技能
 */
function renderSkills(skills) {
    const container = document.getElementById('skills-grid');
    if (!container) return;
    
    container.innerHTML = skills.map(skill => `
        <div class="rounded-lg p-4 code-border" style="background: #121212; border: 1px solid rgba(6, 182, 212, 0.3);">
            <div class="flex justify-between mb-2">
                <span class="text-sm font-medium" style="color: #06b6d4; font-family: 'JetBrains Mono', monospace;">${skill.name}</span>
                <span class="text-xs" style="color: #a1a1aa;">${skill.level}%</span>
            </div>
            <div class="w-full rounded-full h-2 code-border" style="background: #0a0a0f; border: 1px solid rgba(6, 182, 212, 0.3);">
                <div class="skill-bar h-2 rounded-full" style="width: ${skill.level}%;"></div>
            </div>
        </div>
    `).join('');
}

/**
 * 更新个人信息内容的语言
 */
function updatePersonalContent() {
    const personalTexts = {
        zh: {
            programming: '编程语言与工具',
            proficient: '精通',
            skilled: '熟练使用',
            familiar: '了解',
            ai: 'AI与产品能力',
            aiDeep: '深度理解',
            aiBasic: '基础能力',
            aiBackground: '背景优势',
            aiData: '数据驱动',
            languages: '语言能力',
            vision: '个人愿景',
            email1: '1371312849@qq.com',
            email2: 'leiwencheng@163.com',
            phone1: '(+86) 1817622815',
            phone2: '(+852) 59563887',
            english: '熟练（雅思7.0，CET6 536）',
            japanese: '简单沟通',
            visionText: '热爱AI行业及技术，热爱创造事物的过程，希望创造有价值的互联网产品，将前沿科学技术真正地用到社会实处。',
            others: '实习、课程与其他成就',
            internship: '实习经历',
            courses: '进修课程',
            corporate: '企业/训练营课程',
            selfstudy: '自学课程',
            edu: '教育背景与核心课程',
            edubg: '教育背景',
            corecourses: '核心课程与成绩'
        },
        en: {
            programming: 'Programming & Tools',
            proficient: 'Proficient in',
            skilled: 'Skilled in',
            familiar: 'Familiar with',
            ai: 'AI and Product Capabilities',
            aiDeep: 'Deep Understanding',
            aiBasic: 'Fundamental Ability',
            aiBackground: 'Background Advantage',
            aiData: 'Data-Driven',
            languages: 'Language Proficiency',
            vision: 'Personal Vision',
            email1: '1371312849@qq.com',
            email2: 'leiwencheng@163.com',
            phone1: '(+86) 1817622815',
            phone2: '(+852) 59563887',
            english: 'Fluent (IELTS 7.0, CET-6 536)',
            japanese: 'Basic Communication',
            visionText: 'Passionate about the AI industry and technology, loves the process of creation, aspiring to develop valuable internet products and apply cutting-edge scientific technology for practical social impact.',
            others: 'Internships, Courses & Others',
            internship: 'Internship Experience',
            courses: 'Coursework & Training',
            corporate: 'Corporate/Bootcamp Courses',
            selfstudy: 'Self-Study Courses',
            edu: 'Education & Core Courses',
            edubg: 'Education Background',
            corecourses: 'Core Courses and Grades'
        }
    };
    
    const texts = personalTexts[currentLang];
    
    // 更新各个元素
    const elements = {
        'programming-title': texts.programming,
        'programming-proficient-label': texts.proficient,
        'programming-skilled-label': texts.skilled,
        'programming-familiar-label': texts.familiar,
        'ai-title': texts.ai,
        'ai-deep': texts.aiDeep,
        'ai-basic': texts.aiBasic,
        'ai-background': texts.aiBackground,
        'ai-data': texts.aiData,
        'languages-title': texts.languages,
        'vision-title': texts.vision,
        'english-level': texts.english,
        'japanese-level': texts.japanese,
        'vision-text': texts.visionText,
        'others-title': texts.others,
        'internship-title': texts.internship,
        'courses-title': texts.courses,
        'corporate-title': texts.corporate,
        'selfstudy-title': texts.selfstudy,
        'edu-title': texts.edu,
        'edu-bg-title': texts.edubg,
        'core-courses-title': texts.corecourses
    };
    
    for (const [id, text] of Object.entries(elements)) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }
}

/**
 * 更新标签文本
 */
function updateTabTexts() {
    const texts = tabTexts[currentLang];
    document.querySelectorAll('.tab-text-home').forEach(el => el.textContent = texts.home);
    document.querySelectorAll('.tab-text-projects').forEach(el => el.textContent = texts.projects);
    document.querySelectorAll('.tab-text-personal').forEach(el => el.textContent = texts.personal);
    document.querySelectorAll('.tab-text-contact').forEach(el => el.textContent = texts.contact);
    
    // 更新其他文本
    const skillsTitle = document.getElementById('skills-title');
    const featuredTitle = document.getElementById('featured-title');
    const contactTitle = document.getElementById('contact-title');
    const educationTitle = document.getElementById('contact-education-title');
    const locationTitle = document.getElementById('contact-location-title');
    
    if (skillsTitle) skillsTitle.textContent = texts.skills;
    if (featuredTitle) featuredTitle.textContent = texts.featured;
    if (contactTitle) contactTitle.textContent = texts.contactTitle;
    if (educationTitle) educationTitle.textContent = texts.educationTitle;
    if (locationTitle) locationTitle.textContent = texts.locationTitle;
    
    // 更新个人信息
    updatePersonalContent();
}

/**
 * 获取不同标签页的导航配置
 */
function getSidebarConfig() {
    const activeTabContent = document.querySelector('.tab-content.active');
    if (!activeTabContent) return [];
    
    const activeTabId = activeTabContent.id;
    
    // 根据不同的标签页返回不同的导航配置
    switch(activeTabId) {
        case 'personal-tab':
            return [
                { id: 'programming-skills-section', text: { zh: '编程语言与工具', en: 'Programming & Tools' } },
                { id: 'ai-capabilities-section', text: { zh: 'AI与产品能力', en: 'AI & Product Capabilities' } },
                { id: 'languages-section', text: { zh: '语言能力', en: 'Language Proficiency' } },
                { id: 'vision-section', text: { zh: '个人愿景', en: 'Personal Vision' } },
                { id: 'others-achievements', text: { zh: '其他成就', en: 'Other Achievements' } },
                { id: 'education-exp', text: { zh: '教育背景', en: 'Education & Experience' } }
            ];
        case 'projects-tab':
            return [
                { id: 'ai-ml', text: { zh: '人工智能与机器学习', en: 'AI & Machine Learning' } },
                { id: 'backend', text: { zh: '后端与系统开发', en: 'Backend & System Development' } },
                { id: 'data-mining', text: { zh: '数据分析与挖掘', en: 'Data Analysis & Mining' } },
                { id: 'ee-embedded', text: { zh: '电子信息与嵌入式', en: 'EE & Embedded Systems' } }
            ];
        case 'landing-tab':
            return [
                { id: 'hero-section', text: { zh: '个人简介', en: 'About Me' } },
                { id: 'featured-projects-section', text: { zh: '特色项目', en: 'Featured Projects' } },
                { id: 'skills-section', text: { zh: '核心技能', en: 'Core Skills' } }
            ];
        default:
            return [];
    }
}

/**
 * 初始化侧边栏导航
 */
function initSidebar() {
    const sidebar = document.getElementById('left-sidebar-nav');
    if (!sidebar) return;
    
    const sections = getSidebarConfig();
    
    if (sections.length === 0) {
        sidebar.innerHTML = '';
        return;
    }
    
    sidebar.innerHTML = sections.map(section => {
        const text = section.text[currentLang];
        return `
            <a href="#${section.id}" class="block px-3 py-2 text-sm text-gray-400 hover:text-cyan-400 sidebar-link" 
               onclick="event.preventDefault(); const el = document.getElementById('${section.id}'); if(el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); return false;">
                ${text}
            </a>
        `;
    }).join('');
    
    // 监听滚动，更新激活状态
    let currentActive = '';
    const updateActiveLink = () => {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const el = document.getElementById(section.id);
            if (el) {
                const top = el.offsetTop;
                const bottom = top + el.offsetHeight;
                
                if (scrollPos >= top && scrollPos < bottom) {
                    if (currentActive !== section.id) {
                        currentActive = section.id;
                        document.querySelectorAll('.sidebar-link').forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${section.id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                }
            }
        });
    };
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // 初始调用
}

/**
 * 初始化应用
 */
async function init() {
    try {
        // 更新语言UI
        updateLanguageUI();
        updateTabTexts();
        
        // 按顺序加载所有内容
        for (const item of contentMapping) {
            await loadContent(item);
        }
        
        // 初始化首页内容
        initLandingPage();
        
        // 初始化侧边栏
        initSidebar();
        
        // 初始化滚动进度条
        initScrollProgress();
        
        console.log('Website initialized successfully');
    } catch (error) {
        console.error('Failed to initialize website:', error);
    }
}

/**
 * 初始化滚动进度条
 */
function initScrollProgress() {
    const scrollProgress = document.getElementById('scroll-progress');
    if (!scrollProgress) return;
    
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / scrollHeight) * 100;
        scrollProgress.style.width = progress + '%';
    });
}

/**
 * 切换语言
 */
function toggleLanguage() {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    updateLanguageUI();
    updateTabTexts();
    
    // 重新初始化侧边栏
    initSidebar();
    
    // 重新加载内容
    init();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 绑定语言切换按钮事件
    const langSwitch = document.getElementById('lang-switch');
    if (langSwitch) {
        langSwitch.addEventListener('click', toggleLanguage);
    }
    
    // 绑定标签切换事件
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
    
    // 初始化应用
    init();
});

// 微信二维码弹窗功能
function showWeChatQR() {
    const modal = document.getElementById('wechat-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeWeChatQR() {
    const modal = document.getElementById('wechat-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function copyWeChatID() {
    const wechatID = 'Latrell233';
    navigator.clipboard.writeText(wechatID).then(() => {
        alert('微信号已复制到剪贴板！');
    }).catch(err => {
        console.error('复制失败:', err);
        // 备用方案
        const textarea = document.createElement('textarea');
        textarea.value = wechatID;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('微信号已复制到剪贴板！');
    });
}

// 点击弹窗外部关闭
document.addEventListener('click', (e) => {
    const modal = document.getElementById('wechat-modal');
    if (modal && e.target === modal) {
        closeWeChatQR();
    }
});

// 打字机效果
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function typing() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

// 在加载完成后添加打字机效果
window.addEventListener('load', () => {
    const gradientText = document.querySelector('.gradient-text');
    if (gradientText) {
        const text = gradientText.textContent;
        typeWriter(gradientText, text, 80);
    }
});

// 导出函数供调试使用
window.ResumeApp = {
    init,
    toggleLanguage,
    loadContent,
    renderProjectCard,
    currentLang: () => currentLang,
    showWeChatQR,
    closeWeChatQR,
    copyWeChatID
};