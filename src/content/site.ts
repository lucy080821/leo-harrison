import type { L10n } from "@/lib/i18n";

export const owner = {
  name: "Tạ Hoàng Anh Tuấn",
  nick: "Leo",
  email: "tahoanganhtuan1996@gmail.com",
  workEmail: "leo.harrison@cerno.cloud",
  phone: "+84869603164",
  phoneDisplay: "+84 869 603 164",
  github: "https://github.com/lucy080821",
  facebook: "https://www.facebook.com/profile.php?id=61575890257643",
};

export const nav: { href: string; label: L10n }[] = [
  { href: "projects", label: { vi: "Dự án", en: "Projects" } },
  { href: "learning", label: { vi: "Học cùng Leo", en: "Learn with Leo" } },
  { href: "about", label: { vi: "Giới thiệu", en: "About" } },
];

/** Câu dưới tên ở thanh menu: lời bài "Audition (The Fools Who Dream)" trong phim La La Land. */
export const headerQuote: L10n = {
  vi: "Một chút điên rồ là chìa khóa để ta thấy những sắc màu mới",
  en: "A bit of madness is key to give us new colors to see",
};

/** Thanh menu trên cùng. "hash" = cuộn tới mục trên trang chủ; "page" = sang trang riêng. */
export const headerNav: { id: string; kind: "hash" | "page"; target: string; label: L10n }[] = [
  { id: "about", kind: "hash", target: "about", label: { vi: "Giới thiệu", en: "About" } },
  { id: "experience", kind: "hash", target: "experience", label: { vi: "Kinh nghiệm", en: "Experience" } },
  { id: "skills", kind: "hash", target: "skills", label: { vi: "Kỹ năng", en: "Skills" } },
  { id: "projects", kind: "hash", target: "projects", label: { vi: "Dự án", en: "Projects" } },
  { id: "learning", kind: "hash", target: "learning", label: { vi: "Học cùng Leo", en: "Learn with Leo" } },
  { id: "contact", kind: "hash", target: "contact", label: { vi: "Liên hệ", en: "Contact" } },
];

/** Câu mở đầu: tiếng Việt và tiếng Anh, gõ lần lượt trên trang chủ. */
export const heroLine: L10n = {
  vi: "Mình làm công cụ để việc học và dữ liệu dễ hiểu hơn.",
  en: "I build tools that make learning and data easier to understand.",
};

export type Project = {
  id: string;
  name: string;
  url: string;
  host: string;
  logo?: string;
  shot?: string;
  /** Liên kết phụ cạnh nút chính (blog, game...). */
  links?: { label: L10n; url: string }[];
  /** Kênh nội dung: hiện danh sách kênh thay cho ảnh chụp màn hình. */
  channels?: { name: string; handle: string; url: string }[];
  /** Số liệu kênh (số công khai trên trang kênh YouTube), kèm ngày lấy số liệu. */
  channelStats?: { asOf: string; items: { n: L10n; label: L10n }[] };
  tagline: L10n;
  summary: L10n;
  points: L10n[];
};

export const projects: Project[] = [
  {
    id: "lucytutor",
    name: "Lucy Tutor",
    url: "https://lucytutor.online/",
    host: "lucytutor.online",
    logo: "/projects/lucytutor.jpg",
    shot: "/projects/lucytutor-d.jpg",
    tagline: { vi: "Học và luyện thi tiếng Anh cùng AI", en: "Learn English and prepare for exams with AI" },
    summary: {
      vi: "Nền tảng cho cả học viên và giáo viên. Học viên làm bài kiểm tra trình độ, luyện bốn kỹ năng và được AI chấm Writing; trang còn có blog chia sẻ cách học và các trò chơi để học mà chơi. Giáo viên quản lý lớp, điểm danh và học phí trong cùng một nơi.",
      en: "A platform for both students and teachers. Students take a level test, practise all four skills and get Writing graded by AI; the site also has a blog on how to study and games that make learning feel like play. Teachers manage classes, attendance and tuition in one place.",
    },
    links: [
      { label: { vi: "Bài viết", en: "Blog" }, url: "https://lucytutor.online/blog" },
      { label: { vi: "Trò chơi học tiếng Anh", en: "English games" }, url: "https://lucytutor.online/game-hoc-tieng-anh" },
    ],
    points: [
      { vi: "Kiểm tra trình độ từ A1 đến C1", en: "Level test from A1 to C1" },
      { vi: "Bảng 44 âm IPA và luyện phát âm với AI", en: "A 44-sound IPA chart and pronunciation practice with AI" },
      { vi: "Đề THPT Quốc gia và IELTS Cambridge", en: "National high-school exam and IELTS Cambridge papers" },
      {
        vi: "Bài viết: mẹo luyện thi, phát âm, ngữ pháp và phương pháp tự học từ giáo viên",
        en: "Blog: exam tips, pronunciation, grammar and self-study methods from teachers",
      },
      {
        vi: "Trò chơi: Qilin Run (chạy và vượt cổng bằng cách trả lời câu hỏi), Nông Trại Qilin (cây chín theo lịch ôn lặp lại ngắt quãng) và bộ trò chơi cho học sinh lớp 3",
        en: "Games: Qilin Run (run and clear gates by answering questions), Qilin Farm (plants ripen on a spaced-repetition schedule) and a set of games for grade 3",
      },
    ],
  },
  {
    id: "cerno",
    name: "Cerno",
    url: "https://cerno.cloud/",
    host: "cerno.cloud",
    logo: "/projects/cerno.svg",
    shot: "/projects/cerno-d.jpg",
    tagline: { vi: "Kho media có AI: sửa video, viết caption, đăng bài", en: "An AI media library: edit video, write captions, publish" },
    summary: {
      vi: "Tải video và ảnh lên một thư viện có thẻ và tìm kiếm, để AI nghe lời thoại và xem hình rồi gợi ý caption, sửa nhanh ngay trên trình duyệt, sau đó đăng hoặc hẹn giờ lên nhiều nền tảng. Mọi thứ bắt đầu từ thư viện của bạn, không cần cài đặt.",
      en: "Upload videos and photos once to a library with tags and search. AI listens to the speech and looks at the frames to suggest captions, you edit quickly in the browser, then publish or schedule to several platforms. It all starts from your library, with nothing to install.",
    },
    points: [
      { vi: "Thư viện video và ảnh có thẻ, bộ lọc và tìm kiếm; video tới 1 GB", en: "Video and photo library with tags, filters and search; videos up to 1 GB" },
      { vi: "AI nghe lời thoại, xem hình để viết caption riêng cho từng nền tảng", en: "AI listens to the speech and looks at the frames to write a caption for each platform" },
      { vi: "Sửa nhanh: cắt, ghép, xoá khoảng lặng, thêm chữ, B-roll và phụ đề tự động; video gốc luôn được giữ nguyên", en: "Quick editing: trim, join, remove silences, add text, B-roll and automatic subtitles; the original video is always kept" },
      { vi: "Đăng hoặc hẹn giờ theo giờ Việt Nam lên Facebook, YouTube, LinkedIn, TikTok và Instagram", en: "Publish or schedule (Vietnam time) to Facebook, YouTube, LinkedIn, TikTok and Instagram" },
      { vi: "Tách video dài thành nhiều Short bằng AI (gói Trả phí)", en: "Split a long video into several Shorts with AI (paid plan)" },
    ],
  },
  {
    id: "tienganhkhongkho",
    name: "Tiếng Anh Không Khó",
    url: "https://www.youtube.com/@tienganhkhongkho-e2e",
    host: "YouTube, TikTok",
    logo: "/projects/tienganhkhongkho.png",
    channelStats: {
      asOf: "24/12/2026",
      items: [
        { n: { vi: "139", en: "139" }, label: { vi: "người đăng ký YouTube", en: "YouTube subscribers" } },
        { n: { vi: "38.060", en: "38,060" }, label: { vi: "tổng lượt xem", en: "total views" } },
        { n: { vi: "73", en: "73" }, label: { vi: "video trên kênh", en: "videos on the channel" } },
      ],
    },
    tagline: { vi: "Kênh chia sẻ tiếng Anh trên YouTube và TikTok", en: "An English-learning channel on YouTube and TikTok" },
    summary: {
      vi: "Kênh nội dung về học tiếng Anh, với cái tên nói lên mục tiêu: làm cho tiếng Anh bớt nặng nề và dễ tiếp cận hơn.",
      en: "A content channel about learning English, named for its goal: to make English feel lighter and easier to approach.",
    },
    points: [
      { vi: "Có mặt trên YouTube và TikTok", en: "On both YouTube and TikTok" },
      { vi: "Chủ đề nổi bật: cách luyện viết tiếng Anh", en: "Top topic: how to practise English writing" },
    ],
    channels: [
      { name: "YouTube", handle: "@tienganhkhongkho-e2e", url: "https://www.youtube.com/@tienganhkhongkho-e2e" },
      { name: "TikTok", handle: "@tienganhkhongkho7", url: "https://www.tiktok.com/@tienganhkhongkho7" },
    ],
  },
];

export type Job = {
  company: string;
  role: L10n;
  from: string;
  to: L10n;
  about?: L10n;
  points: L10n[];
};

/** Kinh nghiệm làm việc, mới nhất trước. Nguồn: CV và thông tin do chủ trang cung cấp. */
export const experience: Job[] = [
  {
    company: "Vinasoy",
    role: { vi: "Giám sát bán hàng", en: "Sales Supervisor" },
    from: "08/2026",
    to: { vi: "nay", en: "present" },
    points: [
      { vi: "Giám sát đội ngũ và kết quả kinh doanh tại điểm bán, đảm bảo chỉ tiêu doanh số.", en: "Supervise the team and sales results at the point of sale, making sure sales targets are met." },
      { vi: "Dùng số liệu bán hàng để theo dõi, báo cáo và đề xuất cải tiến vận hành.", en: "Use sales data to monitor, report and suggest operational improvements." },
    ],
  },
  {
    company: "Freelance",
    role: { vi: "Giáo viên & gia sư tiếng Anh tự do", en: "English Teacher & Tutor" },
    from: "2022",
    to: { vi: "nay", en: "present" },
    points: [
      { vi: "Soạn bài và xây dựng giáo án cho từng nhóm học viên.", en: "Prepared lessons and built lesson plans for each learner group." },
      { vi: "Dạy chuyên về ngữ âm và ngữ pháp cho học sinh từ lớp 1 đến lớp 12.", en: "Taught pronunciation and grammar to students from grade 1 to grade 12." },
      { vi: "Dạy tiếng Anh giao tiếp cho người đi làm.", en: "Taught conversational English to working professionals." },
    ],
  },
  {
    company: "DMC Global",
    role: { vi: "Nhân viên kinh doanh quốc tế", en: "International Sales Representative" },
    from: "04/2026",
    to: { vi: "07/2026", en: "07/2026" },
    about: {
      vi: "Công ty cổ phần xuất nhập khẩu chuyên về dầu gốc.",
      en: "An import–export joint-stock company specialising in base oil.",
    },
    points: [
      { vi: "Làm việc với khách hàng và đối tác quốc tế trong mảng xuất nhập khẩu dầu gốc, bằng tiếng Anh.", en: "Worked with international customers and partners in base-oil import–export, in English." },
    ],
  },
  {
    company: "Vinasoy",
    role: { vi: "Giám sát bán hàng kênh MT", en: "Sales Supervisor, Modern Trade" },
    from: "08/2022",
    to: { vi: "08/2025", en: "08/2025" },
    points: [
      { vi: "Chịu trách nhiệm KPI doanh số tại các hệ thống siêu thị lớn (WinMart, Co.op Mart, AEON…).", en: "Owned sales KPIs at major supermarket chains (WinMart, Co.op Mart, AEON…)." },
      { vi: "Tuyển dụng, đào tạo và giám sát đội PG/PB về kỹ năng bán hàng và diện mạo.", en: "Recruited, trained and supervised PG/PB staff on selling skills and presentation." },
      { vi: "Quản lý tồn kho (FIFO/FEFO), trưng bày theo chuẩn Planogram và POSM.", en: "Managed stock (FIFO/FEFO) and displays to Planogram and POSM standards." },
      { vi: "Phối hợp với quản lý ngành hàng triển khai khuyến mãi và báo cáo phân tích thị trường định kỳ.", en: "Worked with category managers on promotions and regular market-analysis reports." },
    ],
  },
  {
    company: "Vinasoy",
    role: { vi: "Nhân viên bán hàng kênh MT", en: "Sales Representative, Modern Trade" },
    from: "08/2016",
    to: { vi: "07/2022", en: "07/2022" },
    points: [
      { vi: "Tư vấn, thuyết phục khách hàng và đảm bảo chỉ tiêu doanh số cá nhân.", en: "Advised and persuaded customers and met personal sales targets." },
      { vi: "Trưng bày hàng hoá theo Planogram, quản lý tồn kho và hạn dùng (FIFO/FEFO).", en: "Merchandised to Planogram and managed stock and expiry dates (FIFO/FEFO)." },
      { vi: "Phối hợp khuyến mãi, sampling và báo cáo định kỳ về doanh số, phản hồi khách hàng.", en: "Ran promotions and sampling and reported regularly on sales and customer feedback." },
    ],
  },
  {
    company: "Nutifood",
    role: { vi: "Nhân viên bán hàng kênh MT", en: "Sales Representative, Modern Trade" },
    from: "08/2014",
    to: { vi: "07/2016", en: "07/2016" },
    points: [
      { vi: "Tư vấn khách hàng, đảm bảo chỉ tiêu doanh số cá nhân và trưng bày theo Planogram.", en: "Advised customers, met personal sales targets and merchandised to Planogram." },
      { vi: "Quản lý tồn kho, hạn dùng và phối hợp khuyến mãi, sampling.", en: "Managed stock and expiry dates and supported promotions and sampling." },
    ],
  },
];

export const skillGroups: { name: L10n; items: L10n[] }[] = [
  {
    name: { vi: "Phân tích dữ liệu", en: "Data analysis" },
    items: [
      { vi: "SQL", en: "SQL" },
      { vi: "Python (Pandas, Matplotlib, Seaborn)", en: "Python (Pandas, Matplotlib, Seaborn)" },
      { vi: "Power BI", en: "Power BI" },
      { vi: "Làm sạch dữ liệu", en: "Data cleaning" },
      { vi: "Trực quan hóa dữ liệu", en: "Data visualization" },
    ],
  },
  {
    name: { vi: "Văn phòng", en: "Office" },
    items: [
      { vi: "Microsoft Excel", en: "Microsoft Excel" },
      { vi: "Microsoft PowerPoint", en: "Microsoft PowerPoint" },
      { vi: "Microsoft Word", en: "Microsoft Word" },
    ],
  },
  {
    name: { vi: "Kinh doanh", en: "Sales" },
    items: [
      { vi: "Kênh siêu thị (MT)", en: "Modern Trade" },
      { vi: "Chỉ tiêu doanh số (KPI)", en: "Sales KPIs" },
      { vi: "Trưng bày Planogram / POSM", en: "Planogram / POSM merchandising" },
      { vi: "Quản lý tồn kho FIFO / FEFO", en: "FIFO / FEFO stock control" },
      { vi: "Đào tạo đội ngũ", en: "Team training" },
    ],
  },
  {
    name: { vi: "Ngôn ngữ", en: "Languages" },
    items: [
      { vi: "Tiếng Anh", en: "English" },
      { vi: "Tiếng Việt", en: "Vietnamese" },
    ],
  },
];
export const skills: L10n[] = skillGroups.flatMap((g) => g.items);

export type Certificate = {
  name: string;
  issuer: L10n;
  date: L10n;
  image: string;
  verifyUrl?: string;
  summary: L10n;
  points: L10n[];
};

/** Chứng chỉ, mới nhất trước. Nội dung lấy từ chính văn bản trên chứng chỉ. */
export const certificates: Certificate[] = [
  {
    name: "Google Data Analytics",
    issuer: { vi: "Chứng chỉ chuyên môn của Google trên Coursera", en: "Google Professional Certificate on Coursera" },
    date: { vi: "22/12/2026", en: "Dec 22, 2026" },
    image: "/certificates/google-data-analytics.jpg",
    verifyUrl: "https://coursera.org/verify/professional-cert/DRJGQPK8RBHM",
    summary: {
      vi: "Chương trình gồm 9 khóa học do Google xây dựng, có bài đánh giá thực hành, chuẩn bị cho các vị trí phân tích dữ liệu ở mức khởi đầu.",
      en: "A nine-course program developed by Google, with hands-on, practice-based assessments, preparing learners for introductory-level data analytics roles.",
    },
    points: [
      { vi: "Quy trình dữ liệu trọn vẹn: đặt câu hỏi, chuẩn bị, làm sạch, phân tích và chia sẻ kết quả", en: "The full data process: ask, prepare, clean, analyze and share" },
      { vi: "Công cụ: bảng tính, SQL, Tableau và Python", en: "Tools: spreadsheets, SQL, Tableau and Python" },
      { vi: "Hoàn thành dự án cuối khóa: một nghiên cứu tình huống", en: "Completed the capstone project: a case study" },
    ],
  },
  {
    name: "TESOL",
    issuer: { vi: "Chứng chỉ của Madison School of Professional Development", en: "Certificate from Madison School of Professional Development" },
    date: { vi: "21/01/2022", en: "Jan 21, 2022" },
    image: "/certificates/tesol.jpg",
    summary: {
      vi: "Teaching English to Speakers of Other Languages: chứng chỉ giảng dạy tiếng Anh cho người nói ngôn ngữ khác.",
      en: "Teaching English to Speakers of Other Languages: a certificate in teaching English to people whose first language is not English.",
    },
    points: [
      { vi: "Chuyên môn: giảng dạy tiếng Anh như một ngoại ngữ hoặc ngôn ngữ thứ hai", en: "Focus: teaching English as a foreign or second language" },
      { vi: "Đạt đầy đủ yêu cầu của chương trình do trường đề ra", en: "Met all the requirements set by the school" },
    ],
  },
];

export const t = {
  hello: { vi: "Xin chào, mình là", en: "Hi, I'm" } as L10n,
  heroSub: {
    vi: "Mình làm Lucy Tutor (học và luyện thi tiếng Anh cùng AI), Cerno (kho media có AI: sửa video, viết caption, đăng bài) và Learn With Leo (khóa học lập trình song ngữ, có bài tập tự chấm). Mình cũng làm kênh Tiếng Anh Không Khó trên YouTube và TikTok.",
    en: "I build Lucy Tutor (learn English and prepare for exams with AI), Cerno (an AI media library: edit video, write captions, publish) and Learn With Leo (a bilingual programming course with auto-checked exercises). I also run the Tiếng Anh Không Khó channel on YouTube and TikTok.",
  } as L10n,
  seeProjects: { vi: "Xem các dự án", en: "See my projects" } as L10n,
  startLearning: { vi: "Học lập trình", en: "Learn to code" } as L10n,
  projectsTitle: { vi: "Dự án", en: "Projects" } as L10n,
  projectsIntro: {
    vi: "Những sản phẩm và kênh mình đang làm.",
    en: "The products and channels I'm working on.",
  } as L10n,
  openProduct: { vi: "Mở", en: "Open" } as L10n,
  learningTitle: { vi: "Học cùng Leo", en: "Learn with Leo" } as L10n,
  learningIntro: {
    vi: "Những gì mình học rồi viết lại thành bài, song ngữ và có bài tập để bạn tự thử.",
    en: "What I learn, written up as lessons in two languages, with exercises you can try yourself.",
  } as L10n,
  programming: { vi: "Lập trình", en: "Programming" } as L10n,
  programmingDesc: {
    vi: "Learn With Leo: HTML, CSS, JavaScript, React, Next.js, Node.js, Python, SQL và nhập môn AI. Lý thuyết bên trái, code chạy trực tiếp bên phải.",
    en: "Learn With Leo: HTML, CSS, JavaScript, React, Next.js, Node.js, Python, SQL and an intro to AI. Theory on the left, live code on the right.",
  } as L10n,
  statistics: { vi: "Toán và Thống kê", en: "Math and Statistics" } as L10n,
  statisticsDesc: {
    vi: "Xác suất, thống kê và toán cao cấp từ khái niệm cơ bản đến nâng cao: Bayes, phân phối, kiểm định, hồi quy, vi tích phân, đại số tuyến tính. Ví dụ thực tế, code chạy ngay trong trình duyệt.",
    en: "Probability, statistics and advanced math from basics to advanced: Bayes, distributions, testing, regression, calculus, linear algebra. Real-world examples, code that runs right in your browser.",
  } as L10n,
  english: { vi: "Tiếng Anh chuyên sâu", en: "Advanced English" } as L10n,
  englishDesc: {
    vi: "Ngữ âm học tiếng Anh: cấu âm, âm học, thính học, âm vị học và đối chiếu Việt - Anh. Giọng Anh-Anh và Anh-Mỹ song song.",
    en: "English phonetics: articulatory, acoustic and auditory phonetics, phonology and Vietnamese-English contrast. British and American side by side.",
  } as L10n,
  soon: { vi: "Sắp ra mắt", en: "Coming soon" } as L10n,
  lessons: { vi: "bài học", en: "lessons" } as L10n,
  contactTitle: { vi: "Liên hệ", en: "Contact" } as L10n,
  emailPersonal: { vi: "Cá nhân", en: "Personal" } as L10n,
  emailWork: { vi: "Công việc", en: "Work" } as L10n,
  contactBody: {
    vi: "Muốn hợp tác, góp ý cho một dự án hay chỉ chào một tiếng, cứ gửi thư điện tử cho mình.",
    en: "If you'd like to work together, give feedback on a project, or just say hi, send me an email.",
  } as L10n,
  heroRole: { vi: "Chuyên viên phân tích dữ liệu", en: "Data Analyst" } as L10n,
  heroSummary: {
    vi: "Hơn 10 năm làm kinh doanh ngành hàng tiêu dùng và xuất nhập khẩu. Mình dùng SQL, Python và Power BI để đọc dữ liệu bán hàng, và xây công cụ cho việc học và làm nội dung: Lucy Tutor, Cerno, Learn With Leo.",
    en: "Over 10 years in consumer-goods sales and import–export. I use SQL, Python and Power BI to read sales data, and I build tools for learning and content creation: Lucy Tutor, Cerno and Learn With Leo.",
  } as L10n,
  objectiveTitle: { vi: "Mục tiêu nghề nghiệp", en: "Career objective" } as L10n,
  objective: {
    vi: "Mình tin dữ liệu không chỉ là những con số: nó là cách để nhìn thấy thế giới. Mình dùng công nghệ và dữ liệu để kết nối con người với nhau, và để soi vào những góc khuất đang bị che đi sau các bảng tính và biểu đồ. Từ một dòng số tưởng chừng vô hồn, mình muốn tìm ra điều thật sự đang diễn ra, rồi biến nó thành một quyết định sáng suốt hơn.",
    en: "I believe data is more than numbers: it is a way of seeing the world. I use technology and data to connect people, and to shine a light on the blind spots hidden behind spreadsheets and charts. From a row of seemingly lifeless figures, I want to find what is really going on, and turn it into a wiser decision.",
  } as L10n,
  statSince: { vi: "Làm việc từ", en: "Working since" } as L10n,
  statJobs: { vi: "Vị trí đã làm", en: "Roles held" } as L10n,
  statProjects: { vi: "Sản phẩm tự xây", en: "Products I built" } as L10n,
  statLessons: { vi: "Bài học đã viết", en: "Lessons written" } as L10n,
  contactCv: { vi: "Liên hệ ngay", en: "Get in touch" } as L10n,
  aboutTitle: { vi: "Giới thiệu", en: "About" } as L10n,
  experienceTitle: { vi: "Kinh nghiệm làm việc", en: "Work experience" } as L10n,
  skillsTitle: { vi: "Kỹ năng", en: "Skills" } as L10n,
  achievementsTitle: { vi: "Thành tựu", en: "Achievements" } as L10n,
  verifyCertificate: { vi: "Xác minh trên Coursera", en: "Verify on Coursera" } as L10n,
  certificateAlt: { vi: "Chứng chỉ", en: "Certificate" } as L10n,
  aboutBody: [
    {
      vi: "Mình chẳng là ai cả, cũng chẳng có gì trong tay. Mình chỉ là một người bình thường với đôi chút hoài bão: không lớn lao, nhưng có thật. Và được đóng góp một điều gì đó cho xã hội là một trong số đó.",
      en: "I am nobody. I have nothing. I'm just an ordinary man with ambitions: not huge ones, but ambitions all the same. Contributing to society is one of them.",
    },
    {
      vi: "Nói thật, trang web này không hẳn là một bản portfolio hay một lá thư xin việc (dĩ nhiên nếu nó giúp được việc đó thì mình sẽ rất vui). Nó là nơi mình đánh dấu những cột mốc trên hành trình nghề nghiệp, để nhìn lại thật sâu những gì mình đã làm, và mình hy vọng nó sẽ là ngọn đuốc soi đường cho mình đến một tương lai tốt đẹp hơn.",
      en: "To be honest, this website isn't really a portfolio or a cover letter for job hunting (though I would be truly happy if it ends up serving that purpose). It is the place where I mark the landmarks of my career. It lets me look deeply at what I have been doing, and I hope it will be a torch that lights my way to a better future.",
    },
    {
      vi: "Tất cả khoá học ở đây không chỉ dành cho bạn, người mà mình mong một ngày nào đó sẽ biết đến trang web này, mà còn được xây nên cho chính mình.",
      en: "Every course here was built not only for you, whom I hope will someday find this website, but also for myself.",
    },
    {
      vi: "Chúng ta đang sống trong thời đại trí tuệ nhân tạo, nên việc tiếp cận tri thức trên khắp thế giới không còn là một tầm nhìn xa vời. Nhưng gom tất cả về chiếc hộp kiến thức của riêng mình thì không đơn giản như ta nghĩ. Vì vậy mình muốn cùng bạn gom chúng về một nơi, để cả bạn và mình đều dễ dàng tìm đến. Chừng đó có thể chưa đủ để có một công việc, nhưng ít nhất cũng đủ tiếp thêm cho chúng ta chút kiến thức, để mỗi ngày trở thành một phiên bản tốt hơn của chính mình.",
      en: "We live in the age of Artificial Intelligence, so reaching knowledge from all over the world is no longer an ambitious vision. Yet gathering all of it into our own knowledge box is not as simple as we think. That is why I want to help gather it in one place that you and I can both reach easily. It may not be enough to land a job, but at least it can give us the knowledge to grow into better versions of ourselves.",
    },
    {
      vi: "Đó là tất cả những gì mình muốn chia sẻ. Mong bạn thích trang web này. Và xin hãy nhớ rằng mình sẽ thật sự hạnh phúc khi bạn dùng được những kiến thức này để trở thành phiên bản tốt hơn của chính bạn.",
      en: "That is all I wanted to share. I hope you enjoy my website. And please remember that I will be truly happy when you can use this knowledge to become a better version of yourself.",
    },
    {
      vi: "Mình tên là Anh Tuấn. Bạn cứ gọi mình là Leo nhé.",
      en: "So, my name is Anh Tuấn. Or you can call me Leo.",
    },
  ] as L10n[],
  signature: { vi: "Be yourself!", en: "Be yourself!" } as L10n,
  englishPageTitle: { vi: "Tiếng Anh chuyên sâu", en: "Advanced English" } as L10n,
  englishPageBody: {
    vi: "Các khoá học tiếng Anh đi sâu hơn giáo trình thông thường. Khoá đầu tiên là ngữ âm học: một giáo trình cho sinh viên ngành ngôn ngữ và giáo viên, có công cụ tương tác, bài tập nhẹ nhàng và không tính điểm.",
    en: "English courses that go deeper than a usual textbook. The first is phonetics: a course for linguistics students and teachers, with interactive tools and gentle exercises with no scores.",
  } as L10n,
  englishPageNow: {
    vi: "Trong lúc chờ, bạn có thể luyện tiếng Anh ngay trên Lucy Tutor.",
    en: "In the meantime, you can practise English right now on Lucy Tutor.",
  } as L10n,
  backToLearning: { vi: "Về trang Học", en: "Back to Learning" } as L10n,
  statsAsOf: { vi: "Số liệu YouTube tính đến", en: "YouTube figures as of" } as L10n,
  rights: { vi: "Mọi quyền được bảo lưu.", en: "All rights reserved." } as L10n,
  skip: { vi: "Bỏ qua, đến nội dung chính", en: "Skip to main content" } as L10n,
};

/** Tiêu đề và mô tả dùng cho SEO. Tiêu đề khoảng 60 ký tự, mô tả khoảng 150 ký tự. */
export const seo: Record<"home" | "projects" | "learning" | "about" | "english", { title: L10n; description: L10n }> = {
  home: {
    title: { vi: "Tạ Hoàng Anh Tuấn (Leo) – Chuyên viên phân tích dữ liệu | hồ sơ trực tuyến, dự án, học lập trình", en: "Tạ Hoàng Anh Tuấn (Leo) – Data Analyst | Online CV, projects, learn to code" },
    description: {
      vi: "Hồ sơ trực tuyến của Tạ Hoàng Anh Tuấn (Leo): chuyên viên phân tích dữ liệu, hơn 10 năm kinh doanh và xuất nhập khẩu. Kỹ năng SQL, Python, Power BI; dự án Lucy Tutor, Cerno và khoá học lập trình Learn With Leo.",
      en: "Online CV of Tạ Hoàng Anh Tuấn (Leo): Data Analyst with 10+ years in sales and import–export. SQL, Python and Power BI skills; projects Lucy Tutor, Cerno and the Learn With Leo programming course.",
    },
  },
  projects: {
    title: { vi: "Dự án: Lucy Tutor, Cerno, Tiếng Anh Không Khó | Leo", en: "Projects: Lucy Tutor, Cerno, Tiếng Anh Không Khó | Leo" },
    description: {
      vi: "Lucy Tutor học và luyện thi tiếng Anh cùng AI, Cerno là kho media có AI để sửa video, viết caption và đăng bài, và kênh Tiếng Anh Không Khó trên YouTube, TikTok.",
      en: "Lucy Tutor for English learning and exam prep with AI, Cerno, an AI media library for editing video, writing captions and publishing, and the Tiếng Anh Không Khó channel on YouTube and TikTok.",
    },
  },
  learning: {
    title: { vi: "Học cùng Leo | Lập trình và tiếng Anh", en: "Learn with Leo | Programming and English" },
    description: {
      vi: "Các khóa học song ngữ Việt - Anh do Leo biên soạn: lập trình từ con số 0 với bài tập tự chấm, và tiếng Anh chuyên sâu (sắp ra mắt).",
      en: "Bilingual Vietnamese-English courses by Leo: programming from zero with auto-checked exercises, and in-depth English (coming soon).",
    },
  },
  about: {
    title: { vi: "Giới thiệu | Leo – Tạ Hoàng Anh Tuấn", en: "About | Leo – Tạ Hoàng Anh Tuấn" },
    description: {
      vi: "Tạ Hoàng Anh Tuấn (Leo) làm công cụ giúp việc học và làm nội dung dễ hơn: Lucy Tutor, Cerno, Learn With Leo và kênh Tiếng Anh Không Khó.",
      en: "Tạ Hoàng Anh Tuấn (Leo) builds tools that make learning and content creation easier: Lucy Tutor, Cerno, Learn With Leo and the Tiếng Anh Không Khó channel.",
    },
  },
  english: {
    title: { vi: "Tiếng Anh chuyên sâu: ngữ âm học Anh-Anh và Anh-Mỹ | Leo", en: "Advanced English: British and American phonetics | Leo" },
    description: {
      vi: "Khoá ngữ âm học tiếng Anh song ngữ: IPA, phụ âm, nguyên âm, trọng âm, ngữ điệu, giọng Anh-Anh và Anh-Mỹ. Nhẹ nhàng cho người học, đủ sâu cho giáo viên.",
      en: "A bilingual English phonetics course: IPA, consonants, vowels, stress, intonation, British and American accents. Gentle for learners, deep enough for teachers.",
    },
  },
};
