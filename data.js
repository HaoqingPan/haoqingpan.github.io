/* ============================================================
   Site content. Edit this file to change text, contact info
   or projects. Images live in assets/img/.
   Each text field has an English (en) and Chinese (zh) version.
   ============================================================ */

window.SITE = {
  name: { en: "Haoqing (Justin) Pan", zh: "潘昊卿 Haoqing (Justin) Pan" },
  owner: "Haoqing (Justin) Pan",
  contact: {
    email: "1425632349phq@gmail.com",
    phone: "+1 614-282-1568",
    china: {
      email: "1425632349@qq.com",
      phone: "+86 133 8166 9231",
      wechat: "13381669231",
      qq: "1425632349"
    },
    linkedin: "https://www.linkedin.com/in/%E6%98%8A%E5%8D%BF-%E6%BD%98-54692a308/"
  },
  modes: {
    industrial: {
      label: { en: "Industrial Designer", zh: "工业设计师" },
      short: { en: "Industrial", zh: "工业设计" },
      heroLabel: { en: "Industrial Design", zh: "工业设计" },
      featured: [
        { id: "orato", label: { en: "Product design · Research to prototype", zh: "产品设计 · 调研到原型" } },
        { id: "cross-black-king", label: { en: "Toy design · Articulation and modularity", zh: "玩具设计 · 可动与模块化" } }
      ],
      tagline: {
        en: "I design products around how they’ll be used, bringing the care for structure and feel that I love in toy design to every project.",
        zh: "我会从实际使用的场景出发设计产品，尤其喜欢玩具设计，也会把其中对结构和手感的讲究带进每一个设计。"
      },
      about: {
        "en": [
          "I grew up building model kits, and that’s where I first got curious about how parts fit together and move. When I design a product, I start by observing who will use it, how it fits into their day, and what could make it easier to use.",
          "I sketch different approaches, then use 3D models and physical prototypes to test size, feel, and how the parts work together. I consider materials, manufacturing processes, and cost as I refine the design, so the product feels right in use and can be made as intended."
        ],
        "zh": [
          "小时候拼装玩具时，我总想弄清楚零件是怎么连接、怎么动起来的。现在做产品设计，我会先观察谁在用、在什么场景下用，以及哪些地方可以做得更顺手。",
          "我先用草图比较不同方案，再通过 3D 建模和实物原型验证尺寸、手感和结构。我也会把材料、制造工艺和成本放进设计取舍里，让产品用起来顺手，也能按设计落地。"
        ]
      }
    },
    game: {
      label: { en: "Game Designer", zh: "游戏设计师" },
      short: { en: "Game", zh: "游戏设计" },
      heroLabel: { en: "Game Design", zh: "游戏设计" },
      featured: [
        { id: "reclaim-the-colors", title: { en: "Reclaim the Colors", zh: "夺回色彩" }, label: { en: "Game design · Playable", zh: "玩法设计 · 可试玩" } },
        { id: "mechacheirus", title: "Mechacheirus", label: { en: "Game art · 3D character modeling", zh: "游戏美术 · 3D 角色建模" } }
      ],
      tagline: {
        en: "I like coming up with original mechanics and putting them into the games I make, and I enjoy creating 3D models and materials.",
        zh: "我喜欢构思原创玩法，并把它们带进自己做的游戏，也喜欢制作 3D 模型和材质资产。"
      },
      about: {
        "en": [
          "When I play games, I pay close attention to what makes the mechanics fun. I’m especially drawn to RPGs. In open worlds, I like taking my time, discovering how the setting works and piecing together the story as I explore.",
          "When I make games, I start with an original mechanic and think about what players do, what choices they make, and why they’d want to try again. I also enjoy 3D modeling and material work, shaping characters and environments that support how the game plays."
        ],
        "zh": [
          "玩游戏时，我最在意的是玩法本身有没有趣。我尤其喜欢 RPG，也喜欢按自己的节奏慢慢逛开放世界，在探索中了解它的世界观和故事。",
          "自己做游戏时，我喜欢从原创的核心玩法入手，琢磨玩家会做什么、会怎样选择，以及为什么还想再试一次。我也喜欢做 3D 建模和材质，让角色与场景的视觉细节和玩法相互呼应。"
        ]
      }
    },
    art: {
      label: { en: "Artist", zh: "绘画" },
      short: { en: "Art", zh: "绘画" },
      tagline: {
        en: "Watercolor, ink and pen drawings made in my free time.",
        zh: "业余时间创作的水彩、水墨和钢笔画。"
      }
    }
  },
  about: {
    en: [
      "I design collectible, playable toys, backed by a complete industrial design process. I've loved monsters since I was a kid, and creating my own is the reason I chose industrial design.",
      "I find opportunities through user research such as surveys, interviews and observation, develop them through sketching, 3D modeling and physical prototyping, and deliver designs with materials, processes and cost in mind. 3D modeling is my strongest skill, from hard-surface modeling and engineering drawings to final renders.",
      "I'm now a graduate student at SCAD, studying industrial design alongside game development to learn character design and player psychology for building better articulated toys."
    ],
    zh: [
      "我专注于设计可收藏、可玩性强的玩具，并以完整的工业设计流程作为支撑。我从小就喜欢怪兽，创造属于自己的怪兽，正是我选择工业设计的原因。",
      "我通过问卷、访谈和观察等用户调研发现机会，再经过草图、3D 建模和实物原型来推进设计，最终交付考虑了材料、工艺和成本的方案。3D 建模是我最擅长的部分，从硬表面建模、工程图到最终渲染都能完成。",
      "我目前在 SCAD 读研究生，同时学习工业设计和游戏开发，希望借助角色设计和玩家心理的知识，做出更好的可动玩具。"
    ]
  },
  education: [
    { school: { en: "Savannah College of Art and Design (SCAD)", zh: "萨凡纳艺术与设计学院（SCAD）" },
      degree: { en: "M.A. in Industrial Design · M.A. in Interactive Design and Game Development", zh: "工业设计硕士 · 交互设计与游戏开发硕士" },
      years: { en: "2024 – 2027 (expected)", zh: "2024 – 2027（预计）" } },
    { school: { en: "Columbus College of Art & Design (CCAD)", zh: "哥伦布艺术与设计学院（CCAD）" },
      degree: { en: "B.F.A. Industrial Design, cum laude", zh: "工业设计学士，优等毕业（Cum Laude）" },
      years: { en: "2020 – 2024", zh: "2020 – 2024" } }
  ],
  skills: [
    { h: { en: "3D and visualization", zh: "3D 与可视化" }, v: "SolidWorks · Rhino · Maya · KeyShot · Substance 3D Painter · Unreal Engine 5" },
    { h: { en: "Prototyping", zh: "原型制作" }, v: { en: "Cardboard mockups · 3D printing · CNC · physical models and finishing", zh: "纸板模型 · 3D 打印 · CNC · 实物模型与表面处理" } },
    { h: { en: "Design process", zh: "设计流程" }, v: { en: "User research · market analysis · concept development · sketching", zh: "用户调研 · 市场分析 · 概念发展 · 草图" } },
    { h: { en: "Languages", zh: "语言" }, v: { en: "Chinese (native) · English · Japanese (conversational)", zh: "中文（母语）· 英语 · 日语（日常会话）" } }
  ]
};

/* team: "solo" or "team".  credit: who did what.
   Every image is shown with the project's copyright line. */
window.PROJECTS = [
  /* ---------------- INDUSTRIAL ---------------- */
  {
    id: "orato", cat: "industrial", year: 2025, team: "team", cover: "orato-01.jpg",
    title: { en: "Orato", zh: "Orato" },
    sub: { en: "Tactile companion for public speaking", zh: "演讲焦虑触感辅助器" },
    summary: {
      en: "After surveying 42 people and observing speakers, Yile Wu and I paired a ring-style slide control with a squeezable grip so speakers could still gesture. We used a full-scale prototype to check whether the thumb could comfortably reach the controls.",
      zh: "收集 42 份问卷并观察演讲后，我和吴宜乐把戒指式翻页控制与可挤压的握把结合，希望演讲者操作时仍能自然做手势。我们用等比例原型检查拇指能否够到按键。"
    },
    context: { en: "SCAD · IDUS 713", zh: "SCAD · IDUS 713" },
    members: [
      { name: {"en":"Haoqing (Justin) Pan","zh":"潘昊卿（Haoqing Pan）"}, role: {"en":"Research, concept design, CAD modeling, rendering and physical prototyping","zh":"调研、概念设计、CAD 建模、渲染与实物原型"} },
      { name: {"en":"Yile Wu","zh":"吴宜乐"}, role: {"en":"Contributed throughout the project, focusing on research, product design, modeling and rendering","zh":"参与项目各阶段，主要承担调研、产品设计、建模与效果图渲染"} }
    ],
    copyright: "© 2025 Haoqing (Justin) Pan & Yile Wu",
    sections: [
      { h: { en: "The problem", zh: "问题" },
        p: { en: "Right before a talk, one hand holds the clicker and the other has nowhere to go. Speakers manage slides, nerves and the audience at once, but remotes only help with slides. We asked: what does a speaker's hand need to do, and can one object support all of it?",
             zh: "演讲开始前，一只手拿着翻页笔，另一只手无处安放。演讲者要同时应付幻灯片、紧张情绪和观众，但翻页笔只解决了翻页。我们的问题是：演讲者的手需要做什么？能不能用一件产品全部满足？" } },
      { h: { en: "Research", zh: "调研" },
        p: { en: "42 survey responses, 6 classroom participants and 8 public talks. 81% of respondents reported nervousness; observations recorded note-holding, finger-rubbing and pointing. Remotes handle the task and fidget tools handle nerves, but nothing does both. These findings became seven design criteria, from finding controls without looking to discreet, natural handling.",
             zh: "共收集 42 份问卷、观察 6 位课堂参与者和 8 场公开演讲。81% 的受访者表示会紧张；观察中记录到握着笔记、搓手指和指点等动作。翻页笔解决任务，解压玩具缓解紧张，但没有产品能同时做到两点。这些发现最终整理成 7 条设计准则，比如不用看就能找到按键、使用时自然不显眼等。" } },
      { h: { en: "Concepts", zh: "概念发展" },
        p: { en: "Each direction supported one hand action and blocked another: a handle was clear but tool-like, a palm form calmed but blocked gestures, a ring kept the hand free. The answer was to combine rather than choose: a ring for control and a squeezable core, leaving the hand free to gesture.",
             zh: "每个方向都只满足一种手部动作，同时妨碍另一种：手柄形态清晰但像工具，掌握形态能安抚情绪却妨碍手势，戒指形态则让手保持自由。最终方案不是三选一，而是组合：戒指负责操控，可挤压的核心用来缓解紧张，手仍然可以自由做手势。" },
        imgs: ["orato-hd-concept-1.jpg", "orato-hd-concept-2.jpg", "orato-hd-concept-3.jpg", "orato-hd-concept-4.jpg"] },
      { h: { en: "Prototypes and grip checks", zh: "原型与握持测试" },
        p: { en: "Each model answered one question and changed the next step. Form comparisons kept the waisted body, cap top and egg grip; a full-scale model checked thumb reach and control placement; a double-scale model helped examine ring joints and contact points.",
             zh: "每个模型回答一个问题，并决定下一步怎么做。形态对比模型确定了收腰的主体、帽形顶部和蛋形握把；等比例模型检查了拇指够不够得到、按键放在哪里；两倍放大模型用来研究戒指连接处和接触点。" },
        imgs: ["orato-hd-proto-1.jpg", "orato-hd-proto-2.jpg", "orato-hd-proto-3.jpg", "orato-hd-proto-4.jpg", "orato-hd-proto-5.jpg", "orato-hd-proto-6.jpg"] },
      { h: { en: "Final concept", zh: "最终方案" },
        p: { en: "One object for slides, nerves and gestures. The top handles slide control, the middle gives contact and feedback, and the lower part is for grip and squeezing. Materials pair a hard outside with a soft inside: ceramic and silicone, with rubber or leather options. It comes in male and female versions with a charging dock.",
             zh: "一件产品同时照顾翻页、紧张和手势。顶部负责翻页控制，中部提供触感和反馈，下部用来握持和挤压。材料采用外硬内软的组合：陶瓷加硅胶，也可选橡胶或皮革。设计有男款和女款，并配有充电底座。" },
        imgs: ["orato-hd-final-1.jpg", "orato-hd-final-2.jpg", "orato-hd-final-3.jpg", "orato-hd-final-4.jpg", "orato-hd-final-5.jpg", "orato-hd-final-6.jpg", "orato-hd-final-7.jpg"] }
    ]
  },
  {
    id: "orbit-facet", cat: "industrial", year: 2026, team: "solo", cover: "orbit-facet-01.jpg",
    title: { en: "Orbit & Facet", zh: "Orbit & Facet" },
    sub: { en: "Compact single-serve coffee maker", zh: "小型单杯咖啡机" },
    context: { en: "SCAD · IDUS 718", zh: "SCAD · IDUS 718" },
    credit: { en: "Individual project. Design by Haoqing (Justin) Pan.", zh: "个人项目。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2026 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Who it's for", zh: "目标用户" },
        p: { en: "The target user is the BOBO (bourgeois bohemian), for whom what they buy is a statement of values. They want natural, handcrafted and flexible; they avoid loud, generic and fake-green. After mapping 20 single-serve machines by price and style, I found a gap: mid-price, design-led and simple to use.",
             zh: "目标用户是 BOBO 族（布尔乔亚波西米亚人），对他们来说，买什么东西就代表自己的价值观。他们喜欢自然、手工感和灵活，不喜欢张扬、千篇一律和假环保。我按价格和风格对比了 20 款单杯咖啡机，发现市场空白：中等价位、注重设计、使用简单。" } },
      { h: { en: "From 40 sketches to 2 directions", zh: "从 40 张草图到 2 个方向" },
        p: { en: "BOBO values became a design language: minimal, function-driven, friendly. I drew 40+ quick sketches, mapped by how the lid, tank and cup are arranged, then scored each option on craftsmanship, simplicity, adaptability, sustainability and artistry. The two strongest became Orbit and Facet.",
             zh: "我把 BOBO 族的价值观转化为设计语言：极简、功能导向、亲切。先画了 40 多张快速草图，按壶盖、水箱和杯子的布局分类，再从工艺感、简洁、适应性、可持续和艺术性五个方面打分，得分最高的两个方案发展成了 Orbit 和 Facet。" },
        imgs: ["orbit-facet-02.jpg", "orbit-facet-hd-sketch-1.jpg", "orbit-facet-hd-sketch-2.jpg", "orbit-facet-hd-sketch-3.jpg"] },
      { h: { en: "Cardboard first, then CAD", zh: "先做纸板模型，再做 CAD" },
        p: { en: "One design language, two expressions: Orbit with connected curves, Facet with organized geometry. Full-size cardboard models came before CAD. The cardboard test showed Orbit's lever hit the round head, so I redesigned the lever before modeling.",
             zh: "同一套设计语言，两种表达：Orbit 用连贯的曲线，Facet 用规整的几何切面。建模之前先做了等大的纸板模型。纸板测试发现 Orbit 的拉杆会撞到圆形的机头，所以我在建模前重新设计了拉杆。" },
        imgs: ["orbit-facet-hd-card-1.jpg", "orbit-facet-hd-card-2.jpg", "orbit-facet-hd-card-3.jpg"] },
      { h: { en: "Final concepts", zh: "最终方案" },
        p: { en: "Calm objects that belong on the counter, not loud appliances. Design intentions: a minimal form, clear interactions, and accessible cleaning and cord storage.",
             zh: "安静地放在台面上的物件，而不是吵闹的家电。设计重点：极简的造型、清晰直观的操作、方便清洁和收纳电线。" },
        imgs: ["orbit-facet-08.jpg", "orbit-facet-09.jpg", "orbit-facet-10.jpg"] },
      { h: { en: "Structure and manufacturing", zh: "结构与制造" },
        p: { en: "From form language to parts, with a material and process for each: ABS housing and spout (injection molding), clear Tritan tank (blow molding), EPDM buttons (compression molding) and a 304 stainless tray (sheet-metal stamping). Both concepts were developed in SolidWorks with dimensioned drawings.",
             zh: "从造型语言落实到每个零件，并确定各自的材料和工艺：ABS 外壳和出水口（注塑）、透明 Tritan 水箱（吹塑）、EPDM 按键（模压）、304 不锈钢接水盘（钣金冲压）。两个方案都在 SolidWorks 中完成建模，并出了带尺寸的工程图。" },
        imgs: ["orbit-facet-11.jpg", "orbit-facet-12.jpg", "orbit-facet-13.jpg", "orbit-facet-hd-drawing-orbit.jpg", "orbit-facet-hd-drawing-facet.jpg"] }
    ]
  },
  {
    id: "twig", cat: "industrial", year: 2026, team: "solo", cover: "twig-hd-05.jpg", cardCover: "twig-hd-01.jpg", fit: "contain",
    title: { en: "Twig", zh: "Twig" },
    sub: { en: "Moldable phone stand", zh: "可塑形手机支架" },
    context: { en: "SCAD · IDUS 718", zh: "SCAD · IDUS 718" },
    credit: { en: "Individual project. Design by Haoqing (Justin) Pan.", zh: "个人项目。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2026 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Problem and goal", zh: "问题与目标" },
        p: { en: "Commuters use their phones the whole ride home and need something that frees their hands so they can rest. Fixed stands are steady but rigid; flexible ones move but look generic. Goals: hold the phone securely with ports clear, bend by hand and stay in place, fold small enough to carry, and survive repeated bending.",
             zh: "通勤族回家路上一直在用手机，需要一个能解放双手、让人休息的支架。固定式支架稳但死板，软管式支架灵活但外观普通。设计目标：牢牢夹住手机且不挡接口，可以用手掰成任意形状并保持住，折叠后小到能随身带，经得起反复弯折。" } },
      { h: { en: "Concepts", zh: "概念" },
        p: { en: "Three ways to say 'bend me', compared on adjusting, folding and look: continuous arms, twists and loops, and spirals and segments. I chose continuous arms, the simplest of the three: easy to read, bend and fold.",
             zh: "用三种方式表达“掰我”，并从调节、折叠和外观三方面对比：连续手臂、扭转与圈环、螺旋与分节。最终选择了最简单的连续手臂方案：一看就懂，容易弯折，也方便收纳。" },
        imgs: ["twig-02.jpg", "twig-hd-sketch-1.jpg", "twig-hd-sketch-2.jpg", "twig-hd-sketch-3.jpg"] },
      { h: { en: "Models and CAD", zh: "模型与 CAD" },
        p: { en: "Models showed how the arms meet the phone and the desk. The first wrap loosened and caused wobble; the revised wrap improved the fit. CAD then solved the clamp and central joint.",
             zh: "模型展示了手臂如何接触手机和桌面。第一版缠绕方式会松动、导致晃动，改进后的缠绕方式贴合度更好。之后在 CAD 中解决了夹子和中心关节的结构。" },
        imgs: ["twig-hd-proto-1.jpg", "twig-hd-proto-2.jpg", "twig-hd-proto-3.jpg", "twig-05.jpg", "twig-hd-exploded.jpg"] },
      { h: { en: "Structure and testing", zh: "结构与测试" },
        p: { en: "An ABS clamp with a spring, a central joint, steel-wire cores and a PVC coating with rounded tips. It holds the phone, bends by hand and folds to carry. Testing showed it stands steady only within a limited angle range, so the next step is stiffer arms or a wider stance, then durability tests.",
             zh: "结构包括带弹簧的 ABS 夹子、中心关节、钢丝芯和带圆头的 PVC 包覆层。它可以夹住手机、用手塑形并折叠携带。测试发现只有在一定角度范围内才能稳定站立，下一步会加硬手臂或加宽支撑，然后做耐久测试。" },
        imgs: ["twig-hd-04.jpg", "twig-hd-01.jpg", "twig-hd-02.jpg", "twig-hd-03.jpg", "twig-09.jpg"] }
    ]
  },
  {
    id: "cross-black-king", cat: "industrial", year: 2024, team: "solo", cover: "cross-black-king-hd-render.jpg", fit: "contain",
    title: { en: "Cross Black King", zh: "Cross Black King" },
    sub: { en: "Collectible kaiju action figure", zh: "可收藏怪兽可动人偶" },
    context: { en: "CCAD · Senior thesis", zh: "CCAD · 本科毕业设计" },
    credit: { en: "Individual project. Design by Haoqing (Justin) Pan.", zh: "个人项目。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2024 Haoqing (Justin) Pan",
    highlights: [
      {
        h: { en: "48 sketches, three directions", zh: "从 48 张草图筛到三个方向" },
        p: { en: "I narrowed 48 mechanical kaiju sketches to three directions, comparing their silhouettes and play features at similar body proportions.", zh: "我从 48 张机械怪兽草图中选出三个方向，在相近的身体比例下比较轮廓和把玩方式。" },
        imgs: ["cbk-thumbnails-48.jpg"]
      },
      {
        h: { en: "An internal frame and consistent connections", zh: "内骨架与连接设计" },
        p: { en: "My goal was to give the figure an articulated frame beneath the armor and use the same way of attaching parts wherever possible. That would simplify assembly and make future part swaps easier.", zh: "我希望在外甲下设计一套可动的内骨架，并尽量让不同部件用同一种方式连接到骨架上，方便拆装，也为今后更换部件留出余地。" }
      },
      {
        h: { en: "From CAD to a physical prototype", zh: "从 CAD 到实物原型" },
        p: { en: "I refined the figure in CAD, 3D-printed a prototype, and presented it at the CCAD thesis exhibition alongside an animation showing the figure in different poses.", zh: "我在 CAD 中推敲人偶的造型，再将方案做成 3D 打印原型。CCAD 毕业设计展上，我展出了实物原型和展示不同姿势的动画。" },
        imgs: ["cross-black-king-hd-exhibition.jpg", "cross-black-king-pose.mp4"]
      }
    ],
    sections: [
      { h: { en: "Idea", zh: "创意" },
        p: { en: "My senior thesis at CCAD: an action figure based on my own monster design. Cross Black King draws on the classic kaiju Black King and mecha-kaiju such as Mechagodzilla, reimagined as a robot kaiju built with human technology. I simplified parts of the body into a classic kaiju silhouette while keeping plastic-model design details.",
             zh: "这是我在 CCAD 的本科毕业设计：根据我自己设计的怪兽制作一款可动人偶。Cross Black King 参考了经典怪兽黑王（Black King）和机械哥斯拉等机械怪兽，重新设计成一只由人类科技打造的机器人怪兽。我把部分身体简化成经典的怪兽轮廓，同时保留了拼装模型式的设计细节。" },
        imgs: ["cross-black-king-hd-silhouette.jpg"] },
      { h: { en: "48 thumbnail ideas", zh: "48 个缩略草图" },
        p: { en: "Market research and user surveys defined the direction. I started with 48 quick thumbnails of mechanical kaiju, exploring weapons, tails and silhouettes, including land, sea, sky and space combat variants.",
             zh: "通过市场调研和用户问卷确定方向后，我先画了 48 个机械怪兽的缩略草图，探索不同的武器、尾巴和轮廓，其中包括陆地、海洋、天空和太空作战等不同版本。" },
        imgs: ["cbk-thumbnails-48.jpg"] },
      { h: { en: "Three directions", zh: "三个方向" },
        p: { en: "The strongest ideas became three directions, explored at similar body proportions. Normal: Godzilla-like, with interactive points and mech shapes. SP Weapon: specialized weapons, creative but risked looking strange. F Type: a different monster base with its own unique features.",
             zh: "我从草图中挑出三个方向，在相近的身体比例下继续推敲。Normal：接近哥斯拉的体型，带有可互动部位和机甲造型。SP Weapon：特化武器，有创意但可能显得奇怪。F Type：换成不同的怪兽原型，加入独特的特征。" },
        imgs: ["cbk-dir-normal.jpg", "cbk-dir-sp-weapon.jpg", "cbk-dir-f-type.jpg"] },
      { h: { en: "Form and proportion references", zh: "形体与比例参考" },
        p: { en: "The block model and the multi-view drawing helped me compare the figure’s overall volumes, proportions, and silhouette before developing the armor details.",
             zh: "我用简化的体块模型和多视图图纸推敲人偶的整体体量、比例与轮廓，再继续细化外甲。" },
        imgs: ["cbk-volume-model.jpg", "cbk-volume-drawing.jpg"] },
      { h: { en: "Developing the details", zh: "细节推敲" },
        p: { en: "Using the form studies as a reference, I refined each direction and explored play features such as missile pods, beam blades, chest lasers, spike missiles, claws and three-toed feet.",
             zh: "我以形体研究为参考继续细化各个方向，探索导弹舱、光束刃、胸部激光、尖刺导弹、爪子和三趾脚等把玩细节。" },
        imgs: ["cbk-iteration-1.jpg", "cbk-iteration-2.jpg", "cbk-iteration-3.jpg", "cbk-iteration-4.jpg", "cbk-iteration-5.jpg"] },
      { h: { en: "Part studies and critique", zh: "部件推敲与评图" },
        p: { en: "I then broke the figure into parts (head, arms, tail, torso and legs) and drew several options for each. The sheets were pinned up for class critique, where classmates marked their favorites, and the most-voted parts were combined into the final design.",
             zh: "接着我把人偶拆成头部、手臂、尾巴、躯干和腿部，每个部位画了多个方案。这些草图贴在墙上进行课堂评图，同学们在喜欢的方案上做标记，得票最多的部件最终组合成了定稿设计。" },
        imgs: ["cbk-parts-1.jpg", "cbk-parts-2.jpg", "cbk-parts-3.jpg", "cbk-critique-board.jpg", "cbk-critique-votes.jpg"] },
      { h: { en: "Design goals for the internal frame", zh: "内骨架的设计目标" },
        p: { en: "I wanted the figure to be customizable, modular, poseable, and enjoyable to handle. My approach was to design an internal frame with movable joints, then make the attachment method for the outer parts as consistent as practical. That would reduce the number of different connections and make it easier to take the figure apart or replace parts later.",
             zh: "我希望人偶兼顾可定制、模块化、可动与把玩体验。我的构想是在外甲下设计一套带可动关节的内骨架，同时尽量统一外部部件接到骨架上的方式，减少不同接口的数量，为拆装和后续换件留出余地。" } },
      { h: { en: "CAD, render and prototype", zh: "建模、渲染与原型" },
        p: { en: "I refined the figure’s armor in CAD over several rounds and 3D-printed a prototype. For production, I proposed gloss hard PVC with a metallic finish for the armor and ABS for the joints. The renders and pose animation show fighting, running, and beam-firing poses explored for the thesis presentation.",
             zh: "我在 CAD 中多轮细化人偶的外甲，并制作了 3D 打印原型。量产方案设想用带金属色涂装的光泽硬质 PVC 制作外甲、用 ABS 制作关节。为毕业答辩制作的渲染和姿态动画展示了战斗、奔跑和发射光束等姿势。" },
        imgs: ["cross-black-king-turntable.mp4", "cbk-cad-process.jpg", "cbk-cad-render.jpg", "cbk-render-1.jpg", "cbk-render-2.jpg", "cbk-render-3.jpg", "cbk-render-4.jpg", "cross-black-king-08.jpg"] },
      { h: { en: "Thesis exhibition", zh: "毕业设计展" },
        p: { en: "Cross Black King was shown at the CCAD senior thesis exhibition with a project poster, the product animation and the 3D-printed prototype.",
             zh: "Cross Black King 在 CCAD 本科毕业设计展上展出，现场展示了项目海报、产品动画和 3D 打印原型。" },
        imgs: ["cross-black-king-hd-exhibition.jpg"] }
    ]
  },
  {
    id: "gun-dryer", cat: "industrial", year: 2022, team: "solo", cover: "gd-cover.jpg",
    title: { en: "Gun Dryer", zh: "Gun Dryer" },
    sub: { en: "Hair dryer with a jet-engine character", zh: "喷气引擎风格吹风机" },
    context: { en: "CCAD · Individual assignment", zh: "CCAD · 个人作业" },
    credit: { en: "Individual project. Design by Haoqing (Justin) Pan.", zh: "个人项目。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2022 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Problem", zh: "问题" },
        p: { en: "Users told me the handle was too long or too small for their hand, the button signs were unhelpful, they wanted to adjust temperature and blow speed, and they wanted to take the dryer somewhere other than the bathroom. My answers: a handle shaped to the hand with clear signs, a small screen showing speed and temperature, a storage box with extra interchangeable parts, and built-in batteries for longer use. The look is inspired by futuristic firearms and dark-toned aesthetics.",
             zh: "用户反馈说握把太长或太小、不贴合手型，按键标识不清楚，希望能调节温度和风速，还希望能在浴室以外的地方使用。我的解决方案：贴合手型、标识清晰的握把；显示风速和温度的小屏幕；带额外可替换配件的收纳箱；内置电池延长使用时间。外观灵感来自未来感枪械和暗色调美学。" },
        imgs: ["gun-dryer-02.jpg", "gun-dryer-03.jpg", "gun-dryer-hd-handle.jpg"] },
      { h: { en: "Form", zh: "造型" },
        p: { en: "The form borrows from engine exhaust structures and jet-turbine profiles. A small display on top shows airflow temperature, giving the product a bold, tech-driven character. Air is drawn in from the back, heated, and released through the nozzle, while an integrated exhaust vents excess heat. The handle is shaped around the hand.",
             zh: "造型借鉴了引擎排气结构和喷气涡轮的轮廓。顶部的小屏幕显示风温，让产品充满科技感和力量感。空气从后方吸入，加热后从风嘴吹出，多余的热量通过一体化的排气结构排出。握把根据手型设计。" },
        imgs: ["gun-dryer-04.jpg", "gun-dryer-05.jpg", "gd-vbl-1.jpg", "gd-vbl-2.jpg", "gd-vbl-3.jpg", "gd-vbl-4.jpg", "gd-airflow.jpg", "gun-dryer-08.jpg"] },
      { h: { en: "Packaging", zh: "包装设计" },
        p: { en: "The case is inspired by wooden storage crates. It holds extra customizable parts and batteries, a front lock secures everything in transport, and dual side handles make it easy to carry.",
             zh: "包装灵感来自木质储物箱，可以放下额外的可替换配件和电池。正面的锁扣在运输时固定所有部件，两侧的提手方便携带。" },
        imgs: ["gd-box-render.jpg", "gun-dryer-hd-case.jpg", "gun-dryer-hd-case-inner.jpg", "gun-dryer-hd-carry.jpg", "gd-latch.jpg"] },
      { h: { en: "Final product", zh: "最终成品" },
        p: { en: "Final renders were made in Unreal Engine 5, and a prototype was cut on a CNC machine.",
             zh: "最终渲染在 Unreal Engine 5 中完成，并用 CNC 机床切削出实物原型。" },
        imgs: ["gd-final-1.jpg", "gd-final-2.jpg", "gd-cap.jpg", "gun-dryer-13.jpg"] }
    ]
  },
  {
    id: "mecha-head-light", cat: "industrial", year: 2023, team: "solo", cover: "mecha-head-light-01.jpg",
    title: { en: "Mechagodzilla Head LED Unit", zh: "机械哥斯拉头部 LED 灯" },
    sub: { en: "Detailed scale model with an LED unit", zh: "高细节比例模型与 LED 灯组" },
    context: { en: "CCAD · Individual assignment", zh: "CCAD · 个人作业" },
    credit: { en: "Individual project, fan-made concept. Design by Haoqing (Justin) Pan.", zh: "个人项目，同人概念设计。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2023 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Project", zh: "项目" },
        p: { en: "A scale model of Mechagodzilla's head built in SolidWorks, with an LED unit inspired by its electronic brain. The final model contains over 300 detailed features. The KeyShot animation shows the LED eyes cycling through colors; the gold unit is the electronic brain, and the head was also 3D-printed as a physical model.",
             zh: "在 SolidWorks 中制作的机械哥斯拉头部比例模型，灵感来自它的电子大脑，并在其中设计了 LED 灯组。最终模型包含 300 多个精细特征。KeyShot 动画展示了 LED 眼睛的变色效果；金色部件是电子大脑，头部也 3D 打印成了实物模型。" },
        imgs: ["mecha-head-light-video.mp4", "mecha-head-light-hd-silver.jpg", "mecha-head-light-hd-01.jpg", "mecha-head-light-hd-brain.jpg", "mecha-head-light-hd-print.jpg", "mecha-head-light-02.jpg"] }
    ]
  },
  {
    id: "ego-flashlight", cat: "industrial", year: 2023, team: "solo", cover: "ego-flashlight-01.jpg",
    title: { en: "EGO Flashlight", zh: "EGO 手电筒" },
    sub: { en: "Flashlight and battery pack concept", zh: "手电筒与电池包概念设计" },
    context: { en: "CCAD · Individual assignment", zh: "CCAD · 个人作业" },
    credit: { en: "Individual student concept, not affiliated with EGO. Design by Haoqing (Justin) Pan.", zh: "个人学生概念设计，与 EGO 品牌无关。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2023 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Project", zh: "项目" },
        p: { en: "A product illustration of a flashlight for the EGO brand, made in Photoshop, built around green and black, together with a matching battery pack.",
             zh: "为 EGO 品牌设计的手电筒产品效果图，在 Photoshop 中完成，以绿色和黑色为主色，并配套设计了电池包。" },
        imgs: ["ego-flashlight-hd-sketch.jpg", "ego-flashlight-01.jpg", "ego-flashlight-02.jpg", "ego-flashlight-hd-battery.jpg"] }
    ]
  },
  {
    id: "razer-backpack", cat: "industrial", year: 2023, team: "solo", cover: "razer-backpack-hd-7.jpg",
    title: { en: "Razer Backpack", zh: "Razer 双肩包" },
    sub: { en: "Backpack concept and tech pack", zh: "双肩包概念与技术包" },
    context: { en: "CCAD · Individual assignment", zh: "CCAD · 个人作业" },
    credit: { en: "Individual student concept, not affiliated with Razer. Design by Haoqing (Justin) Pan.", zh: "个人学生概念设计，与 Razer 品牌无关。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2023 Haoqing (Justin) Pan",
    sections: [
      { h: { en: "Project", zh: "项目" },
        p: { en: "A school backpack designed for Razer in Photoshop and InDesign, using the brand's dark gray and green, developed through sketches into a full 7-sheet tech pack: dimensions, storage configuration for laptop, books, lunch box and cards, front pocket, shoulder straps and materials (leather, canvas, magnet, transparent plastic and mesh padding).",
             zh: "为 Razer 设计的双肩包，在 Photoshop 和 InDesign 中完成，采用品牌标志性的深灰色和绿色，从草图一直做到完整的 7 页技术包（Tech Pack）：尺寸图、笔记本电脑、书本、饭盒和卡片的收纳分区、前袋、肩带，以及材料说明（皮革、帆布、磁扣、透明塑料和网眼衬垫）。" },
        imgs: ["razer-backpack-02.jpg", "razer-backpack-hd-1.jpg", "razer-backpack-hd-2.jpg", "razer-backpack-hd-3.jpg", "razer-backpack-hd-4.jpg", "razer-backpack-hd-5.jpg", "razer-backpack-hd-6.jpg", "razer-backpack-hd-7.jpg"] }
    ]
  },

  /* ---------------- GAME ---------------- */
  {
    "id": "melody-temple",
    "cat": "game",
    "year": 2026,
    "team": "team",
    "cover": "melody-menu.webp",
    "coverNote": {
      "en": "In-game main menu",
      "zh": "游戏主菜单"
    },
    "video": "melody-showcase.mp4",
    "videoPoster": "melody-menu.webp",
    "title": {
      "en": "Melody Temple",
      "zh": "键外之音 · Melody Temple"
    },
    "sub": {
      "en": "Stylized action game · Environment & enemy art",
      "zh": "风格化动作演奏游戏 · 场景与敌人美术"
    },
    "context": {
      "en": "Golden Dolphin Competition",
      "zh": "金海豚比赛"
    },
    "game": {
      "completion": {"en":"July 2026","zh":"2026 年 7 月"},
      "type": {
        "en": "3D action / Musical performance",
        "zh": "3D 动作演奏游戏"
      },
      "tool": "Unreal Engine 5",
      "role": {
        "en": "3D Environment & Enemy Artist",
        "zh": "3D 场景与敌人美术"
      },
      "teamSize": {
        "en": "5 members",
        "zh": "5 人团队"
      },
      "contextLabel": {
        "en": "Competition",
        "zh": "比赛"
      }
    },
    "members": [
      { "name": {"en":"Haoqing (Justin) Pan","zh":"潘昊卿（Haoqing Pan）"}, "role": {"en":"Environment and enemy modeling and materials, including environment materials in UE5","zh":"场景与敌人建模及材质制作，在 UE5 中实现场景材质"} },
      { "name": {"en":"Li Yijun","zh":"李亦君"}, "role": {"en":"Game design, project management and programming","zh":"项目策划、项目管理与程序开发"} },
      { "name": {"en":"Yu Quanlin (Charlie)","zh":"余泉霖（Charlie）"}, "role": {"en":"Level design and programming","zh":"关卡策划与程序开发"} },
      { "name": {"en":"Cai Longen","zh":"蔡龙恩"}, "role": {"en":"2D art and UI design","zh":"2D 美术与 UI 设计"} },
      { "name": {"en":"Qirui","zh":"祺锐"}, "role": {"en":"Player character modeling, texturing and programming","zh":"主角建模、贴图与程序开发"} }
    ],
    "credit": {
      "en": "Audio was a team contribution. The team set the visual direction for the environments, with ChatGPT assisting in concept visualization.",
      "zh": "音频由团队共同完成。场景概念由团队确定方向，ChatGPT 辅助可视化。"
    },
    "copyright": "Melody Temple · Team Project",
    "sections": [
      {
        "h": {
          "en": "01 / Project Overview",
          "zh": "01 / 项目概览"
        },
        "p": {
          "en": "Melody Temple is a stylized 3D action game created by a five-member team for the Golden Dolphin competition. Inspired by the theme “Don't Press That Key,” the game combines combat, movement and musical performance inside a mechanical pipe organ hall. Players activate the correct notes while managing noise and enemy interference.",
          "zh": "《键外之音》是五人团队为金海豚比赛制作的风格化 3D 动作演奏游戏。围绕比赛主题“别按那个键”，玩家在机关管风琴大厅中结合战斗、走位与演奏，完成正确的乐谱并应对敌人干扰与噪音压力。"
        }
      },
      {
        "h": {
          "en": "02 / My Role",
          "zh": "02 / 我的职责"
        },
        "p": {
          "en": "I was responsible for 3D environment modeling and materials, as well as enemy character modeling and materials. After the team established the environment direction, I translated the concept into 3D geometry and applied the environment materials directly in Unreal Engine 5. My individual contribution is the 3D art production rather than the team's entire game design or programming.",
          "zh": "我主要负责场景的三维建模及材质制作，以及敌方角色的建模和材质制作。团队确定场景方向后，我根据概念图进行三维建模，并直接在 Unreal Engine 5 中实现场景材质。个人贡献重点为 3D 美术资产，而非整个团队的游戏设计或程序开发。"
        },
        "imgs": [
          "melody-menu.webp",
          "melody-gameplay.webp"
        ]
      },
      {
        "h": {
          "en": "03 / Art Direction & Concept Development",
          "zh": "03 / 美术方向与概念探索"
        },
        "p": {
          "en": "The team established a stylized visual direction combining classical musical architecture, fantasy and geometric forms. GPT-assisted environment concepts and art-bible references explored an ivory, beige, gold and dark palette. The images below are concept references, not renders of the completed 3D assets.",
          "zh": "团队确定古典音乐建筑、幻想元素与几何造型相结合的风格化美术方向。通过 GPT 辅助的场景概念图及美术设定参考探索象牙白、暖米色、金色与深色配色。以下均为前期概念参考，不是最终三维模型的渲染图。"
        },
        "imgs": [
          "melody-hall-concept.webp",
          "melody-cover-concept.webp",
          "melody-palette-concept.webp",
          "melody-asset-concept.webp"
        ]
      },
      {
        "h": {
          "en": "04 / Environment Art — From Concept to Game",
          "zh": "04 / 场景美术——从概念到实机"
        },
        "p": {
          "en": "I translated the team's approved concept into a modeled game environment, applying materials in UE5. Oversized piano keys, organ-themed architecture, decorative towers and geometric forms establish a consistent visual identity. The keyboard elements also serve the team's gameplay system. The following images show the actual game environment.",
          "zh": "我将团队确认的概念转化为三维游戏场景，并在 UE5 中完成材质应用。大型琴键、管风琴主题建筑、装饰塔楼与几何造型形成统一的视觉语言。琴键同时服务于团队的玩法系统。以下为实际游戏场景截图。"
        },
        "imgs": [
          "melody-menu.webp",
          "melody-key-layout.webp",
          "melody-combat.webp"
        ]
      },
      {
        "h": {
          "en": "05 / Enemy Assets",
          "zh": "05 / 敌方角色资产"
        },
        "p": {
          "en": "I produced the 3D models and materials for three enemies: the Chaser, Drum Hammer and Tuning Fork. Their pointed, hammer-shaped and fork-shaped silhouettes distinguish the three types while sharing a consistent geometric style and material palette. The team's level design associates them with pursuit, charged attacks and resonance respectively.",
          "zh": "我负责追击怪、鼓槌怪和音叉怪三种敌人的三维建模与材质。尖锥、鼓槌及音叉轮廓使它们容易区分，同时保持统一的几何造型及材质风格。团队关卡设计中，三种敌人分别对应追击、蓄力攻击及共振机制。"
        },
        "layout": "three",
        "imgs": [
          "melody-chaser.webp",
          "melody-drum-hammer.webp",
          "melody-tuning-fork.webp"
        ]
      },
      {
        "h": {
          "en": "06 / Gameplay & Level Structure",
          "zh": "06 / 玩法与关卡结构"
        },
        "p": {
          "en": "The team's gameplay concept combines movement and combat with musical performance. Players follow the score, activate piano keys and manage noise while dealing with enemies. Different keyboard layouts and interactive elements support the challenge progression.",
          "zh": "团队将移动、战斗与音乐演奏结合。玩家按照乐谱触发琴键，在敌人干扰下控制噪音；不同琴键布局和交互道具支持关卡挑战的逐步推进。"
        },
        "imgs": [
          "melody-gameplay.webp",
          "melody-combat.webp"
        ]
      },
      {
        "h": {
          "en": "07 / Final Game Showcase",
          "zh": "07 / 最终游戏展示"
        },
        "p": {
          "en": "The following screenshots show the team's game interfaces, including level selection, tutorial dialogue and retry screens. These are presented as collaborative game results, not as individual UI artwork. The full gameplay video is available above.",
          "zh": "以下展示团队游戏界面，包括关卡选择、教学对话与失败重试。这些属于团队游戏成果，并非本人独立制作的 UI 美术。完整演示视频可在页面上方播放。"
        },
        "imgs": [
          "melody-level-select.webp",
          "melody-tutorial.webp",
          "melody-retry.webp"
        ]
      },
      {
        "h": {
          "en": "08 / Credits",
          "zh": "08 / 项目署名"
        },
        "p": {
          "en": "Golden Dolphin competition · Five-member team. Haoqing (Justin) Pan: environment modeling and materials, enemy modeling and materials. Environment visual direction: team; concept visualization: GPT-assisted. Other game production and final game presentation: collaborative team work.",
          "zh": "金海豚比赛 · 五人团队。潘昊卿（Haoqing / Justin Pan）：场景建模与材质、敌人建模与材质。场景视觉方向由团队确定，GPT 辅助概念可视化。其他游戏制作与最终展示均为团队协作成果。"
        }
      }
    ]
  },
  {
    "id": "toy-riot",
    "cat": "game",
    "year": 2026,
    "team": "team",
    "cover": "assets/img/toy-riot-cover.webp",
    "video": "assets/img/toy-riot-gameplay.mp4",
    "videoPoster": "assets/img/toy-riot-cover.webp",
    "title": {
      "en": "Toy Riot",
      "zh": "Toy Riot"
    },
    "sub": {
      "en": "Endless twin-stick shooter · Character, environment and UI art",
      "zh": "无限波次双摇杆射击 · 角色、场景与界面美术"
    },
    "context": {
      "en": "SCAD · GAME 712",
      "zh": "SCAD · GAME 712"
    },
    "game": {
      "completion": {"en":"May 2026","zh":"2026 年 5 月"},
      "type": {
        "en": "Endless wave survival / Twin-stick shooter",
        "zh": "无限波次生存 / 双摇杆射击"
      },
      "tool": "Unreal Engine 5 · Maya · Substance 3D Painter · Photoshop",
      "role": {
        "en": "Character modeling, environment art and UI",
        "zh": "角色建模、场景制作与游戏 UI"
      },
      "teamSize": {
        "en": "2 members",
        "zh": "2 人团队"
      }
    },
    "members": [
      { "name": {"en":"Haoqing (Justin) Pan","zh":"潘昊卿（Haoqing Pan）"}, "role": {"en":"Character modeling, environment art and game UI","zh":"角色建模、场景美术与游戏 UI"} },
      { "name": "Chaohong Hu", "role": {"en":"Programming","zh":"程序开发"} }
    ],
    "credit": {
      "en": "Game credits include Mesh AI and ChatGPT for art assistance, Map TrackMarkers and Weapon Bullet VFX for effects, and Freesound for audio.",
      "zh": "游戏内署名还列出美术辅助工具 Mesh AI 与 ChatGPT、特效 Map TrackMarkers 与 Weapon Bullet VFX，以及音效来源 Freesound。"
    },
    "copyright": "Toy Riot · SCAD GAME 712 team project",
    "sections": [
      {
        "h": {
          "en": "The arcade assignment",
          "zh": "课程题目与街机原型"
        },
        "p": {
          "en": "For SCAD GAME 712, we were asked to recreate the core play of a 1980s arcade game and add one rule. We chose Williams' Robotron: 2084 (1982). Toy Riot builds on its top-down twin-stick combat, where players move and aim independently while fighting waves of enemies.",
          "zh": "SCAD GAME 712 的作业要求选一款 1980 年代的街机游戏，复现核心玩法并加入一条新规则。我们选了 Williams 于 1982 年推出的《Robotron: 2084》。Toy Riot 延续了俯视角双摇杆战斗，玩家可以独立控制移动与瞄准，迎战一波波敌人。"
        },
        "imgs": [
          "assets/img/toy-riot-gameplay.webp",
          "assets/img/toy-riot-controller.webp"
        ]
      },
      {
        "h": {
          "en": "An upgrade shop between waves",
          "zh": "新增规则 · 波次间商店强化"
        },
        "p": {
          "en": "Our addition was a roguelite-inspired upgrade shop. After each cleared wave, players can spend earned currency on weapons or upgrades such as increased movement speed. Later waves bring more enemies and new enemy types. Each run continues through increasingly difficult waves until the player runs out of lives. The screenshots pair the shop entry for the sniper with a close-up of the same game prop in Unreal Engine.",
          "zh": "我们加入了受 Roguelite 启发的商店强化规则。每清完一波，玩家可以用获得的货币购买武器，或选择移动速度等能力强化。后续波次会增加敌人数量，并逐步引入更多敌人种类。玩家可以持续挑战难度递增的波次，直至生命耗尽。 下图把商店里的狙击道具条目和同一件道具在 Unreal Engine 中的近景并排展示。"
        },
        "imgs": [
          "assets/img/toy-riot-shop.webp",
          "assets/img/toy-riot-sniper-prop.webp"
        ]
      },
      {
        "h": {
          "en": "Titan and Tank concept sketches",
          "zh": "Titan 与坦克机器人手绘设定"
        },
        "p": {
          "en": "The early drawings establish the two robots’ silhouettes. Titan has broad shoulders and spiked hands, while the Tank Robot has a screen face and a tracked base. Both designs can be compared with the 3D models below.",
          "zh": "早期手绘确定了两种机器人的轮廓。Titan 有宽厚的肩部和带刺的双手，坦克机器人则用屏幕脸和履带底盘区分。下方的三维模型保留了这些特征。"
        },
        "imgs": [
          "assets/img/toy-riot-titan-sketch.webp",
          "assets/img/toy-riot-tank-sketch.webp"
        ]
      },
      {
        "h": {
          "en": "Character and environment art",
          "zh": "角色建模与场景制作"
        },
        "p": {
          "en": "I produced most of the game's art, including character models, the playable environment and UI. These untextured front three-quarter views were rendered from the original FBX files and show the shapes of the player robot, NPC, tank robot, Titan, drone and Cactus Ship.",
          "zh": "我承担了项目的大部分美术制作，包括角色建模、实机场景与游戏 UI。下图是从原始 FBX 渲染的无贴图正面 3/4 视图，展示了玩家机器人、NPC、坦克机器人、Titan、无人机和仙人掌飞船的造型。"
        },
        "imgs": [
          "assets/img/toy-riot-character-three-quarter.webp"
        ]
      },
      {
        "h": {
          "en": "Wireframe and Unreal Engine preview",
          "zh": "线框与引擎材质预览"
        },
        "p": {
          "en": "The modeling viewport shows the mesh structure and proportions of the character and vehicle lineup. The Unreal Engine test scene shows a selection of those assets with materials and lighting.",
          "zh": "建模视窗展示了角色与车辆阵列的网格结构和比例。Unreal Engine 测试场景展示了部分资产加上材质和灯光后的效果。"
        },
        "imgs": [
          "assets/img/toy-riot-character-wireframe.webp",
          "assets/img/toy-riot-character-engine.webp"
        ]
      },
      {
        "h": {
          "en": "Enemy concept studies",
          "zh": "敌人概念草图"
        },
        "p": {
          "en": "The original sketch sheets include Shooter and Mother of Shooter together, plus a separate Mother of Tank study.",
          "zh": "原始设定稿包括 Shooter 与 Mother of Shooter 的同页草图，以及一张单独的 Mother of Tank 草图。"
        },
        "imgs": [
          "assets/img/toy-riot-shooter-concepts.webp",
          "assets/img/toy-riot-tank-mother-concept.webp"
        ]
      },
      {
        "h": {
          "en": "Game weapon prop variants",
          "zh": "游戏武器道具变体"
        },
        "p": {
          "en": "Three Unreal Engine previews show how the toy-weapon assets vary in silhouette while keeping a consistent visual style.",
          "zh": "三张 Unreal Engine 预览并排展示玩具武器道具的不同轮廓，以及它们统一的视觉风格。"
        },
        "imgs": [
          "assets/img/toy-riot-weapon-prop-01.webp",
          "assets/img/toy-riot-weapon-prop-02.webp",
          "assets/img/toy-riot-weapon-prop-03.webp"
        ],
        "layout": "three"
      },
      {
        "h": {
          "en": "UI and visual development",
          "zh": "界面与视觉制作"
        },
        "p": {
          "en": "The UI work included prototype sketches for upgrade and HUD icons, menu buttons with normal, hover and pressed states, and studies for the shop panel. For selected UI graphics and the main-menu background, I supplied prototype photos as references and used ChatGPT to help generate art that fit the game's visual concept.",
          "zh": "界面工作包括升级与 HUD 图标草图、普通／悬停／按下三态按钮，以及商店面板方案。制作部分 UI 图像和主菜单背景时，我先提供原型照片作为参考，再用 ChatGPT 根据游戏的视觉概念辅助生成素材。"
        },
        "imgs": [
          "assets/img/toy-riot-ui-breakdown.webp"
        ]
      }
    ]
  },
  {
    "id": "cave-adventure",
    "cat": "game",
    "year": 2026,
    "team": "solo",
    "cover": "cave-adventure-cover.jpg",
    "video": "cave-adventure.mp4",
    "title": {
      "en": "Cave Adventure",
      "zh": "Cave Adventure 洞穴冒险"
    },
    "sub": {
      "en": "Solo-developed platforming game in Unreal Engine 5",
      "zh": "Unreal Engine 5 独立制作闯关游戏"
    },
    "context": {
      "en": "SCAD · GAME 712",
      "zh": "SCAD · GAME 712"
    },
    "game": {
      "completion": {"en":"April 2026","zh":"2026 年 4 月"},
      "type": {
        "en": "Platformer / Level design",
        "zh": "平台闯关 / 关卡设计"
      },
      "tool": "Unreal Engine 5 · Blueprint · Maya",
      "role": {
        "en": "Game design, programming, assets & UI",
        "zh": "游戏设计、编程、资产与界面"
      }
    },
    "credit": {
      "en": "Solo project by Haoqing (Justin) Pan. Blueprint assistance: FISH and Professor Cookson. AI-assisted assets and UI; third-party audio and VFX credited below and in the video.",
      "zh": "潘昊卿个人项目。蓝图制作获得 FISH 与 Cookson 教授帮助。AI 辅助资产与界面，第三方音效与特效来源见下文及视频。"
    },
    "copyright": "© 2026 Haoqing (Justin) Pan · credited assets retained by their owners",
    "sections": [
      {
        "h": {
          "en": "Game overview",
          "zh": "游戏概览"
        },
        "p": {
          "en": "Navigate a cave of platforms and mechanical hazards, collect coins, manage health, and reach the exit. The showcase demonstrates a failed attempt, a restart, and a successful clear.",
          "zh": "玩家在洞穴平台与机械陷阱之间闯关，收集金币、管理生命值并抵达出口。演示视频包含失败、重新挑战与最终通关。"
        }
      },
      {
        "h": {
          "en": "Gameplay & interface",
          "zh": "玩法与界面"
        },
        "p": {
          "en": "The level combines moving hazards, spikes, cannons and pendulums with health pickups, coins and a timer. The interface includes a main menu, pause menu, game-over and game-clear states.",
          "zh": "关卡包含移动障碍、地刺、炮台、摆钟、生命恢复道具、金币和计时系统，并设计了主菜单、暂停、失败与通关界面。"
        }
      },
      {
        "h": {
          "en": "Development & credits",
          "zh": "制作与署名"
        },
        "p": {
          "en": "Floor tiles and final door: Maya and Adobe PT. Traps, cannons, pendulums, coins and health pickups: designed by me with Meshy AI assistance. UI: created with ChatGPT assistance. Blueprint code by me, with help from FISH and Professor Cookson. Sounds: Freesound. Fab VFX: Stylish Fire VFX, Realistic Blood VFX, KCISA - Korean Traditional Pattern Effect, RadialBurst, Imortal_Loot_drop_VFX. See the original video credits for details.",
          "zh": "地板与最终出口门：Maya 建模、Adobe PT 材质制作。陷阱、炮台、摆钟、金币与生命道具：个人设计并使用 Meshy AI 辅助制作。游戏界面：ChatGPT 辅助制作。蓝图代码由本人完成，获得 FISH 与 Cookson 教授帮助。音效来源：Freesound。Fab 特效：Stylish Fire VFX、Realistic Blood VFX、KCISA - Korean Traditional Pattern Effect、RadialBurst、Imortal_Loot_drop_VFX。详情见原视频署名。"
        }
      }
    ]
  },
  {
    "id": "epic-door",
    "cat": "game",
    "year": 2026,
    "team": "solo",
    "cover": "epic-door-cover.jpg",
    "video": "epic-door.mp4",
    "title": {
      "en": "Epic Door",
      "zh": "Epic Door 史诗之门"
    },
    "sub": {
      "en": "Mechanical castle entrance & animated drawbridge",
      "zh": "机械城堡入口与吊桥动画"
    },
    "context": {
      "en": "SCAD · GAME 710",
      "zh": "SCAD · GAME 710"
    },
    "game": {
      "completion": {"en":"March 2026","zh":"2026 年 3 月"},
      "type": {
        "en": "Environment / Mechanical animation",
        "zh": "场景 / 机械动画"
      },
      "role": {
        "en": "Entrance design & cinematic showcase",
        "zh": "入口设计与动画展示"
      }
    },
    "credit": {
      "en": "Justin Pan · Assignment 6: Set Dressing. Third-party music, environment and VFX credits below and in the video.",
      "zh": "Justin Pan · Assignment 6: Set Dressing。第三方音乐、场景与特效来源见下文及视频。"
    },
    "copyright": "© 2026 Haoqing (Justin) Pan · credited assets retained by their owners",
    "sections": [
      {
        "h": {
          "en": "Overview",
          "zh": "项目概览"
        },
        "p": {
          "en": "A medieval castle entrance featuring large gears, chains, a wooden drawbridge and a gate. The sequence presents the entrance in its environment and demonstrates a character passing through it.",
          "zh": "中世纪城堡入口结合大型齿轮、链条、木质吊桥和城门。动画展示入口与周围场景，并演示角色通过入口的过程。"
        }
      },
      {
        "h": {
          "en": "Animation & presentation",
          "zh": "动画与展示"
        },
        "p": {
          "en": "Close-ups highlight the mechanical components and the opening sequence, followed by a third-person walkthrough across the bridge and into the castle.",
          "zh": "通过特写展示机械部件与开启过程，随后使用第三人称角色演示通过吊桥进入城堡。"
        }
      },
      {
        "h": {
          "en": "Asset credits",
          "zh": "素材署名"
        },
        "p": {
          "en": "Music: AIGEI (medieval music). Fab assets: Medieval Castle City, HighPoly_Tree_Model, AUTO Landscape, RotorDownwashFX. Original credits appear at the end of the video.",
          "zh": "音乐：爱给网 AIGEI（中世纪音乐）。Fab 素材：Medieval Castle City、HighPoly_Tree_Model、AUTO Landscape、RotorDownwashFX。完整原始署名见视频结尾。"
        }
      }
    ]
  },

  {
    id: "coffee-shop", cat: "game", year: 2025, team: "solo", cover: "coffee-shop-01.jpg",
    game: { completion: {"en":"November 2025","zh":"2025 年 11 月"}, type: { en: "Environment design", zh: "场景设计" }, tool: "Unreal Engine 5 · Maya · Substance Painter · Photoshop", role: { en: "Environment, assets & materials", zh: "场景、资产与材质" } },
    title: { en: "The Coffee Shop", zh: "The Coffee Shop 咖啡店" },
    sub: { en: "Desert diorama in Unreal Engine 5", zh: "Unreal Engine 5 沙漠场景" },
    context: { en: "SCAD · GAME 505", zh: "SCAD · GAME 505" },
    credit: { en: "Individual project. Design by Haoqing (Justin) Pan.", zh: "个人项目。设计：Haoqing (Justin) Pan。" },
    copyright: "© 2025 Haoqing (Justin) Pan",
    sections: [
      {
        "h": {
          "en": "01 / Project Overview",
          "zh": "01 / 项目概览"
        },
        "p": {
          "en": "The Coffee Shop is a 3D environment design project developed in Unreal Engine 5. The goal was to create a diorama of a classic coffee shop in a desert setting. My work covers asset modeling, material development, scene assembly and lighting.",
          "zh": "The Coffee Shop 是一个使用 Unreal Engine 5 制作的三维场景设计项目，目标是在沙漠环境中搭建一座经典咖啡店的微缩场景。我的工作包括资产建模、材质制作、场景整合与灯光设置。"
        }
      },
      {
        "h": {
          "en": "02 / Building Design",
          "zh": "02 / 建筑设计"
        },
        "p": {
          "en": "Assignment 2 focused on the coffee shop building. I modeled the architecture in Maya, including the roof, balcony, windows and signage. Weathered materials were developed in Substance Painter, with Photoshop used for selected materials such as the windows and door. The separate sign study shows multiple views, texture maps and wireframe details.",
          "zh": "第二次作业主要聚焦咖啡店建筑。我在 Maya 中制作屋顶、阳台、窗户和招牌等资产，在 Substance Painter 中制作具有风化质感的材质，并使用 Photoshop 绘制窗户和门等部分材质。独立招牌展示图包含多角度视图、贴图和线框细节。"
        },
        "imgs": [
          "coffee-shop-03.jpg",
          "coffee-shop-02.jpg"
        ]
      },
      {
        "h": {
          "en": "03 / Vegetation Assets",
          "zh": "03 / 植被资产"
        },
        "p": {
          "en": "Assignment 3 presents the tree asset from two views, showing the textured trunk, branching structure and foliage. This asset supports the natural setting of the final scene.",
          "zh": "第三次作业通过两个角度展示树木资产，包括树干材质、树枝结构和树叶细节，为最终场景提供自然环境素材。"
        },
        "imgs": [
          "coffee-shop-04.jpg"
        ]
      },
      {
        "h": {
          "en": "04 / Environment Assembly",
          "zh": "04 / 场景整合"
        },
        "p": {
          "en": "I assembled the building, sign and vegetation in Unreal Engine 5, using a Texas height map for the surrounding terrain and adding cactus assets to establish the desert setting.",
          "zh": "我在 Unreal Engine 5 中整合建筑、招牌与植被，使用德州地形高度图构建周围环境，并添加仙人掌资产，形成沙漠场景。"
        }
      },
      {
        "h": {
          "en": "05 / Final Environment",
          "zh": "05 / 最终场景"
        },
        "p": {
          "en": "The final assignment combines the textured building, vegetation, terrain and sunset lighting into a complete environment. Illuminated signage and windows contrast with the surrounding desert landscape.",
          "zh": "最终作业将建筑材质、植被、地形和日落灯光整合为完整场景。亮起的招牌和窗户与周围沙漠环境形成对比。"
        },
        "imgs": [
          "coffee-shop-01.jpg"
        ]
      }
    ]
  },
  {
    "id": "mechacheirus",
    "cat": "game",
    "year": 2026,
    "team": "solo",
    "cover": "assets/img/mechacheirus-cover.webp",
    "title": {
      "en": "Mechacheirus — Project G: KiKaiJu",
      "zh": "Mechacheirus — Project G: KiKaiJu"
    },
    "sub": {
      "en": "Biomechanical creature design · Hard-surface 3D modeling",
      "zh": "生物机械怪兽设计 · 硬表面三维建模"
    },
    "context": {
      "en": "SCAD · GAME730",
      "zh": "SCAD · GAME730"
    },
    "game": {
      "completion": {"en":"November 2026","zh":"2026 年 11 月"},
      "type": {
        "en": "Creature design / 3D character asset",
        "zh": "怪兽角色设计 / 三维角色资产"
      },
      "tool": "Maya · Unreal Engine 5.8",
      "role": {
        "en": "Original concept, character design & final 3D modeling",
        "zh": "原创概念、角色设计与最终三维建模"
      }
    },
    "video": "assets/img/mechacheirus-turntable.mp4",
    "videoPoster": "assets/img/mechacheirus-cover.webp",
    "credit": {
      "en": "Original drawing and all final 3D modeling: Haoqing (Justin) Pan. ChatGPT assisted with the 2D layout and presentation; Tripo AI supplied a visual reference only. Li Yijun assisted with materials, Sequencer setup and lighting in Unreal Engine 5.8.",
      "zh": "原创绘画与全部最终三维建模：潘昊卿。ChatGPT 协助二维设定与展示排版；Tripo AI 生成的模型仅作为视觉参考。Li Yijun 协助 Unreal Engine 5.8 中的材质调整、Sequencer 设置及灯光。"
    },
    "copyright": "Haoqing (Justin) Pan · Mechacheirus",
    "sections": [
      {
        "h": {
          "en": "01 / Final Character Showcase",
          "zh": "01 / 最终角色展示"
        },
        "p": {
          "en": "Mechacheirus is a biomechanical dinosaur-inspired creature created for my original game concept, Project G: KiKaiJu. The final GAME730 character asset combines a long segmented neck and tail, angular metal armor, large three-clawed forelimbs, broad mechanical feet and illuminated red and cyan accents. The project develops a character from its narrative purpose through 2D design, independent 3D modeling and final real-time rendering. The turntable above showcases the finished asset; this is a character modeling project, not a completed playable game.",
          "zh": "Mechacheirus 是我为原创游戏概念《Project G: KiKaiJu》设计的恐龙型生物机械怪兽。GAME730 最终角色资产结合分节长颈与尾部、几何金属装甲、巨型三爪前肢、宽大机械足以及红色与青色发光细节。从叙事定位到二维设定、独立三维建模和实时渲染，本项目展示了完整的角色资产制作过程。上方旋转视频呈现最终模型；本项目为角色建模作品，并非已开发完成的可玩游戏。"
        },
        "imgs": [
          "assets/img/mechacheirus-perspective.webp",
          "assets/img/mechacheirus-cover.webp"
        ]
      },
      {
        "h": {
          "en": "02 / Original Game Concept — Project G: KiKaiJu",
          "zh": "02 / 原创游戏概念 — Project G: KiKaiJu"
        },
        "p": {
          "en": "Project G: KiKaiJu is a proposed third-person action game centered on creating, customizing and battling giant biomechanical monsters. Each KiKaiJu begins with a biological animal core; players combine armor, mechanical components, weapons and abilities in a hangar before entering tournament battles. The concept connects monster customization with combat configurations and story progression. The character asset is an exploration of what an individual creature within that proposed system might look like.",
          "zh": "《Project G: KiKaiJu》是一款拟议中的第三人称动作游戏，围绕巨型生物机械怪兽的创造、改装和战斗展开。每只 KiKaiJu 以动物为生物核心，玩家在机库中组合装甲、机械部件、武器和技能，再进入竞技场。游戏概念将怪兽改装、战斗配置和故事推进结合起来。本角色资产探索该系统中一只具体怪兽的视觉表现。"
        }
      },
      {
        "h": {
          "en": "03 / Worldbuilding",
          "zh": "03 / 世界观设定"
        },
        "p": {
          "en": "In the proposed story, humanity develops G-Particles to address a resource crisis, but an accident enlarges animals and destabilizes civilization. The Planetary Observers intervene and combine enlarged organisms with advanced mechanical technologies, turning Earth into a testing ground for biomechanical weapons. The KiKaiJu Tournament publicly functions as entertainment while secretly evaluating military designs. The protagonist works undercover as an engineer for a KiKaiJu corporation and supports a human resistance and the Planetary Alliance.",
          "zh": "在拟议的故事中，人类为解决资源危机而研发 G 粒子，事故却使动物巨大化并造成文明危机。外星文明 Planetary Observers 介入，将巨大化生物与先进机械技术结合，使地球成为生物机械武器的试验场。KiKaiJu Tournament 表面上是娱乐赛事，实际上用于评估军事设计。主角以工程师身份潜入怪兽制造企业，同时协助人类抵抗组织与 Planetary Alliance。"
        }
      },
      {
        "h": {
          "en": "04 / Character Background — D-Type Research",
          "zh": "04 / 角色背景 — D-Type 研究计划"
        },
        "p": {
          "en": "The early character profile establishes Titan Genesis Corporation and its D-Type research program: as living animal resources decline, the company reconstructs extinct dinosaurs as alternative biological cores. The early fictional development plan moves from a technology test unit to an experimental tournament prototype and eventually a standardized production model. This background informs the redesigned creature's mechanical design. The early profile also explores trust between a handler and a creature, memory loss and reunion; these remain narrative development ideas rather than finalized Mechacheirus specifications.",
          "zh": "早期角色档案建立了 Titan Genesis Corporation 及其 D-Type 研究计划：随着现存动物资源减少，企业尝试复原灭绝恐龙作为新的生物核心。早期虚构研发路线从技术测试机发展至竞技实验原型，再设想标准化量产机。该背景为重新设计后的怪兽提供机械造型依据。早期设定还探索操控者与怪兽的信任、记忆丧失及重逢；这些属于叙事开发思路，而非最终 Mechacheirus 的确定参数。"
        }
      },
      {
        "h": {
          "en": "05 / Concept Evolution — Mecha Tyranex to Mechacheirus",
          "zh": "05 / 概念演变 — 从 Mecha Tyranex 到 Mechacheirus"
        },
        "p": {
          "en": "The October 6 profile originally described Mecha Tyranex, a reconstructed Tyrannosaurus rex-based prototype. I subsequently changed the biological inspiration and developed the final design under the name Mechacheirus. The revised silhouette shifts emphasis from a heavy tyrannosaur head toward a beak-like head, long segmented neck, enlarged three-clawed forelimbs and a tapering mechanical tail. I retained the D-Type research premise and biomechanical design language, but the old species, measurements and model identifiers are not presented as final Mechacheirus specifications.",
          "zh": "10月6日的早期角色档案原本描述基于复原霸王龙的实验原型 Mecha Tyranex。随后我更换了生物原型，并以 Mechacheirus 为名完成最终设计。新造型由厚重霸王龙头部转向喙状头部、分节长颈、巨大的三爪前肢及逐渐收细的机械尾巴。我保留 D-Type 研究背景和生物机械设计语言，但不将原版物种、尺寸和型号编号直接套用到最终 Mechacheirus 上。"
        },
        "imgs": [
          "assets/img/mechacheirus-line-sheet.webp",
          "assets/img/mechacheirus-color-turnaround.webp"
        ]
      },
      {
        "h": {
          "en": "06 / 2D Character Development",
          "zh": "06 / 二维角色开发"
        },
        "p": {
          "en": "I began with an original drawing and developed a model sheet that communicates the creature from side, front, rear and three-quarter views. ChatGPT assisted in refining my drawing and developing the 2D character layout. These views establish the overall silhouette, proportions, joint locations, armor layering and visual rhythm before modeling.",
          "zh": "我从原创绘画出发，发展出包含侧视、正视、背视和四分之三视角的角色设定图。ChatGPT 协助完善我的原始绘画并发展二维角色布局。这些视图在建模之前确定整体轮廓、比例、关节位置、装甲层次和视觉节奏。"
        },
        "imgs": [
          "assets/img/mechacheirus-line-sheet.webp",
          "assets/img/mechacheirus-color-turnaround.webp"
        ]
      },
      {
        "h": {
          "en": "07 / Mechanical Details",
          "zh": "07 / 机械结构细节"
        },
        "p": {
          "en": "The detail sheets break down the head, segmented neck, triangular dorsal spikes, mechanical tail and its claw-like tip. Separate studies show the layered forearm armor, three-clawed hand and the leg armor in side and front views. Repeated segments give the creature a consistent visual structure while the large back spikes and forelimbs distinguish its silhouette. These are visual design studies rather than claims that the model already has functional weapon systems or a complete animation rig.",
          "zh": "细节设定图拆解了头部、分节颈部、三角形背刺、机械尾巴及其钳状末端；其他图则展示层叠前臂装甲、三爪手部以及腿部装甲的正侧视图。重复的机械分节建立统一的视觉结构，大型背刺及前肢强化角色识别度。以上属于视觉设计研究，不代表模型已经实现可用武器系统或完整动画骨骼。"
        },
        "imgs": [
          "assets/img/mechacheirus-head-tail.webp",
          "assets/img/mechacheirus-arms-legs.webp"
        ]
      },
      {
        "h": {
          "en": "08 / Color Exploration",
          "zh": "08 / 配色探索"
        },
        "p": {
          "en": "The 2D layout explores four schemes: black and green, silver and blue, test-unit colors, and an early-type dark red scheme. The final render develops the silver-and-blue direction, combining metallic plates with glossy blue-teal body panels and warm red-orange emissive elements. Cool body tones and warm luminous details separate the main structure from its mechanical accents.",
          "zh": "二维设定探索了黑绿、银蓝、测试机配色和早期型深红四种方案。最终渲染沿用银蓝方向，结合金属装甲、亮面蓝青色主体和红橙色自发光细节。冷色主体与暖色发光部件形成对比，区分整体结构与机械细节。"
        },
        "imgs": [
          "assets/img/mechacheirus-colors.webp",
          "assets/img/mechacheirus-color-turnaround.webp"
        ]
      },
      {
        "h": {
          "en": "09 / Independent 3D Modeling Process",
          "zh": "09 / 独立三维建模过程"
        },
        "p": {
          "en": "I used a Tripo AI-generated 3D reference to examine the character in three dimensions, then completed all final 3D modeling myself. The process comparison deliberately shows the gray generated reference beside my colored model, from both the front-side and rear-side perspectives. My modeling work includes the segmented tail and neck, dorsal spikes, layered armor, forelimbs and feet. The reference was used for visualization; it is not the final modeled asset.",
          "zh": "我使用 Tripo AI 生成的三维参考来观察角色的立体造型，随后自行完成全部最终三维建模。过程对比图从正侧及后侧角度并列展示灰色 AI 参考模型与本人制作的彩色模型。我的建模内容包括分节尾部和颈部、背刺、层叠装甲、前肢和足部。AI 模型仅用于视觉参考，不是最终提交的模型资产。"
        },
        "imgs": [
          "assets/img/mechacheirus-model-reference.webp",
          "assets/img/mechacheirus-model-rear.webp"
        ]
      },
      {
        "h": {
          "en": "10 / Materials, Lighting & Rendering",
          "zh": "10 / 材质、灯光与渲染"
        },
        "p": {
          "en": "I imported the model parts into Unreal Engine 5.8 and developed the presentation using metallic armor, blue-teal panels and emissive accents. The Content Browser and viewport images document material preparation and lighting checks from different angles. My classmate Li Yijun assisted with material adjustments, Sequencer setup and lighting in UE5. The final images and turntable communicate the reflective surfaces and illuminated mechanical details against a dark environment.",
          "zh": "我将模型部件导入 Unreal Engine 5.8，并使用金属装甲、蓝青色面板和自发光细节完成展示。内容浏览器及视口截图记录了材质准备，以及不同视角的灯光检查。同学 Li Yijun 协助 UE5 中的材质调整、Sequencer 设置及灯光。最终渲染图与旋转视频通过深色环境突出反射材质和发光机械细节。"
        },
        "imgs": [
          "assets/img/mechacheirus-ue-materials.webp",
          "assets/img/mechacheirus-ue-lighting.webp"
        ]
      },
      {
        "h": {
          "en": "11 / Final 3D Layout",
          "zh": "11 / 最终三维角色设定图"
        },
        "p": {
          "en": "The finished 3D layout presents the creature across five angles, including front, rear and both side views. The individual renders make it possible to inspect the armored silhouette, shoulder joints, claws, dorsal spikes and segmented tail without changing the original design. The turntable provides a continuous view of the final asset.",
          "zh": "最终三维设定图以五个角度展示怪兽，包括正面、背面与左右侧面。独立渲染图便于观察装甲轮廓、肩部关节、利爪、背刺与分节尾巴，并保持原始设计。旋转视频提供连续视角的最终资产展示。"
        },
        "imgs": [
          "assets/img/mechacheirus-3d-layout.webp",
          "assets/img/mechacheirus-front.webp",
          "assets/img/mechacheirus-back.webp",
          "assets/img/mechacheirus-side.webp"
        ]
      },
      {
        "h": {
          "en": "12 / IP & Collectible Product Potential",
          "zh": "12 / IP 与收藏产品潜力"
        },
        "p": {
          "en": "My original game treatment proposes an extension from digital customization to articulated figures and model kits. Interchangeable armor, weapons and mechanical parts could make different KiKaiJu designs into a recognizable product family. Mechacheirus provides an example of the visual language for that concept. Physical modularity and manufacturing feasibility are future design directions, not tested properties of the current 3D asset.",
          "zh": "原创游戏提案设想将数字改装系统延伸到可动人偶及拼装模型，通过可替换装甲、武器和机械部件建立具有识别度的怪兽产品系列。Mechacheirus 展示了这一概念的视觉语言。实体模块化及制造可行性属于未来设计方向，并非当前三维资产已经验证的特性。"
        }
      },
      {
        "h": {
          "en": "13 / Credits & AI Disclosure",
          "zh": "13 / 署名与 AI 使用说明"
        },
        "p": {
          "en": "Original game concept, original drawing and all final 3D modeling: Haoqing (Justin) Pan. ChatGPT assisted with modification of the original drawing, the 2D character layout, presentation wording and layout, and compositing, background removal and brightness adjustments for the 3D sheet. Tripo AI generated a visual 3D reference only. Materials, lighting, final rendering and turntable were set up in Unreal Engine 5.8; Li Yijun assisted with material adjustments, Sequencer and lighting. This is an individual GAME730 course project under Professor Greg Johnson. Source documents: Character Model Sheet, early Character Profile, Project G: KiKaiJu Treatment, and GAME730 Process and Credits.",
          "zh": "原创游戏概念、原始绘画及全部最终三维建模：潘昊卿。ChatGPT 协助修改原始绘画、发展二维角色设定、展示文案与排版，以及三维设定图的图像合成、去背景和亮度调整。Tripo AI 仅生成三维视觉参考。材质、灯光、最终渲染及旋转视频在 Unreal Engine 5.8 中完成；Li Yijun 协助材质调整、Sequencer 及灯光。本项目为 Greg Johnson 教授指导下的 GAME730 个人课程作品。资料来源：二维角色设定图、早期角色档案、《Project G: KiKaiJu》游戏提案及 GAME730 制作过程与署名报告。"
        },
        "imgs": [
          "assets/img/mechacheirus-credits.webp"
        ]
      }
    ]
  },
  {
    "id": "reclaim-the-colors",
    "cat": "game",
    "year": 2026,
    "team": "solo",
    "cover": "assets/img/reclaim-menu.webp",
    "title": {
      "en": "Reclaim the Colors",
      "zh": "Reclaim the Colors 夺回色彩"
    },
    "sub": {
      "en": "Short-form puzzle adventure · AI-assisted development",
      "zh": "短篇解谜冒险 · AI 辅助开发"
    },
    "summary": {
      "en": "I limited the available tools so players had to choose between restoring color by hand and finding mechanisms that restore larger areas. When three playtesters missed the village windows, I added brief glows that appear one at a time every 25 seconds.",
      "zh": "我限制了工具的用量，让玩家决定是自己一点点恢复颜色，还是寻找能成片复色的机关。试玩时，3 位玩家错过了夜晚村庄的窗户机关，于是我让窗户每隔 25 秒依次泛起微光。"
    },
    "context": {
      "en": "SCAD · GAME714",
      "zh": "SCAD · GAME714"
    },
    "game": {
      "completion": {"en":"November 2026","zh":"2026 年 11 月"},
      "type": {
        "en": "Browser puzzle adventure",
        "zh": "网页解谜冒险"
      },
      "tool": "HTML5 Canvas · JavaScript · Web Audio API",
      "role": {
        "en": "Game design, narrative, levels & playtesting",
        "zh": "游戏设计、叙事、关卡与玩家测试"
      }
    },
    "play": "reclaim-the-colors-play.html",
    "playIntro": {
      "en": "Restore color and memories in a city and a night village. The original game loads when opened.",
      "zh": "在城市和夜晚村庄中恢复色彩与记忆。点击后加载原版游戏。"
    },
    "video": "assets/img/reclaim-gameplay.mp4",
    "videoPoster": "assets/img/reclaim-menu.webp",
    "credit": {
      "en": "Haoqing (Justin) Pan designed the story, rules, layouts and sketches, ran playtests and directed revisions. Claude Opus 5.5 implemented the game code, procedural art, animation and audio. ChatGPT helped outline the final analysis presentation.",
      "zh": "潘昊卿负责故事、规则、关卡布局和手绘草图，组织测试并决定迭代。Claude Opus 5.5 实现游戏代码、程序绘制的美术、动画和音频。ChatGPT 协助起草最终分析演示的大纲。"
    },
    "copyright": "Haoqing (Justin) Pan · Reclaim the Colors",
    "sections": [
      {
        "h": {
          "en": "01 / Project Overview",
          "zh": "01 / 项目概览"
        },
        "p": {
          "en": "Reclaim the Colors is a short-form browser puzzle adventure about recovering the colors and memories of a place. Grey rain has washed the city out. Children and a painted cat connect two playable environments: the City and the Village at night. The final build takes about ten minutes across both levels, with minimal text and two possible endings per level. My design question was how a simple restoration gesture could become a meaningful choice rather than a purely decorative activity.",
          "zh": "《夺回色彩》是一款围绕恢复场景色彩与记忆的短篇网页解谜游戏。灰雨洗去城市的色彩，孩子们与一只画中的猫串联起城市和夜晚村庄两个关卡。最终版本双关卡总时长约十分钟，每关有两种结局，尽量减少文字。我的设计问题是：如何让简单的恢复色彩动作成为有意义的选择，而非单纯的装饰性互动？"
        },
        "imgs": [
          "assets/img/reclaim-overview.webp"
        ]
      },
      {
        "h": {
          "en": "02 / Initial Concept & Instructor Feedback",
          "zh": "02 / 初始概念与教授反馈"
        },
        "p": {
          "en": "Before October 25, I drew a 12-panel storyboard covering the menu, level selection, a grey city, free erasing, a cat poster that opens a memory, further memories on a bridge, and a three-star completion screen. My instructor found the concept promising but said it lacked gameplay. I recognized that unrestricted erasing gave players no resistance, meaningful choices or different outcomes; the experience resembled an interactive picture book. The text prompt and star rating also worked against my goal of an experience driven by discovery with minimal text.",
          "zh": "10月25日前，我绘制了12格故事板，包括主菜单、关卡选择、灰色城市、自由擦除、触发记忆的猫咪海报、桥上的记忆片段以及三星结算界面。教授认为概念有潜力，但缺少实际玩法。我意识到无限制的擦除没有阻力、选择或不同结果，整体更像交互式绘本。文字提示和星级评分也与我希望通过探索驱动、尽量减少文字的体验不符。"
        }
      },
      {
        "h": {
          "en": "03 / Mechanic Redesign: From Coloring to Decision-Making",
          "zh": "03 / 机制重设计：从填色到取舍"
        },
        "p": {
          "en": "On October 25–26, I redesigned the interaction around a limited tool, scene mechanisms and the risk of over-restoration. My first mechanism was the cat poster: uncovering its memory releases a cat that spreads color. Claude suggested other street objects; I selected the hydrant, water tower, flag, pigeons and train, and decided how they restore the scene. Hidden objects have sound clues that become louder as the tool approaches. Repeated restoration fades an object and eventually turns it white or into daylight. I removed the star rating and text prompt and introduced a hidden ending. Players must observe, uncover and activate mechanisms before spending the rest of their tool, then decide when to stop.",
          "zh": "10月25–26日，我围绕有限工具、场景机关和过度恢复风险重新设计玩法。第一个机关是我提出的猫咪海报：触发记忆后，猫会跑出来传播色彩。Claude 提供其他街道物件的建议，我选择消火栓、水塔、旗帜、鸽子和列车，并决定各自的作用。隐藏机关的声音会随工具接近而增强。重复恢复会使物件褪色，最终变白或进入白昼。我移除星级评分和文字提示，加入隐藏结局。玩家需要先观察、发现并触发机关，再合理消耗剩余工具，决定何时停手。"
        }
      },
      {
        "h": {
          "en": "04 / Design Differentiation",
          "zh": "04 / 游戏差异化"
        },
        "p": {
          "en": "The development log compares the game with de Blob, GRIS, Ōkami and conventional coloring apps. Unlike de Blob and coloring apps, more restoration is not always better. Unlike GRIS, the player directly restores color rather than acquiring it through story progression. Compared with Ōkami, the order of mechanisms matters more than the drawn gesture. These are comparison titles, not directly used reference assets. I replaced scores with intrinsic rewards: memories, chain reactions, layered music and interactive menu discoveries.",
          "zh": "开发日志将本作与《de Blob》《GRIS》《大神》及传统填色应用进行比较。不同于《de Blob》和填色应用，恢复得越多并不一定越好；不同于《GRIS》，色彩由玩家直接恢复，而非随叙事推进获得；相较《大神》，本作更强调机关顺序而不是笔刷手势。这些是差异化比较对象，并非直接使用的参考素材。游戏以记忆、机关连锁反应、逐层丰富的音乐及可互动的菜单奖励取代评分。"
        }
      },
      {
        "h": {
          "en": "05 / Level 1 Prototype & Resource Balancing",
          "zh": "05 / 第一关原型与资源平衡"
        },
        "p": {
          "en": "October 26–28 (v1–v7): the first playable HTML5 Canvas build featured an elevated-train street, six mechanisms, two eraser refills, the cat memory and a bridge memory. Claude implemented an eraser-budget calculation based on the area that must be erased manually, the cost of uncovering objects and a margin, multiplied by 1.5. A simulation indicated roughly one-quarter of the eraser remained when mechanisms were used first. Early tests exposed excess manual erasing and unintended whitening between mechanisms. I enlarged mechanism coverage and restricted whitening to player-erased areas. The October 28 POC feedback identified excessive length, insufficient differentiation and insufficient playtest evidence.",
          "zh": "10月26–28日（v1–v7）：首个可玩 HTML5 Canvas 原型包含高架列车街道、六个机关、两个橡皮擦补充点、猫咪记忆及桥上记忆。Claude 实现了基于手动擦除面积、发现机关的消耗与余量的预算公式，再乘以1.5。模拟显示优先使用机关时约可剩余四分之一橡皮擦。早期测试发现手动擦除面积过大，以及机关之间意外互相褪白。我扩大机关覆盖范围，并限制只有玩家擦除的区域才会褪白。10月28日概念原型提交后的反馈指出游戏偏长、差异化不足及测试证据不充分。"
        },
        "imgs": [
          "assets/img/reclaim-development.webp"
        ]
      },
      {
        "h": {
          "en": "06 / Iteration After the POC",
          "zh": "06 / 概念原型后的迭代"
        },
        "p": {
          "en": "November 2–3 (v8–v10): I made the tutorial play every time Level 1 starts because players had skipped it and become confused. I tested screen shake, a red border and a ghost-hand reset prompt but rejected them as too intrusive. Instead, the screen dims one second after the eraser runs out and the reset button glows. On phones, resetting changed from a long press to two taps. I streamlined the white ending so it fades automatically, and added two collectible ending indicators to each level card.",
          "zh": "11月2–3日（v8–v10）：由于玩家跳过教程后不知如何操作，我让第一关每次开始都播放教程。我测试了屏幕震动、红色边框和幽灵手势重置提示，但认为它们过于强制，因此选择资源用尽一秒后画面变暗、重玩按钮亮起的方案。手机重玩由长按改为点击两次。我简化白色结局的自动淡出流程，并在每张关卡卡片下加入两种结局的收集标记。"
        }
      },
      {
        "h": {
          "en": "07 / Level 2: Extending the Mechanic and Narrative",
          "zh": "07 / 第二关：机制与叙事扩展"
        },
        "p": {
          "en": "November 7–9 (v11–v13): I moved the story to a village at night, replacing the eraser with a lantern and grey-to-color restoration with a warm night scene. Six mechanisms include the moon, two windows, chimney, fireflies and windmill memory; a street lamp and market stall replenish the lantern. Three doors reveal parents waving to their children. The final narrative connects the two levels: children paint eyes onto an unfinished cat picture, then find the living cat in the windmill and take it home. Over-restoration changes night into day; the hidden ending shows a sunrise and a yellow sketch burning away like paper.",
          "zh": "11月7–9日（v11–v13）：我将故事延伸到夜晚村庄，用提灯替代橡皮擦，以温暖的夜景替代灰色恢复。六个机关包括月亮、两扇窗、烟囱、萤火虫及风车记忆；路灯和集市摊位补充提灯资源。三个可敲响的门让父母出来向孩子挥手。最终叙事将两关串联：孩子给未完成的猫咪画像画上眼睛，让猫获得生命，之后在风车里找到它并带回家。过度照亮将夜晚变为白昼；隐藏结局呈现日出及像纸张一样燃烧消失的黄色草图。"
        }
      },
      {
        "h": {
          "en": "08 / Playtesting & Design Decisions",
          "zh": "08 / 玩家测试与设计决策"
        },
        "p": {
          "en": "Ten classmates and friends tested the early city build and later both levels, followed by an instructor playtest. I increased starting resources by about 10% after requests for more room for error, with further Level 2 adjustments. When players could not find the next area after using all mechanisms, I chose one ring after 3.5 seconds of inactivity rather than multiple immediate hints. Three players missed a village window; a faint glow every 25 seconds, one at a time, was less intrusive than constant glow. I also rejected a cooler night palette after it made the scene look patchy. Four players did not click revealed mechanisms and two were unsure about whitening; those issues remained incompletely resolved.",
          "zh": "10位同学和朋友测试了早期城市版本及后续双关卡版本，之后教授也进行了试玩。根据玩家希望增加容错空间的反馈，我将初始工具资源提高约10%，并进一步调整第二关。玩家使用全部机关后不知道下一步擦哪里，我选择闲置3.5秒后只显示一个圆环，而非立即显示多处提示。3名玩家错过村庄窗户，我选择每25秒逐一出现微光，而非持续发光。我也否决了导致夜景配色斑驳的冷色方案。4名玩家没有点击已显露机关，2名玩家不清楚褪白规则；这些问题尚未完全解决。"
        },
        "imgs": [
          "assets/img/reclaim-playtesting.webp"
        ]
      },
      {
        "h": {
          "en": "09 / Final Iteration: Teaching Without Text",
          "zh": "09 / 最终迭代：无文字教学"
        },
        "p": {
          "en": "November 10–11 (v14–v27): instructor feedback highlighted unclear clicking, unnoticed over-restoration and weak narrative continuity. I added a short wordless sequence showing a house go from grey to color, faded color and white; a dashed ring and ghost eraser guide the first hydrant, followed by a gold ring and tapping hand. Motion, smoke, wind, meows and faint glows signal hidden mechanisms; a six-mechanism counter makes progress visible. I refined the cat story, rebuilt the menu from my layout sketch and added interactive cat and windmill rewards. The final course build was completed November 11.",
          "zh": "11月10–11日（v14–v27）：教授试玩指出点击规则不明确、过度恢复难以察觉，以及叙事连贯性不足。我加入无文字短动画，演示房屋由灰色变彩色、褪色再到白色；虚线圆环和虚影橡皮擦引导首个消火栓，随后以金色圆环和点击手势提示交互。通过运动、烟雾、风、猫叫及微光提示机关，六机关计数器让进度可见。我完善猫咪故事，依据自己的布局草图重制菜单，并加入可互动的猫与风车奖励。最终课程版本于11月11日完成。"
        }
      },
      {
        "h": {
          "en": "10 / Ludological Analysis: Rewards & Reinforcement",
          "zh": "10 / 游戏理论分析：奖励与强化"
        },
        "p": {
          "en": "Mechanisms immediately restore large areas and add a layer of music, encouraging players to search. Ending cards also reward over-restoration, while stopping early has no payoff. A bonus memory for conserving the tool would make restraint visible and worthwhile.",
          "zh": "触发机关后立即恢复大片色彩并加入一层音乐，鼓励玩家搜索。隐藏结局卡片也会奖励过度恢复，而及时停手没有反馈。用额外的记忆片段奖励节省工具用量，可以让玩家看见克制带来的结果。"
        }
      },
      {
        "h": {
          "en": "11 / Ludological Analysis: MDA",
          "zh": "11 / 游戏理论分析：MDA"
        },
        "p": {
          "en": "The search for mechanisms supported discovery, and the cat’s memory scenes supported narrative. Delayed whitening feedback weakened the intended tension, and two testers found Level 2 too easy. The analysis proposed clearer feedback and a smoother difficulty curve.",
          "zh": "寻找机关带来探索感，猫的记忆片段推动叙事。延迟出现的褪白反馈削弱了预期的紧张感，两名玩家也觉得第二关过于容易。报告提出加强即时反馈，并调整难度曲线。"
        }
      },
      {
        "h": {
          "en": "12 / Ludological Analysis: Semiotics",
          "zh": "12 / 游戏理论分析：符号学"
        },
        "p": {
          "en": "Players understood that grey signaled lost memories and that smoke, motion and glow drew attention to mechanisms. The ring and tapping hand were less reliable, and the daytime ending could read as success. I would make newly revealed mechanisms pulse until tapped and pair over-restoration with immediate visual and audio feedback.",
          "zh": "玩家能读懂灰色代表失去的记忆，烟雾、动作和微光也能引导他们寻找机关。圆环与点击手势的提示效果较弱，白昼结局还可能被理解为成功。下一步可以让显露的机关持续闪动直到被点击，并为过度恢复添加即时的视听反馈。"
        }
      },
      {
        "h": {
          "en": "13 / Reflection & Next Steps",
          "zh": "13 / 设计反思与未来改进"
        },
        "p": {
          "en": "The final prototype supported discovery and narrative, but the central goal of restraint was not fully achieved. Over-restoration still earned a collectible ending, while stopping in time offered no explicit reward. Level 2 was preferred by most testers but some found it too easy. My analysis proposes rewarding conserved resources with a bonus memory, making harmful restoration immediately visible and audible, clarifying when players can stop, and improving the difficulty curve. These are proposed improvements, not features claimed to be in the current playable build.",
          "zh": "最终原型实现了探索与叙事体验，但克制这一核心目标尚未充分实现。过度恢复仍会获得可收集结局，而及时停手没有明确奖励。多数测试者更喜欢第二关，但部分人认为难度过低。我在分析中提出用额外记忆奖励节省资源、为有害恢复提供即时视听反馈、明确可以停止的时机，并改善难度曲线。这些是未来改进建议，并非当前试玩版本已经实现的功能。"
        }
      },
      {
        "h": {
          "en": "14 / AI-Assisted Development & Credits",
          "zh": "14 / AI 辅助开发与署名"
        },
        "p": {
          "en": "My responsibilities were the original premise, characters, story, hand-drawn storyboard and layouts, selection of mechanics, playtesting and approval or rejection of every revision. Claude Opus 5.5 wrote all game code, generated the code-drawn artwork, animation and synthesized audio, helped brainstorm some mechanisms and hints, ran automated browser tests, packaged the web build and assisted with course documentation. I directed implementation, played each build on laptop and phone, and chose changes based on observation. ChatGPT assisted the final analysis presentation outline and the portfolio presentation. The game uses Caveat and Caveat Brush under SIL Open Font License 1.1, with no other external image or sound assets shipped. Source: GAME714 Assignment 5 Development Log and Assignment 6 Ludological Analysis.",
          "zh": "我负责原创概念、角色、故事、手绘故事板与布局、机制选择、玩家测试，以及对每次迭代的批准或否决。Claude Opus 5.5 编写全部游戏代码，以代码绘制美术、动画并合成音频，协助构思部分机关和提示、运行自动化浏览器测试、打包网页版本及整理课程文档。我指导实现，在笔记本及手机上试玩各版本，并根据观察决定调整。ChatGPT 协助最终理论分析演示大纲及作品集展示内容。游戏采用 SIL Open Font License 1.1 授权的 Caveat 和 Caveat Brush 字体，未打包其他外部图像或声音素材。资料来源：GAME714 Assignment 5 开发日志与 Assignment 6 游戏理论分析。"
        }
      }
    ]
  },
  {
    "id": "island-escape",
    "cat": "game",
    "year": 2025,
    "team": "solo",
    "cover": "island-v032-map.webp",
    "title": {
      "en": "The Island Escape",
      "zh": "The Island Escape 逃离小岛"
    },
    "sub": {
      "en": "2D RPG puzzle adventure · First game project",
      "zh": "2D RPG 解谜冒险 · 首个游戏项目"
    },
    "context": {
      "en": "SCAD · ITGM 522",
      "zh": "SCAD · ITGM 522"
    },
    "game": {
      "completion": {"en":"November 2025","zh":"2025 年 11 月"},
      "type": {
        "en": "2D RPG / Puzzle adventure",
        "zh": "2D RPG / 解谜冒险"
      },
      "tool": "Processing (Java Mode) · Photoshop",
      "role": {
        "en": "Game design, programming & 2D art",
        "zh": "游戏设计、编程与二维美术"
      }
    },
    "play": "island-escape-play.html?v=0329",
    "credit": {
      "en": "Original individual course project by Haoqing (Justin) Pan. Web adaptation based on the archived Processing source, with ChatGPT-assisted porting, debugging and gameplay usability improvements. Original stock references are acknowledged below; unverified player and treasure-map stock sprites are not embedded in the playable adaptation.",
      "zh": "Haoqing (Justin) Pan 个人课程项目。网页版依据存档的 Processing 源码移植，由 ChatGPT 辅助完成网页移植、问题修复与游戏操作体验优化。原项目的素材参考见下方；试玩版没有嵌入授权未确认的角色及藏宝图素材。"
    },
    "copyright": "Haoqing (Justin) Pan · The Island Escape",
    "sections": [
      {
        "h": {
          "en": "01 / Project Overview",
          "zh": "01 / 项目概览"
        },
        "p": {
          "en": "My first RPG puzzle game was inspired by island survival and escape rooms. The player explores an illustrated island, collects and uses items across different areas, and eventually finds a way to escape. This project explores interactive scenes and the relationship between objects, clues and progression.",
          "zh": "我的首个 RPG 解谜游戏灵感来自岛屿生存与密室逃脱。玩家探索手绘岛屿，在不同区域收集并使用道具，最终寻找逃离小岛的方法。项目重点探索交互场景以及物件、线索和流程之间的关系。"
        }
      },
      {
        "h": {
          "en": "02 / Concept Development",
          "zh": "02 / 概念探索"
        },
        "p": {
          "en": "My early sketches planned a world map, separate environments and a sequence of item-based challenges. The original concept used clickable map regions, but I changed navigation to number keys during development to simplify the implementation.",
          "zh": "早期草图规划了世界地图、独立场景和一系列道具解谜。原计划点击地图区域进行切换，开发时调整为数字键导航，以简化实现。"
        },
        "imgs": [
          "island-v032-sketches.webp",
          "island-v032-map-sketch.webp"
        ]
      },
      {
        "h": {
          "en": "03 / World & 2D Art",
          "zh": "03 / 世界地图与二维美术"
        },
        "p": {
          "en": "I created a cartoon island with five main areas: the lake, plain, house, beach and volcano, plus two interiors. The visual direction uses simple shapes and bright landscape colors. The map and environments were illustrated in Photoshop and imported into Processing.",
          "zh": "我绘制了包含湖泊、平原、房屋、海滩和火山五个主要区域及两个室内场景的卡通岛屿。视觉风格采用简单造型与鲜明的风景配色，在 Photoshop 中绘制并导入 Processing。"
        },
        "imgs": [
          "island-v032-palette.webp",
          "island-v032-map.webp"
        ]
      },
      {
        "h": {
          "en": "04 / Puzzle & Inventory Design",
          "zh": "04 / 解谜与背包系统"
        },
        "p": {
          "en": "The player uses the inventory to connect puzzles across different scenes. Items can be collected, selected and used on interactive objects; the appropriate item unlocks the next stage. The original design links the beach, house, plain, volcano and lake into one escape sequence. The walkthrough is intentionally summarized here so visitors can discover the solution themselves.",
          "zh": "玩家通过背包将不同场景的谜题串联。道具可收集、选择并作用于交互物件，正确道具解锁下一阶段。原设计将海滩、房屋、平原、火山与湖泊连成完整逃脱流程。此处仅简述玩法，便于访客自行探索答案。"
        },
        "imgs": [
          "island-v032-beach.webp",
          "island-v032-clue.webp"
        ]
      },
      {
        "h": {
          "en": "05 / Programming & Systems",
          "zh": "05 / 编程与系统"
        },
        "p": {
          "en": "Built in Processing (Java Mode), the project separates player movement, interactive objects, inventory, scenes, loading, UI and boat behavior into classes. The main sketch manages object states, input, scene transitions and the win condition. This modular structure made the code easier to debug as the number of interactions increased.",
          "zh": "项目使用 Processing（Java 模式）开发，将角色移动、交互物件、背包、场景、加载界面、UI 和船只行为拆分为不同的类。主程序负责物件状态、输入、场景切换及胜利判定。模块化结构使交互数量增加时更容易调试。"
        }
      },
      {
        "h": {
          "en": "06 / Gameplay Showcase",
          "zh": "06 / 实际游戏展示"
        },
        "p": {
          "en": "Screenshots below are from an earlier tested HTML5 Canvas adaptation, using the archived illustrated environments and source-based puzzle progression. The adaptation adds touch-friendly controls, clickable map markers, a newly drawn animated stick figure and an interactive treasure map based on the original island artwork; it also fixes restart state. With ChatGPT assistance, I refined scene layouts, corrected object and inventory interaction issues, and improved transitions and controls for a smoother web experience while preserving the original design and puzzle progression. Click Play Game above to load the separate playable page.",
          "zh": "下方截图来自早期已测试的 HTML5 Canvas 移植版，沿用存档中的手绘环境及源码解谜流程。网页版增加触屏操作、可点击地图标记、新绘制的动态火柴人和基于原始岛屿地图的交互式藏宝图，并修复重玩状态。在 ChatGPT 的辅助下，我进一步修正场景物件布局与背包交互问题，并优化场景过渡与操作反馈，使网页试玩更加流畅，同时保留原有设计和解谜流程。点击上方试玩按钮即可加载独立游戏页面。"
        },
        "imgs": [
          "island-v032-volcano.webp",
          "island-v032-win.webp"
        ]
      },
      {
        "h": {
          "en": "07 / Challenges & Reflection",
          "zh": "07 / 开发挑战与反思"
        },
        "p": {
          "en": "My biggest challenge was managing increasingly complex code and scene interactions. Separating the systems into classes and simplifying map navigation improved maintainability. I learned object-oriented programming, collision detection, ArrayLists and scene management. Future improvements include more consistent item sizes, a wider variety of puzzles and better production planning.",
          "zh": "开发中的主要挑战是越来越复杂的代码和场景交互。通过拆分类及简化地图导航，我改善了代码的可维护性，并学习了面向对象编程、碰撞检测、ArrayList 与场景管理。未来可改善道具尺寸一致性、增加谜题类型并优化开发计划。"
        }
      },
      {
        "h": {
          "en": "08 / Credits & Adaptation",
          "zh": "08 / 署名与移植说明"
        },
        "p": {
          "en": "Original design, programming and illustrated scenery: Haoqing (Justin) Pan. Original report references Processing documentation, visual inspiration from Pinterest, and Adobe Stock references for the character and treasure map. The playable web adaptation excludes the unverified stock sprites and uses a newly drawn stick figure and a treasure map based on my original island artwork instead. ChatGPT assisted with the web adaptation, bug fixes and usability improvements; the original course game design, programming and artwork remain my own work. The original Processing archive is not distributed.",
          "zh": "原版游戏设计、编程与场景绘画：Haoqing (Justin) Pan。原课程报告引用 Processing 文档、Pinterest 视觉参考，以及 Adobe Stock 角色和藏宝图参考。网页试玩未嵌入授权未确认的库存素材，改用新绘制的火柴人及基于本人原始岛屿地图制作的藏宝图。ChatGPT 辅助完成网页版移植、问题修复与交互体验优化；原课程游戏的设计、编程和绘画均为本人完成。原始 Processing 压缩包不公开。"
        }
      }
    ]
  },

  /* ---------------- ART ---------------- */
  { id: "art-volcano", cat: "art", year: null, team: "solo", cover: "art-volcano.jpg", fit: "contain", single: true,
    title: { en: "Volcanic Eruption", zh: "火山喷发" }, sub: { en: "Landscape painting", zh: "风景绘画" },
    copyright: "Artwork by Haoqing (Justin) Pan" },
  { id: "art-woodland-stream", cat: "art", year: null, team: "solo", cover: "art-woodland-stream.jpg", fit: "contain", single: true,
    title: { en: "Woodland Stream", zh: "林间溪流" }, sub: { en: "Painting study · reference unconfirmed", zh: "绘画习作 · 临摹来源待确认" },
    copyright: "Study painted by Haoqing (Justin) Pan" },

  /* Temporarily hidden pending replacement:
  { id: "art-water-town", cat: "art", year: null, team: "solo", cover: "art-02.jpg", single: true,
    title: { en: "Water Town", zh: "水乡" }, sub: { en: "Watercolor · 22 × 10 in", zh: "水彩 · 22 × 10 英寸" },
    copyright: "© 2026 Haoqing (Justin) Pan" },
  */
  { id: "art-aionios", cat: "art", year: null, team: "solo", cover: "art-01.jpg", single: true,
    title: { en: "Xenoblade 3 (Aionios)", zh: "异度神剑 3（Aionios）" }, sub: { en: "Watercolor · 22 × 12 in · fan art", zh: "水彩 · 22 × 12 英寸 · 同人作品" },
    copyright: "© Haoqing (Justin) Pan" },
  /* Temporarily hidden pending replacement:
  { id: "art-factory", cat: "art", year: null, team: "solo", cover: "art-03.jpg", single: true,
    title: { en: "Factory", zh: "工厂" }, sub: { en: "Watercolor · 22 × 10 in", zh: "水彩 · 22 × 10 英寸" },
    copyright: "© 2026 Haoqing (Justin) Pan" },
  */
  { id: "art-pirate-ship", cat: "art", year: null, team: "solo", cover: "art-07.jpg", single: true,
    title: { en: "Pirate Ship", zh: "海盗船" }, sub: { en: "Watercolor · 10 × 22 in", zh: "水彩 · 10 × 22 英寸" },
    copyright: "© Haoqing (Justin) Pan" },
  { id: "art-temple", cat: "art", year: null, team: "solo", cover: "art-temple-hd.jpg", fit: "contain", single: true,
    title: { en: "Temple in Mountain", zh: "山中寺" }, sub: { en: "Black and red brush · 8 × 8 in", zh: "黑、红毛笔 · 8 × 8 英寸" },
    copyright: "© Haoqing (Justin) Pan" },
  { id: "art-alien", cat: "art", year: null, team: "solo", cover: "art-05.jpg", single: true,
    title: { en: "Unusual Alien", zh: "奇异外星物" }, sub: { en: "Black pen · 32 × 11 in", zh: "黑色钢笔 · 32 × 11 英寸" },
    copyright: "© Haoqing (Justin) Pan" },
  { id: "art-kiryu", cat: "art", year: null, team: "solo", cover: "art-04.jpg", single: true,
    title: { en: "Mechagodzilla Silhouette (Kiryu)", zh: "机械哥斯拉剪影（机龙）" }, sub: { en: "Ink · 8 × 11 in · fan art", zh: "墨线 · 8 × 11 英寸 · 同人作品" },
    copyright: "© Haoqing (Justin) Pan" }
];
