
const D = {
  header: {
    name: 'Ahmed Elbitarr',
    specialties: ['B2B Sales', 'CRM Systems', 'Sales Analytics'],
    tagline: 'Turning field execution, custom CRM workflows, and data reporting into measurable commercial growth.'
  },
  hero: {
    status: 'OPEN TO SALES OPS, CRM & DATA ROLES',
    locationEducation: 'CAIRO, EGYPT • MIS GRADUATE',
    keywords: ['SALES.', 'SYSTEMS.', 'SCALE.'],
    summary: 'Results-driven B2B sales professional with experience across retail, real estate, and consumer goods, backed by a Management Information Systems degree. Proven track record in field sales, account management, opening new markets, and building simple CRM and data reporting tools (Excel, Google Sheets, Python, and AI automation). Seeking remote or high-impact opportunities in sales operations, CRM management, or sales data analysis.',
    metrics: [
      { value: 'B2B & Field Sales Experience', label: 'Retail, real estate, packaging & consumer goods.' },
      { value: 'CRM & Reporting Tools', label: 'A customer reactivation CRM and Excel / Google Sheets dashboards built for B2B sales teams.' },
      { value: 'Founding Sales Manager', label: 'Helped launch a new B2B wholesale operation at Al Qirsh Group: field visits and ordering-app onboarding.' },
      { value: 'Data Analysis & Automation', label: 'Data cleaning and sales reports with Excel, Python and AI tools.' }
    ]
  },
  projects: [
    {
      id: 'elbitaar-crm', number: '01', title: 'Elbitaar Customer Reactivation CRM', role: 'CRM Designer & Developer', category: 'CRM & Retention Tooling',
      description: 'Developed a custom CRM web interface using HTML to identify inactive customer ordering patterns and facilitate structured win-back workflows.',
      fullDescription: 'A lightweight, browser-based CRM interface tailored for B2B wholesale and repeat-order accounts. The system identifies inactive accounts by comparing order frequency gaps against historical baselines, enabling rapid outreach and structured reactivation pipelines without enterprise software overhead.',
      tools: ['HTML', 'CRM Design', 'Win-Back Workflows', 'Account Segmentation'],
      features: ['Tracks lapsed customer ordering intervals to flag churn risk early.', 'Structures win-back follow-up workflows for account managers.', 'Designed for field and phone sales teams.'],
      stats: [{label:'Lapsed Flag',value:'> 30 Days'},{label:'Workflow',value:'Win-Back'},{label:'Interface',value:'Web HTML'}]
    },
    {
      id: 'sales-dashboards', number: '02', title: 'Sales Performance Analysis & Dashboards', role: 'Sales Data Analyst', category: 'Reporting & BI',
      description: 'Designed sales performance dashboards and reporting tools in Excel and Google Sheets using pivot tables and dynamic charts.',
      fullDescription: 'Modular sales reporting dashboards for monitoring account revenue, regional performance, and product-line velocity. Combines pivot tables, dynamic charts, and structured data cleaning workflows to transform raw transaction logs into actionable management reports.',
      tools: ['Excel', 'Google Sheets', 'Pivot Tables', 'Dynamic Charts', 'Sales Reporting'],
      features: ['Centralized revenue tracking across accounts, periods, and product lines.', 'Interactive pivot tables and dynamic chart views.', 'Standardized monthly reporting templates.'],
      stats: [{label:'Tools',value:'Excel + Sheets'},{label:'Focus',value:'Reporting'},{label:'Engine',value:'Pivot + Charts'}]
    },
    {
      id: 'betapack', number: '03', title: 'Betapack Printing & Packaging Venture Plan', role: 'Market & Supply Chain Strategist', category: 'Commercial Strategy',
      description: 'Conducted market analysis on packaging supply chains and drafted a market entry strategy for restaurant and cafe clients.',
      fullDescription: "Researched Egypt's food-service packaging supply chain to map unit economics, vendor lead times, and customer acquisition channels. Developed a focused go-to-market plan targeting restaurants and cafes seeking reliable printed and eco-friendly packaging.",
      tools: ['Market Analysis', 'Supply Chain Mapping', 'B2B Go-To-Market', 'Commercial Strategy'],
      features: ['Evaluated packaging supply chain bottlenecks and fulfillment timelines.', 'Defined target segments across restaurants, cafes, and food-service buyers.', 'Structured commercial positioning around reliable delivery and product quality.'],
      stats: [{label:'Target',value:'F&B / Cafes'},{label:'Scope',value:'Supply Chain'},{label:'Output',value:'GTM Plan'}]
    },
    {
      id: 'alqirsh-launch', number: '04', title: 'Al Qirsh Group B2B Wholesale Launch', role: 'Sales Manager (Founding Team)', category: '0-to-1 Commercial Buildout',
      description: 'Set up the commercial operation of a new B2B wholesale company, onboarding retailers onto an ordering app and coordinating a phone marketing team.',
      fullDescription: 'Worked as the sole field sales representative alongside a two-person phone marketing team to launch a new cleaning products and cosmetics wholesale operation in Cairo. Responsibilities included daily retailer visits, digital ordering app onboarding, and full-cycle closing.',
      tools: ['Field Sales', 'App Onboarding', 'B2B Wholesale', 'Team Coordination'],
      features: ['Handled daily field visits and full-cycle closing as the only field sales representative.', "Onboarded retail accounts onto the ordering app.", 'Coordinated with a two-person phone marketing team to scale market coverage.'],
      stats: [{label:'Role',value:'Founding Team'},{label:'Period',value:'Sep–Nov 2026'},{label:'Channel',value:'Field + App'}]
    }
  ],
  experience: [
    {company:'Al Qirsh Group',role:'Sales Manager (Founding Team)',period:'Sep 2026 – Nov 2026',sector:'Cleaning Products & Cosmetics (B2B)',responsibilities:['Helped establish the commercial operation of a new wholesale company.','Worked as the sole sales representative alongside a two-person phone marketing team.','Conducted regular field visits to introduce the brand to retailers.','Onboarded retail accounts onto the company\'s ordering app.']},
    {company:'Packtec Egypt',role:'Sales Representative',period:'2024 – 2026',sector:'Packaging Solutions',responsibilities:['Marketed eco-friendly non-woven and paper bags to retail and food-service clients.','Managed customer accounts and resolved service issues.','Tracked production flow from down payment through completion.']},
    {company:'Address Investments',role:'Sales Agent',period:'2021 – 2022',sector:'Real Estate',responsibilities:['Marketed real estate developer projects to prospective buyers and investors.','Guided customers through residential and commercial property purchases.','Prepared market trend reports to support client decisions and sales strategy.']},
    {company:'Mr. Tailor for Clothing Repair',role:'Branch Manager',period:'2019 – 2020',sector:'Operations & Retail Management',responsibilities:['Managed daily branch operations and staff scheduling.','Monitored performance and prepared reports.','Coordinated between branch staff and company ownership.','Resolved customer issues.']},
    {company:'El Rwad High Services',role:'Collector',period:'2017 – 2018',sector:'Corporate Collections & Finance Operations',responsibilities:['Collected outstanding company accruals.','Processed related bank transactions.','Issued invoices to corporate and banking clients.','Followed up until complete payment collection.']},
    {company:'International for Commerce and Engineering',role:'Sales Representative',period:'2015 – 2016',sector:'Commercial & Engineering Equipment',responsibilities:['Prepared price lists and commercial proposals.','Developed new target markets.','Expanded the client base.','Coordinated equipment delivery schedules.']}
  ],
  education: [{degree:"Bachelor's Degree in Management Information Systems",institution:'Modern Academy in Maadi',graduationYear:'2017'}],
  skillCategories: [
    {name:'Sales & Management',skills:['B2B Sales','Field Sales','Account Management','Retail Onboarding','Negotiation & Deal Closing','Team Leadership']},
    {name:'Data & Analytics',skills:['Excel & Google Sheets (Pivot Tables, Dashboards)','Python (Pandas, Matplotlib, Seaborn)','Sales Reporting']},
    {name:'Tools & Automation',skills:['CRM Design','AI Tools for Workflow Automation','MS Office','Google Workspace']}
  ],
  contact: {
    headline:'Need sales execution backed by CRM & data systems?',
    subtext:'Available for remote or high-impact roles in Sales Operations, CRM Management, and Sales Data Analysis.',
    email:'a.elbitaarr@gmail.com', phone:'+20 114 763 3600', whatsapp:'https://wa.me/201147633600', linkedin:'https://www.linkedin.com/in/ahmed-elbitarr-b944bb232'
  }
};

const A = {
  header: { name:'أحمد البيطار', specialties:['مبيعات B2B','أنظمة CRM','تحليلات المبيعات'],
    tagline:'أحوّل التنفيذ الميداني وسير عمل CRM المخصص وتقارير البيانات إلى نمو تجاري قابل للقياس.' },
  hero: { status:'متاح لوظائف عمليات المبيعات وCRM والبيانات', locationEducation:'القاهرة، مصر • خريج نظم معلومات إدارية',
    keywords:['مبيعات.','أنظمة.','نمو.'],
    summary:'محترف مبيعات B2B موجّه بالنتائج، بخبرة في التجزئة والعقارات والسلع الاستهلاكية، ودرجة في نظم المعلومات الإدارية. خبرة في المبيعات الميدانية وإدارة الحسابات وفتح أسواق جديدة وبناء أدوات CRM وتقارير بيانات بسيطة (Excel وGoogle Sheets وPython والأتمتة بالذكاء الاصطناعي). أبحث عن فرص عن بُعد أو عالية التأثير في عمليات المبيعات أو إدارة CRM أو تحليل بيانات المبيعات.',
    metrics:[
      {value:'خبرة في مبيعات B2B والمبيعات الميدانية',label:'التجزئة والعقارات والتغليف والسلع الاستهلاكية.'},
      {value:'أدوات CRM والتقارير',label:'نظام CRM لاسترجاع العملاء ولوحات متابعة في Excel وGoogle Sheets لفرق مبيعات B2B.'},
      {value:'مدير مبيعات (فريق التأسيس)',label:'ساهمت في إطلاق عملية جملة B2B جديدة في Al Qirsh Group: زيارات ميدانية وتسجيل التجار على تطبيق الطلبات.'},
      {value:'تحليل البيانات والأتمتة',label:'تنظيف البيانات وتقارير المبيعات باستخدام Excel وPython وأدوات الذكاء الاصطناعي.'}
    ] },
  projects:[
    { id:'elbitaar-crm', number:'01', title:'نظام CRM لاسترجاع العملاء (Elbitaar)', role:'مصمم ومطوّر CRM', category:'أدوات CRM والاحتفاظ بالعملاء',
      description:'طوّرت واجهة CRM مخصصة بـ HTML لرصد أنماط الطلب الخاملة وتنظيم خطوات استرجاع العملاء.',
      fullDescription:'واجهة CRM خفيفة تعمل في المتصفح لحسابات الجملة والطلبات المتكررة B2B. يحدد النظام الحسابات الخاملة بمقارنة فترات الطلب بالمعدل التاريخي، ما يتيح تواصلًا سريعًا ومسارات استرجاع منظّمة دون برامج مؤسسية ثقيلة.',
      tools:['HTML','تصميم CRM','مسارات الاسترجاع','تصنيف الحسابات'],
      features:['يتتبع فترات الطلب للعملاء المتوقفين لرصد خطر الفقد مبكرًا.','ينظّم متابعات الاسترجاع لمديري الحسابات.','مصمم لفرق المبيعات الميدانية والهاتفية.'],
      stats:[{label:'علامة التوقف',value:'أكثر من 30 يومًا'},{label:'المسار',value:'استرجاع'},{label:'الواجهة',value:'ويب HTML'}] },
    { id:'sales-dashboards', number:'02', title:'تحليل أداء المبيعات ولوحات المتابعة', role:'محلل بيانات المبيعات', category:'التقارير وذكاء الأعمال',
      description:'صممت لوحات وأدوات تقارير لأداء المبيعات في Excel وGoogle Sheets باستخدام الجداول المحورية والرسوم الديناميكية.',
      fullDescription:'لوحات تقارير مرنة لمتابعة إيرادات الحسابات والأداء الإقليمي وسرعة دوران خطوط المنتجات. تجمع بين الجداول المحورية والرسوم الديناميكية وتنظيف البيانات لتحويل سجلات المعاملات الخام إلى تقارير إدارية قابلة للتنفيذ.',
      tools:['Excel','Google Sheets','جداول محورية','رسوم ديناميكية','تقارير المبيعات'],
      features:['تتبع مركزي للإيرادات عبر الحسابات والفترات وخطوط المنتجات.','جداول محورية ورسوم ديناميكية تفاعلية.','قوالب تقارير شهرية موحّدة.'],
      stats:[{label:'الأدوات',value:'Excel + Sheets'},{label:'التركيز',value:'التقارير'},{label:'المحرك',value:'محوري + رسوم'}] },
    { id:'betapack', number:'03', title:'خطة مشروع بيتاباك للطباعة والتغليف', role:'استراتيجي السوق وسلسلة الإمداد', category:'الاستراتيجية التجارية',
      description:'أجريت تحليلًا لسوق سلاسل إمداد التغليف وصغت استراتيجية دخول السوق لعملاء المطاعم والكافيهات.',
      fullDescription:'بحثت في سلسلة إمداد تغليف المطاعم والكافيهات في مصر لرسم اقتصاديات الوحدة ومُدد التوريد وقنوات اكتساب العملاء، ثم وضعت خطة دخول للسوق تستهدف المطاعم والكافيهات التي تبحث عن تغليف مطبوع وصديق للبيئة يمكن الاعتماد عليه.',
      tools:['تحليل السوق','خريطة سلسلة الإمداد','دخول سوق B2B','استراتيجية تجارية'],
      features:['قيّمت اختناقات سلسلة إمداد التغليف ومُدد التسليم.','حددت الشرائح المستهدفة من المطاعم والكافيهات ومشتري قطاع الأغذية.','بنيت التموضع التجاري على موثوقية التسليم وجودة المنتج.'],
      stats:[{label:'المستهدف',value:'مطاعم / كافيهات'},{label:'النطاق',value:'سلسلة الإمداد'},{label:'المخرج',value:'خطة دخول سوق'}] },
    { id:'alqirsh-launch', number:'04', title:'إطلاق عمليات الجملة B2B لمجموعة Al Qirsh', role:'مدير مبيعات (فريق التأسيس)', category:'بناء تجاري من الصفر',
      description:'جهّزت العملية التجارية لشركة جملة B2B جديدة، وسجلت التجار على تطبيق الطلبات ونسّقت فريق تسويق هاتفي.',
      fullDescription:'عملت كمندوب المبيعات الميداني الوحيد بجانب فريق تسويق هاتفي من شخصين لإطلاق عملية جملة جديدة لمنتجات التنظيف ومستحضرات التجميل في القاهرة. شملت المهام زيارات يومية للتجار وتسجيلهم على تطبيق الطلبات الرقمي وإغلاق الصفقات من البداية للنهاية.',
      tools:['مبيعات ميدانية','تسجيل على التطبيق','جملة B2B','تنسيق الفريق'],
      features:['تولّيت الزيارات الميدانية اليومية وإغلاق الصفقات كاملًا بصفتي مندوب المبيعات الميداني الوحيد.','سجلت حسابات التجزئة على تطبيق الطلبات.','نسّقت مع فريق التسويق الهاتفي المكوّن من شخصين لتوسيع التغطية.'],
      stats:[{label:'الدور',value:'فريق التأسيس'},{label:'الفترة',value:'سبتمبر–نوفمبر 2026'},{label:'القناة',value:'ميداني + تطبيق'}] }
  ],
  experience:[
    {company:'Al Qirsh Group',role:'مدير مبيعات (فريق التأسيس)',period:'سبتمبر 2026 – نوفمبر 2026',sector:'منظفات ومستحضرات تجميل (B2B)',responsibilities:['ساهمت في تأسيس العملية التجارية لشركة جملة جديدة.','عملت كمندوب المبيعات الوحيد بجانب فريق تسويق هاتفي من شخصين.','أجريت زيارات ميدانية منتظمة لتعريف التجار بالعلامة.','سجلت حسابات التجزئة على تطبيق الطلبات الخاص بالشركة.']},
    {company:'Packtec Egypt',role:'مندوب مبيعات',period:'2024 – 2026',sector:'حلول التغليف',responsibilities:['سوّقت الأكياس الصديقة للبيئة (غير منسوجة وورقية) لعملاء التجزئة وقطاع الأغذية.','أدرت حسابات العملاء وحللت مشكلات الخدمة.','تابعت دورة الإنتاج من الدفعة المقدمة حتى التسليم.']},
    {company:'Address Investments',role:'وكيل مبيعات',period:'2021 – 2022',sector:'عقارات',responsibilities:['سوّقت مشاريع المطورين العقاريين للمشترين والمستثمرين المحتملين.','رافقت العملاء في شراء العقارات السكنية والتجارية.','أعددت تقارير اتجاهات السوق لدعم قرارات العملاء واستراتيجية المبيعات.']},
    {company:'Mr. Tailor for Clothing Repair',role:'مدير فرع',period:'2019 – 2020',sector:'إدارة العمليات والتجزئة',responsibilities:['أدرت العمليات اليومية للفرع وجداول الموظفين.','تابعت الأداء وأعددت التقارير.','نسّقت بين موظفي الفرع وإدارة الشركة.','حللت شكاوى العملاء.']},
    {company:'El Rwad High Services',role:'محصّل',period:'2017 – 2018',sector:'التحصيل والعمليات المالية للشركات',responsibilities:['حصّلت مستحقات الشركة المتأخرة.','نفّذت المعاملات البنكية المرتبطة.','أصدرت فواتير لعملاء من الشركات والبنوك.','تابعت حتى اكتمال التحصيل.']},
    {company:'International for Commerce and Engineering',role:'مندوب مبيعات',period:'2015 – 2016',sector:'معدات تجارية وهندسية',responsibilities:['أعددت قوائم الأسعار والعروض التجارية.','طورت أسواقًا مستهدفة جديدة.','وسّعت قاعدة العملاء.','نسّقت جداول تسليم المعدات.']}
  ],
  education:[{degree:'بكالوريوس نظم المعلومات الإدارية',institution:'الأكاديمية الحديثة بالمعادي',graduationYear:'2017'}],
  skillCategories:[
    {name:'المبيعات والإدارة',skills:['مبيعات B2B','مبيعات ميدانية','إدارة الحسابات','تسجيل تجار التجزئة','التفاوض وإغلاق الصفقات','قيادة الفريق']},
    {name:'البيانات والتحليلات',skills:['Excel وGoogle Sheets (جداول محورية، لوحات متابعة)','Python (Pandas وMatplotlib وSeaborn)','تقارير المبيعات']},
    {name:'الأدوات والأتمتة',skills:['تصميم CRM','أدوات الذكاء الاصطناعي لأتمتة العمل','MS Office','Google Workspace']}
  ],
  contact:{ headline:'تحتاج تنفيذ مبيعات مدعومًا بأنظمة CRM والبيانات؟',
    subtext:'متاح لوظائف عن بُعد أو عالية التأثير في عمليات المبيعات وإدارة CRM وتحليل بيانات المبيعات.',
    email:'a.elbitaarr@gmail.com', phone:'+20 114 763 3600', whatsapp:'https://wa.me/201147633600', linkedin:'https://www.linkedin.com/in/ahmed-elbitarr-b944bb232' }
};
const DATA = {en:D, ar:A};
const UI = {
  en:{ skip:'Skip to content', nav:{home:'Home',about:'About',projects:'Projects',experience:'Experience',skills:'Skills',contact:'Contact'},
    hire:'Hire me', viewWork:'View my work', touch:'Get in touch', pdf:'Save CV as PDF',
    explore:'Explore', exploreT:'Where would you like to <span class="grad-text">start?</span>',
    back:'← Home', aboutE:'About', aboutT:'Sales execution, <span class="grad-text">backed by systems.</span>',
    projE:'Selected work', projT:'Projects &amp; case studies', projLead:'Tools, reports and launches that connect field sales with CRM and data. Tap a card for details.',
    expE:'Career', expT:'Professional journey', expLead:'B2B sales, retail, real estate and operations.',
    skillE:'Expertise', skillT:'Skills &amp; tools', contactE:'Contact', copyLbl:'Or copy my email:',
    emailBtn:'Email me', wa:'WhatsApp', li:'LinkedIn', mail:'Email', caseStudy:'Case study', highlights:'Highlights', toolsH:'Tools &amp; skills',
    prev:'← Previous', next:'Next →', arr:'→', copied:'Email copied ✓', footer:'Cairo, Egypt',
    tiles:{about:'Who I am, my background and what I bring to a sales team.',projects:'CRM tools, dashboards and launches, with case-study details.',experience:'B2B sales, retail, real estate and operations roles.',skills:'Sales, data analytics, CRM design and automation tools.',contact:'Open to remote Sales Ops, CRM and data roles. Let’s talk.'},
    facts:['Location','Education','Focus','Availability'], factVals:['Cairo, Egypt',null,null,'Remote / high-impact roles'],
    counters:['Years in B2B & field sales','Companies across retail, real estate, packaging and consumer goods','Case studies: CRM, dashboards, market plan, wholesale launch'],
    langBtn:'العربية', langAria:'التبديل إلى العربية', theme:'Toggle dark / light mode', menu:'Menu', close:'Close',
    titles:{home:'Ahmed Elbitarr — B2B Sales, CRM & Sales Analytics',about:'About — Ahmed Elbitarr',projects:'Projects — Ahmed Elbitarr',experience:'Experience — Ahmed Elbitarr',skills:'Skills — Ahmed Elbitarr',contact:'Contact — Ahmed Elbitarr'},
    metaDesc:'Ahmed Elbitarr — B2B sales professional building CRM workflows and sales data reporting. Open to remote Sales Ops, CRM and Data roles.' },
  ar:{ skip:'انتقل إلى المحتوى', nav:{home:'الرئيسية',about:'نبذة',projects:'المشاريع',experience:'الخبرات',skills:'المهارات',contact:'تواصل'},
    hire:'وظّفني', viewWork:'أعمالي', touch:'تواصل معي', pdf:'حفظ السيرة الذاتية PDF',
    explore:'استكشف', exploreT:'من أين تحب أن <span class="grad-text">تبدأ؟</span>',
    back:'الرئيسية →', aboutE:'نبذة', aboutT:'تنفيذ مبيعات، <span class="grad-text">تدعمه أنظمة.</span>',
    projE:'أعمال مختارة', projT:'المشاريع ودراسات الحالة', projLead:'أدوات وتقارير وإطلاقات تربط المبيعات الميدانية بالـ CRM والبيانات. اضغط على أي بطاقة للتفاصيل.',
    expE:'المسيرة', expT:'رحلتي المهنية', expLead:'مبيعات B2B والتجزئة والعقارات والعمليات.',
    skillE:'الخبرات', skillT:'المهارات والأدوات', contactE:'تواصل', copyLbl:'أو انسخ بريدي:',
    emailBtn:'راسلني', wa:'واتساب', li:'LinkedIn', mail:'البريد', caseStudy:'دراسة الحالة', highlights:'أبرز النقاط', toolsH:'الأدوات والمهارات',
    prev:'→ السابق', next:'التالي ←', arr:'←', copied:'تم نسخ البريد ✓', footer:'القاهرة، مصر',
    tiles:{about:'من أنا وخلفيتي وما أضيفه لفريق المبيعات.',projects:'أدوات CRM ولوحات متابعة وإطلاقات مع تفاصيل دراسة الحالة.',experience:'مبيعات B2B والتجزئة والعقارات والعمليات.',skills:'المبيعات وتحليل البيانات وتصميم CRM وأدوات الأتمتة.',contact:'متاح لوظائف عمليات المبيعات وCRM والبيانات عن بُعد. لنتحدث.'},
    facts:['الموقع','التعليم','التخصص','الإتاحة'], factVals:['القاهرة، مصر','بكالوريوس نظم المعلومات الإدارية',null,'عن بُعد / فرص عالية التأثير'],
    counters:['سنوات في مبيعات B2B والمبيعات الميدانية','شركات في التجزئة والعقارات والتغليف والسلع الاستهلاكية','دراسات حالة: CRM ولوحات متابعة وخطة سوق وإطلاق جملة'],
    langBtn:'EN', langAria:'Switch to English', theme:'التبديل بين الوضع الداكن والفاتح', menu:'القائمة', close:'إغلاق',
    titles:{home:'أحمد البيطار — مبيعات B2B وCRM وتحليلات المبيعات',about:'نبذة — أحمد البيطار',projects:'المشاريع — أحمد البيطار',experience:'الخبرات — أحمد البيطار',skills:'المهارات — أحمد البيطار',contact:'تواصل — أحمد البيطار'},
    metaDesc:'أحمد البيطار — محترف مبيعات B2B يبني مسارات CRM وتقارير بيانات المبيعات. متاح لوظائف عن بُعد في عمليات المبيعات وCRM والبيانات.' }
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chips = a => a.map(t => `<span class="chip">${esc(t)}</span>`).join('');
const MAILSVG = '<svg viewBox="0 0 24 24" style="stroke:currentColor;fill:none;stroke-width:2;width:16px;height:16px"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const ORDER = ['home','about','projects','experience','skills','contact'];
const href = r => r === 'home' ? '#/' : '#/' + r;

let L = 'en';
try { const s = localStorage.getItem('lang'); if (s === 'ar' || s === 'en') L = s; } catch(e){}
const X = () => DATA[L], T = () => UI[L];

const dlg = $('#dlg'), root = document.documentElement, toast = $('#toast');
const fmt = n => n.toLocaleString('en-US');
function count(el){
  const end = +el.dataset.n, f = el.dataset.fmt === '1', t0 = performance.now(), dur = 1600;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = f ? fmt(end) : end; return; }
  (function tick(t){ const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
    el.textContent = f ? fmt(v) : v; if (p < 1) requestAnimationFrame(tick); })(t0);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(count);
}), { threshold: .12 });

/* ---- render (runs again on every language switch) ---- */
function build(){
  const d = X(), t = T(), C = d.contact;
  root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.querySelector('meta[name=description]').content = t.metaDesc;
  document.querySelectorAll('[data-k]').forEach(el => { const v = t[el.dataset.k]; if (v != null) el.innerHTML = v; });
  $('#links').innerHTML = ORDER.map(r => `<a href="${href(r)}" data-r="${r}">${t.nav[r]}</a>`).join('');
  $('#lang').textContent = t.langBtn; $('#lang').setAttribute('aria-label', t.langAria);
  $('#theme').setAttribute('aria-label', t.theme); $('#theme').title = t.theme; $('#burger').setAttribute('aria-label', t.menu);

  $('#logoTxt').textContent = d.header.name;
  $('#status').innerHTML = `<span class="pulse"></span>${esc(d.hero.status)}`;
  $('#name').innerHTML = d.header.name.split(' ').map((w,i)=> i ? `<span class="grad-text">${esc(w)}</span>` : esc(w)).join('<br>');
  $('#words').innerHTML = d.hero.keywords.map(k=>`<span>${esc(k)}</span>`).join('');
  $('#tagline').textContent = d.header.tagline;
  $('#loc').textContent = d.hero.locationEducation;
  $('#summary').textContent = d.hero.summary;
  $('#yr').textContent = new Date().getFullYear();
  $('#fcopy').textContent = `${d.header.name} · ${t.footer}`;


  const eduShort = L === 'en' ? d.education[0].degree.replace("Bachelor's Degree in ","BA, ") : t.factVals[1];
  const vals = [t.factVals[0], eduShort, d.header.specialties.join(' · '), t.factVals[3]];
  $('#facts').innerHTML = '<div class="mono" aria-hidden="true" style="border:0;padding:0">AE</div>' + t.facts.map((a,i)=>`<div><span>${esc(a)}</span><b>${esc(vals[i])}</b></div>`).join('');
  $('#hl').innerHTML = d.hero.metrics.map((m,i)=>`<div class="card glass rv" style="--d:${.08*i}s"><div class="ico">${i+1}</div><h3>${esc(m.value)}</h3><p>${esc(m.label)}</p></div>`).join('');

  $('#projGrid').innerHTML = d.projects.map((p,i)=>`
    <button class="card glass proj rv" style="--d:${.08*(i%2)}s" data-i="${i}" aria-haspopup="dialog">
      <div class="top"><span class="num grad-text">${esc(p.number)}</span><span class="cat">${esc(p.category)}</span></div>
      <h3>${esc(p.title)}</h3><div class="role">${esc(p.role)}</div>
      <p style="color:var(--muted);font-size:14.5px">${esc(p.description)}</p>
      <div class="chips">${chips(p.tools.slice(0,4))}</div>
      <span class="more">${t.caseStudy} <i>${t.arr}</i></span>
    </button>`).join('');

  $('#tl').innerHTML = d.experience.map((j,i)=>`
    <article class="job glass rv ${i===0?'open':''}">
      <button aria-expanded="${i===0}" aria-controls="jb${i}">
        <div><h3>${esc(j.role)} · <span class="co">${esc(j.company)}</span></h3><div class="sec">${esc(j.sector)}</div></div>
        <div class="right"><span class="period">${esc(j.period)}</span><svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></div>
      </button>
      <div class="body" id="jb${i}"><div><ul>${j.responsibilities.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div></div>
    </article>`).join('');

  $('#skillGrid').innerHTML = d.skillCategories.map((c,i)=>`<div class="card glass rv" style="--d:${.08*i}s"><h3>${esc(c.name)}</h3><div class="chips">${chips(c.skills)}</div></div>`).join('');
  $('#edu').innerHTML = d.education.map(e=>`<div><b>${esc(e.degree)}</b><span>${esc(e.institution)}</span></div><span class="period">${esc(e.graduationYear)}</span>`).join('');

  $('#cHead').textContent = C.headline; $('#cSub').textContent = C.subtext;
  $('#cBtns').innerHTML = `
    <a class="btn primary" href="mailto:${esc(C.email)}">${MAILSVG} ${t.emailBtn}</a>
    <a class="btn ghost" href="${esc(C.whatsapp)}" target="_blank" rel="noopener">${t.wa}</a>
    <a class="btn ghost" href="${esc(C.linkedin)}" target="_blank" rel="noopener">${t.li}</a>
    <a class="btn ghost" href="tel:${esc(C.phone.replace(/\s/g,''))}"><bdi dir="ltr">${esc(C.phone)}</bdi></a>`;
  $('#copyMail').textContent = C.email;
  $('#flinks').innerHTML = `<a href="mailto:${esc(C.email)}">${t.mail}</a><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">${t.li}</a><a href="${esc(C.whatsapp)}" target="_blank" rel="noopener">${t.wa}</a>`;

  $('#tiles').innerHTML = ORDER.slice(1).map((r,i)=>`<a class="card glass tile rv" style="--d:${.07*i}s" href="${href(r)}"><span class="n grad-text">0${i+1}</span><h3>${t.nav[r]}</h3><p>${t.tiles[r]}</p><span class="more">${L==='ar'?'افتح':'Open'} <i>${t.arr}</i></span></a>`).join('');
  document.querySelectorAll('.pager').forEach(el => {
    const i = ORDER.indexOf(el.dataset.page), prev = ORDER[i-1], next = ORDER[i+1];
    el.innerHTML = `<a class="glass" href="${href(prev)}"><small>${t.prev}</small><b>${t.nav[prev]}</b></a>` +
      (next ? `<a class="glass nx" href="${href(next)}"><small>${t.next}</small><b>${t.nav[next]}</b></a>` : '');
  });
  document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
}

/* ---- router ---- */
const views = [...document.querySelectorAll('.view')];
function route(keepScroll){
  let r = location.hash.replace(/^#\/?/, '') || 'home';
  if (!ORDER.includes(r)) r = 'home';
  views.forEach(v => v.hidden = v.dataset.route !== r);
  document.querySelectorAll('#links a').forEach(a => a.classList.toggle('active', a.dataset.r === r));
  document.title = T().titles[r];
  if (dlg.open) dlg.close();
  if (keepScroll !== true) scrollTo(0, 0);
}

/* ---- interactions ---- */
$('#theme').onclick = () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t;
  try { localStorage.setItem('theme', t) } catch(e){}
  document.querySelector('meta[name=theme-color]').content = t === 'dark' ? '#080d0b' : '#f4f7f5';
};
$('#lang').onclick = () => {
  L = L === 'en' ? 'ar' : 'en';
  try { localStorage.setItem('lang', L) } catch(e){}
  build(); route(true); onScroll();
};

/* ---- CV (always English, plain text) ---- */
function buildCV(){
  const d = D, c = d.contact;
  const li = c.linkedin.replace(/^https?:\/\/(www\.)?/,'');
  $('#cvPrint').innerHTML = `
    <h1>${esc(d.header.name)}</h1>
    <div class="hd">${esc(d.header.specialties.join(' | '))}</div>
    <div class="ct">${esc('Cairo, Egypt')} | ${esc(c.email)} | ${esc(c.phone)} | ${esc(li)}</div>
    <h2>Professional Summary</h2><p>${esc(d.hero.summary)}</p>
    <h2>Core Skills</h2>${d.skillCategories.map(k=>`<p class="sk"><b>${esc(k.name)}:</b> ${esc(k.skills.join(', '))}</p>`).join('')}
    <h2>Professional Experience</h2>${d.experience.map(j=>`<div class="item"><div class="row"><b>${esc(j.role)}, ${esc(j.company)}</b><span>${esc(j.period)}</span></div><div class="sec">${esc(j.sector)}</div><ul>${j.responsibilities.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>`).join('')}
    <h2>Selected Projects</h2>${d.projects.map(p=>`<div class="item"><p><b>${esc(p.title)}</b> – ${esc(p.role)}</p><ul><li>${esc(p.description)}</li><li>Tools: ${esc(p.tools.join(', '))}</li></ul></div>`).join('')}
    <h2>Education</h2>${d.education.map(e=>`<p><b>${esc(e.degree)}</b>, ${esc(e.institution)}, ${esc(e.graduationYear)}</p>`).join('')}`;
}
let _title = document.title;
addEventListener('beforeprint', () => { buildCV(); _title = document.title; document.title = 'Ahmed Elbitarr - CV'; });
addEventListener('afterprint', () => { document.title = _title; });
$('#pdfBtn').onclick = () => print();
const links = $('#links'), burger = $('#burger');
burger.onclick = () => burger.setAttribute('aria-expanded', links.classList.toggle('open'));
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded','false'); } });

$('#tl').addEventListener('click', e => {
  const b = e.target.closest('.job>button'); if (!b) return;
  const open = b.parentElement.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
});

$('#projGrid').addEventListener('click', e => {
  const c = e.target.closest('.proj'); if (!c) return;
  const p = X().projects[+c.dataset.i], t = T();
  $('#dlgBody').innerHTML = `
    <button class="icon-btn x" aria-label="${t.close}" onclick="dlg.close()"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="cat">${esc(p.category)} · ${esc(p.number)}</div>
    <h3>${esc(p.title)}</h3><div class="role">${esc(p.role)}</div>
    <p>${esc(p.fullDescription)}</p>
    <div class="mstats">${p.stats.map(s=>`<div><b class="grad-text">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}</div>
    <h4>${t.highlights}</h4><ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
    <h4>${t.toolsH}</h4><div class="chips">${chips(p.tools)}</div>`;
  dlg.showModal();
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
});

$('#copyMail').onclick = async () => {
  const mail = X().contact.email;
  try { await navigator.clipboard.writeText(mail); toast.textContent = T().copied; }
  catch(e){ toast.textContent = mail; }
  toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'), 2000);
};

const bar = $('#progress');
function onScroll(){ const h = document.documentElement, m = h.scrollHeight - h.clientHeight; bar.style.width = (m > 0 ? h.scrollTop / m * 100 : 0) + '%'; }
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', () => { route(); onScroll(); });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
build(); route(); onScroll();
