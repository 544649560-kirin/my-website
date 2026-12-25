// ============================================
// 麒麟个人站 · 数据配置文件
// 以后维护内容，只需要改这个文件就行！
// ============================================

const siteData = {

  // ===== 基本信息 =====
  info: {
    name: '麒麟',
    nameEn: 'Kirin',
    title: 'AI 创作者 · 数字园丁',
    verticalSlogan: '山巅之上 · 日出之时',
    description: '饮茶与写作，远山与薄雾，尽人事而听天命，传统的人做科技的事。',
    quote: '宋韵意境 · 科技表达\n以古人之心，创今日之新',
    heroImage: 'hero-bg.jpg',
    heroBgImage: 'art-cover-song.png'
  },

  // ===== 关于我 =====
  about: {
    title: '关 于 麒 麟',
    subtitle: '在灯下读书、思考、创造的数字园丁',
    heading: '把读进来的心思，<br><span class="highlight">捏成能跑能用的产品</span>',
    paragraphs: [
      '我是 Kirin（麒麟）。总把翻旧的书、发亮的屏幕和待办的本子一并摊在灯下，让每一段读进来的心思先在笔尖活过，再被我亲手捏成能跑能用的产品。',
      '对 AI 充满好奇——从对话生成到视频创作，从工具效率到艺术表达，我热衷于探索 AI 在生活和创作中的各种可能。',
      '这个小站是我的数字花园，记录探索的轨迹，也分享那些最终落了地的产出。欢迎你来逛逛。'
    ],
    sideImage: 'art-landscape.jpg',
    sideImageTitle: '远山有意',
    sideImageSubtitle: 'AI 生成 · 宋画山水风格',
    stats: [
      { number: '4', label: '主力工具' },
      { number: '∞', label: '创作想法' },
      { number: '1', label: '颗好奇心' }
    ]
  },

  // ===== 常用工具 =====
  tools: [
    {
      index: '壹',
      seal: '辦',
      name: 'WorkBuddy',
      desc: '工作流 AI 助手，处理日常事务，效率拉满。',
      bgImage: 'art-song-tea.jpg'
    },
    {
      index: '贰',
      seal: '思',
      name: 'DeepSeek',
      desc: '深度思考型 AI，复杂问题与代码推理的好帮手。',
      bgImage: 'art-landscape.jpg'
    },
    {
      index: '叁',
      seal: '創',
      name: 'TRAE',
      desc: 'AI 编程与创作好帮手，写代码、做网页一把好手。',
      bgImage: 'art-chrysanthemum.jpg'
    },
    {
      index: '肆',
      seal: '躍',
      name: '阶跃星辰',
      desc: '国产大模型之光，理解中文、生成内容都很对味。',
      bgImage: 'art-plum-crane.jpg'
    }
  ],

  // ===== 作品区（按分类组织） =====
  works: {

    // --- 影像 ---
    video: {
      title: '影 像',
      titleEn: 'Video',
      featured: {
        type: 'video',
        videoUrl: 'kirin-coffee.mp4',
        poster: 'art-cover-song.png',
        badge: '精 选 作 品',
        title: 'Kirin · 桂花拿铁',
        desc: 'AI 生成的创意咖啡短片，一杯桂花拿铁的治愈时光。探索味觉与视觉的碰撞，让咖啡也能有诗意的表达。',
        meta: [
          { text: '时长 · 约 10 秒', status: false },
          { text: '工具 · AI 视频生成', status: false },
          { text: '主题 · 咖啡', status: false }
        ]
      }
    },

    // --- 互动作品（可交互的实时渲染，点卡片进独立页） ---
    interactive: {
      title: '互 动',
      titleEn: 'Interactive',
      items: [
        {
          index: '叁',
          seal: '語',
          name: '英语探险岛 · 六下互动课件',
          desc: '给六年级做的英语闯关页：单词配对、句子拼装、课本原句跟读、开口转盘、我的小报，22 颗星可收集。',
          bgImage: 'art-landscape.jpg',
          url: 'english-6b/',
          meta: [
            { text: '可交互', status: true },
            { text: '人教版 PEP 六下 · 99 词 44 句 · 165 段发音', status: false }
          ],
          detail: `
            <p>一份<strong>可以直接在课堂上用</strong>的互动课件，内容取自人教版 PEP 六年级下册（新版）Unit 1–4、Graduation week，词汇与句型分别对照 Appendix 2 单元词汇表和 Appendix 4 常用表达法；全册 99 个词、44 个句型与 7 个语法点已收进「全册词句宝库」。</p>
            <h4>五种玩法</h4>
            <ul>
              <li><strong>单词侦探</strong>：英文与中文配对；</li>
              <li><strong>句子修理厂</strong>：把课本原句打乱的词块拼回去；</li>
              <li><strong>闯关选择题</strong>：课本句型与词汇，答错不扣星；</li>
              <li><strong>开口转盘</strong>：随机抽说话任务，两人一组开口，没有标准答案；</li>
              <li><strong>我的小报</strong>：写下自己的三句话并自评，进度存在本机。</li>
            </ul>
            <h4>不赶进度</h4>
            <p>四座单元岛加毕业周挑战可任意顺序进入，不打分、不排名、可反复重玩；难度从认词、造句、答题到自由表达逐层递进。</p>
            <h4>发音</h4>
            <p>全部单词、课本原句、句型与对话共配了 165 段预生成的美式语音（语速放慢到 145），<strong>离线也能播放</strong>，不依赖浏览器朗读。课本原句跟读区点一下小喇叭即可听。</p>
            <h4>直接打开</h4>
            <p><a href="english-6b/" target="_blank" rel="noopener">进入英语探险岛 ↗</a></p>
          `
        },
        {
          index: '壹',
          seal: '燈',
          name: '灯塔 · 风暴',
          desc: '纯代码生成的像素动画：软件逐像素渲染 + Bayer 有序抖动，红白灯塔在冷风暴里扫出光束。',
          bgImage: 'art-lighthouse.jpg',
          url: 'lighthouse-storm.html',
          meta: [
            { text: '可交互', status: true },
            { text: 'Canvas · 像素艺术', status: false }
          ],
          detail: `
            <p>一个<strong>会动的像素画</strong>：整幅画面没有一个图片素材，全部由代码逐像素画出来，在480×270 的内部缓冲里渲染，再用整数倍最近邻放大铺满屏幕。</p>
            <h4>像素质感从哪来</h4>
            <p>Bayer 4×4 <strong>有序抖动</strong>。渐变本身只有 9 级色阶，靠抖动矩阵在相邻两色之间做空间混搭，于是得到远多于实际色数的层次——这是像素质感的根基，不是滤镜。</p>
            <h4>画了什么</h4>
            <ul>
              <li><strong>风暴云</strong>：团块状密度场累积，每朵云由多个椭圆叠出蓬松体积，边缘用噪声打碎；</li>
              <li><strong>旋转光束</strong>：绕垂直轴转一圈，投影到屏幕做透视缩短，三段式（核心亮线 + 体积光锥 + 远端衰减）；</li>
              <li><strong>闪电</strong>：主干强制细长竖直（横向跨度 ≤26px）+ 分支 + 多脉冲频闪，不是劈一次就完；</li>
              <li><strong>冷暖对比</strong>：全场冷蓝，唯一暖色是灯室与塔窗—— 风暴越冷，那点暖光越像锚。</li>
            </ul>
            <h4>一个有意思的技术坑</h4>
            <p>竖屏时如果按常规「铺满裁切」，画面要放大到 7 倍，480宽里只剩 130px 可见，光束和闪电全被裁掉。改法是让<strong>内部缓冲高度自适应</strong>——竖屏补天补海，而不是裁两侧；但高度有性能红线（纯软件渲染，成本随像素量线性涨），超过阈值宁可裁一点海面也不能让帧率掉到卡。</p>
            <p class="tip-hint">按 <strong>H</strong> 键可隐藏片名，方便录屏。</p>
            <h4>直接打开</h4>
            <p><a href="lighthouse-storm.html" target="_blank" rel="noopener">进入灯塔 · 风暴 ↗</a></p>
          `
        },
        {
          index: '贰',
          seal: '皮',
          name: '麒麟 · 手工皮具宣传页',
          desc: '为手作皮具店主做的一页滚动故事：一条缝线从头缝到尾，讲十年手艺、头层牛皮，和一只卡包的诞生。',
          bgImage: 'art-song-tea.jpg',
          url: 'kirin-leather/',
          meta: [
            { text: '单页 H5', status: true },
            { text: '滚动叙事 · 缝线动效', status: false }
          ],
          detail: `
            <p>给手工皮具店主做的宣传页，只做展示导流、不能下单。整页围绕一句话展开：<strong>每只卡包，麒麟亲手缝</strong>。</p>
            <h4>怎么讲的</h4>
            <ul>
              <li><strong>一条线</strong>：缝线从首屏开始，随滚动一针一针缝完整页，针眼跟着走——手艺这件事不用嘴说，让线去说；</li>
              <li><strong>十年</strong>：进入视口时数字从 0 数到 10，讲的是"同一双手"；</li>
              <li><strong>三道工序</strong>：裁皮、打孔、缝线，各配一张图；</li>
              <li><strong>签名收尾</strong>：页尾留给二维码与进店入口。</li>
            </ul>
            <h4>技术</h4>
            <p>单文件 HTML + 本地 GSAP / ScrollTrigger，滚动驱动 SVG 路径绘制与针眼位移；动效尊重系统的"减弱动态效果"设置，关掉时直接呈现最终态。字体走 CDN，加载失败自动回退系统中文字体，微信里也能看。</p>
            <h4>当前状态</h4>
            <p>页面内的商品图为<strong>示意占位图</strong>，正式上线前会逐张换成店主实拍；二维码与进店链接同为占位。</p>
            <h4>直接打开</h4>
            <p><a href="kirin-leather/" target="_blank" rel="noopener">进入宣传页 ↗</a></p>
          `
        },
        {
          index: '肆',
          seal: '莊',
          name: '庄子 · 解忧签',
          desc: '八支竹签，每支一句《庄子》原文配一句白话回怼。今天的内耗，两千三百年前有人回过。',
          bgImage: 'art-song-tea.jpg',
          url: 'zhuangzi-lots.html',
          meta: [
            { text: '可交互', status: true },
            { text: '庄子 · 抽签 · 八支', status: false }
          ],
          detail: `
            <p>一只竹签筒，八支签，对应八种常见的内耗：什么都想学、被评价、改不了的现实、关系耗损、比较同龄人、怕来不及、被工具牵着走、急着要结果。</p>
            <h4>怎么玩</h4>
            <p>点签筒或「摇一支签」，竹签晃动后抽出一支：先读到《庄子》原文与出处，再读到一句白话回怼。可复制签文，已抽过的签会记在下方签簿里，八支抽齐后可重置。</p>
            <h4>分寸</h4>
            <p>八条原文逐条核过出处（《养生主》《逍遥游》《人间世》《大宗师》《齐物论》《山木》）；白话回怼由阶跃 step-canvas-internal 起草、人工校订，只求具体、不熬鸡汤。进度存在本机。</p>
            <h4>直接打开</h4>
            <p><a href="zhuangzi-lots.html" target="_blank" rel="noopener">进入解忧签 ↗</a></p>
          `
        },
        {
          index: '伍',
          seal: '鑄',
          name: '铸物',
          desc: '写一句话，实时拉出一坯独一无二的 3D 器物：器形、釉色、开片与刻字都由那句话决定，可旋转把玩、导出器物卡。',
          bgImage: 'art-song-tea.jpg',
          url: 'zhuwu.html',
          meta: [
            { text: '可交互', status: true },
            { text: '3D · 程序化陶瓷 · 一句话成器', status: false }
          ],
          detail: `
            <p>一句话进炉，按语义决定器型族（盏、瓶、罐、钵）与釉色：茶、杯、拿铁出矮敞口盏；花瓶出细颈高身；罐藏出鼓腹短颈；风暴出霁蓝高开片；桂花、秋、奶出奶褐暖釉；庄子、山、道出微不对称的器身。</p>
            <h4>怎么玩</h4>
            <p>输入任意一句话点「铸」，或点示例词直接开炉。拖动旋转、滚轮缩放、双击回正；右侧可换釉色、改刻字、切布光，最后导出一张带器名与那句话的器物卡。进度与坯号存在本机。</p>
            <h4>技术</h4>
            <p>本地 Three.js 程序化生成 28 点带壁厚剖面与内壁，Canvas 纹理画窑变、弦纹、开片与刻字，PMREM 生成暗场摄影棚反射，不用任何外部模型或贴图。剖面几何由阶跃 step-canvas-internal 起草，扩展为四族器型后人工校订。</p>
            <h4>直接打开</h4>
            <p><a href="zhuwu.html" target="_blank" rel="noopener">进入铸物 ↗</a></p>
          `
        }
      ]
    },

    // --- 绘画 ---
    painting: {
      title: '绘 画',
      titleEn: 'Painting',
      items: [
        {
          image: 'art-cover-song.png',
          tag: 'AI 绘画',
          title: '宋韵山水',
          desc: '宋代美学山水长卷风格'
        },
        {
          image: 'art-plum-crane.jpg',
          tag: 'AI 绘画',
          title: '梅鹤清韵',
          desc: '梅妻鹤子，清雅脱俗'
        },
        {
          image: 'art-song-tea.jpg',
          tag: 'AI 绘画',
          title: '宋茶雅集',
          desc: '宋人点茶，一盏清欢'
        },
        {
          image: 'art-chrysanthemum.jpg',
          tag: 'AI 绘画',
          title: '秋菊傲霜',
          desc: '采菊东篱下，悠然见南山'
        },
        {
          image: 'art-qingming.jpg',
          tag: 'AI 绘画',
          title: '清明风物',
          desc: '市井烟火，盛世繁华'
        },
        {
          image: 'art-landscape.jpg',
          tag: 'AI 绘画',
          title: '远山有意',
          desc: '山高水长，意境悠远'
        }
      ]
    },

    // --- 写作 ---
    writing: {
      title: '写 作',
      titleEn: 'Writing',
      items: [
        {
          index: '壹',
          seal: '评',
          name: '评论 + 散文',
          desc: '评论与散文，兼及房地产与存量时代观察，把所思所想写成普通人读得懂的文字。',
          bgImage: 'art-cover-song.png',
          url: 'https://mp.weixin.qq.com/s/jQJdKdAAeA9Kok5NXCFXrQ', // 微信公众号文章
          meta: [
            { text: '连载中', status: true },
            { text: '评论 · 散文 · 地产', status: false }
          ]
        },
        {
          index: '贰',
          seal: '智',
          name: 'AI coding & 具身智能',
          desc: '聚焦 AI 编程与具身智能，追踪前沿产品与资讯，做业余而认真的观察。',
          bgImage: 'art-landscape.jpg',
          url: 'https://mp.weixin.qq.com/s/9CAZnEs4X35bStiBhzcA3w', // 微信公众号文章
          meta: [
            { text: '连载中', status: true },
            { text: 'AI 观察', status: false }
          ]
        },
        {
          index: '叁',
          seal: '筆',
          name: '读书笔记',
          desc: '第一人称读葛兆光《中国思想史》、布迪厄《区隔》等，把古典与理论接到当下。',
          bgImage: 'art-song-tea.jpg',
          url: 'https://mp.weixin.qq.com/s/8XhWFFKxfSDsIKlqW69s1Q', // 微信公众号文章
          meta: [
            { text: '不定期', status: false },
            { text: '思想史 · 社会学', status: false }
          ]
        },
        {
          index: '肆',
          seal: '物',
          name: '科普 · 诺贝尔物理学奖',
          desc: '2026 物理诺奖：哈尔岑用一立方千米南极冰造出中微子望远镜，给人类观察宇宙多添了一类"不拐弯的信使"。',
          bgImage: 'art-lighthouse.jpg',
          url: 'https://mp.weixin.qq.com/s/Hj5gvUI23uRi-fKFX7r_XQ',
          meta: [
            { text: '科普', status: true },
            { text: '中微子 · 冰立方', status: false }
          ]
        },
        {
          index: '伍',
          seal: '化',
          name: '科普 · 诺贝尔化学奖',
          desc: '2026 化学诺奖：卡甘与硖合让分子只生成一种镜像，从手性偏差到生命起源之谜都有落点。',
          bgImage: 'art-chrysanthemum.jpg',
          url: 'https://mp.weixin.qq.com/s/UTK2n2lGXQwwraDDiu5qVQ',
          meta: [
            { text: '科普', status: true },
            { text: '手性 · 不对称合成', status: false }
          ]
        },
        {
          index: '陆',
          seal: '文',
          name: '科普 · 诺贝尔文学奖',
          desc: '2026 文学诺奖：安妮·卡森把古希腊神话与诗歌改写成当代诗与散文，成为诺奖史上第19位女性得主。',
          bgImage: 'art-landscape.jpg',
          url: 'https://mp.weixin.qq.com/s/kmInJFVu-zQAPCEapxBR6A',
          meta: [
            { text: '科普', status: true },
            { text: '安妮·卡森', status: false }
          ]
        },
        {
          index: '柒',
          seal: '機',
          name: '便利店给机器人排了夜班',
          desc: '香港三家便利店、丹麦一间超市，人形机器人正从演示走向真正的夜班——先接没人愿干的时段，而非一上来替代白天店员。',
          bgImage: 'art-cover-song.png',
          url: 'https://mp.weixin.qq.com/s/Hw90ts0p3OlOHijX6GKBZA',
          meta: [
            { text: '2026.10.12', status: true },
            { text: '具身智能 · 观察', status: false }
          ]
        },
        {
          index: '捌',
          seal: '經',
          name: '科普 · 诺贝尔经济学奖',
          desc: '2026 经济诺奖：霍尔与伍德福德为"熨平"经济波动重建微观地基——从每个家庭如何花钱，讲到央行如何管理预期。',
          bgImage: 'art-plum-crane.jpg',
          url: 'https://mp.weixin.qq.com/s/SnoyFIrTguXFwqqX8wRUWg',
          meta: [
            { text: '科普', status: true },
            { text: '霍尔 · 伍德福德', status: false }
          ]
        }
      ]
    },

    // --- 我在做的项目 ---
    projects: {
      title: '我 在 做 的 项 目',
      titleEn: 'Projects',
      items: [
        {
          index: '壹',
          seal: '台',
          name: 'MVP Workbench',
          desc: '本地 AI 工作台：文本生成接 DeepSeek，图像生成接阶跃星辰，把想法就地做成能跑的东西。',
          bgImage: 'art-landscape.jpg',
          url: '', // 填项目仓库/演示链接，留空则卡片不可点击
          meta: [
            { text: '运行中', status: true },
            { text: 'DeepSeek · 阶跃', status: false }
          ],
          detail: `
            <p>本地个人 AI 工作台，把想法就地做成能跑的产品，常驻本机运行。</p>
            <h4>它接的是什么</h4>
            <p>文本生成接 <strong>DeepSeek</strong> API，图像生成评估接 <strong>阶跃星辰（StepFun）</strong>；底座是一套工作流 AI 工具（类 WorkBuddy / DeepSeek Harness），把对话、出图、写代码串成一条流水线。</p>
            <h4>了解更多</h4>
            <p>
              <a href="https://platform.deepseek.com" target="_blank" rel="noopener">DeepSeek 开放平台 ↗</a><br>
              <a href="https://platform.stepfun.com" target="_blank" rel="noopener">阶跃星辰 StepFun ↗</a><br>
              <a href="https://www.workbuddy.cn" target="_blank" rel="noopener">WorkBuddy ↗</a>
            </p>
            <h4>一点提示</h4>
            <p>DeepSeek 账号下两把 Key <strong>余额共享</strong>，欠费时切换无效，需先充值；阶跃 Key 放在 <code>~/.stepfun/api_key</code>，由服务端自动读取。</p>
          `
        },
        {
          index: '贰',
          seal: '集',
          name: 'dp-collect',
          desc: '数据采集系统，DB + 在线表单双能力，从采集到落库一条线。',
          bgImage: 'art-song-tea.jpg',
          url: '', // 填项目仓库/演示链接，留空则卡片不可点击
          meta: [
            { text: '建设中', status: true },
            { text: 'DB · 在线表单', status: false }
          ],
          detail: `
            <p>数据采集系统，提供 <strong>DB + 在线表单</strong> 双能力，目标是把「人填 → 库存」这一步自动化，去掉人工搬运。</p>
            <h4>实现路径（概念层，不绑平台）</h4>
            <ul>
              <li><strong>① 表单层</strong>：在线表单采集，浏览器填写即提交，无需本地安装；</li>
              <li><strong>② 校验层</strong>：提交时做格式与必填校验，脏数据挡在入库前；</li>
              <li><strong>③ 落库层</strong>：结构化写入数据库，自动建表或追加，字段可配置；</li>
              <li><strong>④ 查询导出</strong>：按条件检索、导出，供后续分析复用。</li>
            </ul>
            <h4>怎么落地</h4>
            <p>不必绑死某个平台——任何「带数据库能力的表单工作流」都能搭：可用 <a href="https://www.workbuddy.cn" target="_blank" rel="noopener">WorkBuddy</a> 的采集类技能快速起一个，也可自建前端表单 + 轻量数据库（如 SQLite / Postgres）。核心是把采集到落库做成一条线，而不是每次手动拷表。</p>
            <h4>当前状态</h4>
            <p>建设中——架构与目标已清晰，正逐步把各层打通。</p>
          `
        },
      ]
    }
  },

  // ===== 技能标签 =====
  skills: [
    {
      category: 'AI 工具使用',
      items: ['Prompt 工程', 'AI 绘画', 'AI 写作', 'AI 视频', 'AI 编程']
    },
    {
      category: '技术栈',
      items: ['Python', 'HTML / CSS', 'JavaScript', '数据分析']
    },
    {
      category: '兴趣领域',
      items: ['大语言模型', 'AIGC 创作', '阅读写作', '咖啡文化', '数字花园', '宋代美学']
    }
  ],

  // ===== 联系方式 =====
  contact: {
    title: '找 我 聊 聊',
    desc: '如果你也喜欢阅读、创作和 AI，欢迎来找我交流！',
    links: [
      {
        type: 'email',
        label: '邮箱',
        url: 'mailto:mmcn7400@agent.qq.com'
      },
      {
        type: 'github',
        label: 'GitHub',
        url: 'https://github.com/544649560-kirin'
      },
      {
        type: 'wechat',
        label: '微信',
        url: 'wechat-qr.png'
      }
    ]
  },

  // ===== 页脚 =====
  footer: {
    text: '山巅之上 · 日出之时 · Made by Kirin · Hosted on GitHub Pages'
  }

};
