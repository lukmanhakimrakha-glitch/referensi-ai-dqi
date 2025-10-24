// Data 100+ Aplikasi AI untuk SDI DQI
// Organized by staff categories with ratings, features, and pricing

const aiAppsData = {
    "guru-umum": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "AI assistant terbaik untuk persiapan materi pembelajaran",
            features: [
                "Buat RPP dan silabus otomatis",
                "Generate soal ulangan berbagai tingkat",
                "Jelaskan konsep sulit dengan bahasa sederhana",
                "Buat lembar kerja siswa interaktif",
                "Translate materi ke berbagai bahasa"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Khan Academy",
            icon: "📚",
            rating: 4.8,
            description: "Platform pembelajaran dengan AI tutor",
            features: [
                "Referensi materi lengkap semua mapel",
                "Video pembelajaran berkualitas",
                "Practice questions dengan pembahasan",
                "Progress tracking santri",
                "Gratis untuk semua"
            ],
            pricing: "Gratis",
            website: "khanacademy.org",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Quillionz",
            icon: "❓",
            rating: 4.4,
            description: "Generator soal otomatis dari materi",
            features: [
                "Buat soal pilihan ganda otomatis",
                "Generate soal essay dan isian",
                "Export ke berbagai format",
                "Berbagai tingkat kesulitan",
                "Hemat waktu membuat soal"
            ],
            pricing: "Free (limited) | Pro: $10/bulan",
            website: "quillionz.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva for Education",
            icon: "🎨",
            rating: 4.7,
            description: "Design media pembelajaran interaktif",
            features: [
                "Template presentasi menarik",
                "Infografis pembelajaran",
                "Poster dan handout",
                "Video pembelajaran sederhana",
                "Kolaborasi dengan guru lain"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com/education",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Grammarly",
            icon: "✍️",
            rating: 4.6,
            description: "Koreksi grammar dan writing assistant",
            features: [
                "Auto-correct grammar errors",
                "Style suggestions",
                "Plagiarism checker",
                "Tone detector",
                "Browser extension"
            ],
            pricing: "Free | Premium: $12/bulan",
            website: "grammarly.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion AI",
            icon: "📝",
            rating: 4.6,
            description: "Workspace untuk organize materi mengajar",
            features: [
                "Database materi pembelajaran",
                "Jadwal mengajar terstruktur",
                "To-do list dengan AI",
                "Collaboration dengan guru lain",
                "Template untuk guru"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Socratic by Google",
            icon: "🔍",
            rating: 4.7,
            description: "AI helper untuk bantu siswa belajar",
            features: [
                "Scan soal dapat jawaban",
                "Step-by-step explanation",
                "Multiple subjects",
                "Visual learning aids",
                "Completely free"
            ],
            pricing: "Gratis",
            website: "socratic.org",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Duolingo",
            icon: "🌍",
            rating: 4.6,
            description: "Language learning dengan AI",
            features: [
                "Pembelajaran bahasa interaktif",
                "Personalized lessons",
                "Gamification untuk motivasi",
                "Speaking practice dengan AI",
                "Progress tracking detail"
            ],
            pricing: "Free | Max: $12.99/bulan",
            website: "duolingo.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Quizlet AI",
            icon: "🎴",
            rating: 4.6,
            description: "Flashcards & study tools",
            features: [
                "AI-generated flashcards",
                "Practice tests",
                "Multiple study modes",
                "Share dengan santri",
                "Mobile app"
            ],
            pricing: "Free | Plus: $7.99/bulan",
            website: "quizlet.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Perplexity AI",
            icon: "🔎",
            rating: 4.5,
            description: "AI search engine untuk research",
            features: [
                "Research dengan sources",
                "Real-time information",
                "Academic mode",
                "Citation included",
                "Mobile app"
            ],
            pricing: "Free | Pro: $20/bulan",
            website: "perplexity.ai",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "guru-islamiyah": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Bantu siapkan materi dirosah islamiyah",
            features: [
                "Jelaskan hadits dan tafsir ayat",
                "Buat soal fiqih dan aqidah",
                "Ringkas kitab kuning",
                "I'rab nahwu dan shorof",
                "Translate Arab-Indonesia"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Quran.com",
            icon: "📖",
            rating: 4.9,
            description: "Al-Quran digital dengan tafsir dan terjemah",
            features: [
                "Al-Quran lengkap 30 juz",
                "Terjemah berbagai bahasa",
                "Audio murotal",
                "Tafsir digital",
                "Search ayat mudah"
            ],
            pricing: "Gratis",
            website: "quran.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design materi islami menarik",
            features: [
                "Template islami",
                "Infografis hadits",
                "Poster dakwah",
                "Quote ayat dan hadits",
                "Presentasi menarik"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Database hadits dan materi fiqih",
            features: [
                "Organize hadits by tema",
                "Database kitab referensi",
                "Catatan kajian",
                "Share dengan santri",
                "Searchable database"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Quillbot",
            icon: "✏️",
            rating: 4.5,
            description: "Paraphrase dan rewrite tool",
            features: [
                "Paraphrase teks Arab-Indonesia",
                "Grammar checker",
                "Citation generator",
                "Summarizer",
                "Multiple modes"
            ],
            pricing: "Free (limited) | Premium: $9.95/bulan",
            website: "quillbot.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "guru-tahfizh": [
        {
            name: "Otter.ai",
            icon: "🎙️",
            rating: 4.7,
            description: "Rekam dan transkripsi muroja'ah santri",
            features: [
                "Record hafalan santri",
                "Auto transcription",
                "Track progress hafalan",
                "Note taking otomatis",
                "Playback untuk evaluasi"
            ],
            pricing: "Free: 600 min/bulan | Pro: $10/bulan",
            website: "otter.ai",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion AI",
            icon: "📊",
            rating: 4.6,
            description: "Database tracking hafalan santri",
            features: [
                "Progress tracking per santri",
                "Jadwal setoran",
                "Target hafalan",
                "Evaluasi berkala",
                "Laporan untuk wali"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "Canva",
            icon: "📈",
            rating: 4.7,
            description: "Visualisasi progress hafalan",
            features: [
                "Chart progress hafalan",
                "Certificate santri",
                "Motivational posters",
                "Infografis target",
                "Laporan visual"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Descript",
            icon: "🎬",
            rating: 4.7,
            description: "Edit audio muroja'ah",
            features: [
                "Text-based audio editing",
                "Remove filler sounds",
                "Highlight key sections",
                "Export audio clean",
                "Transcription included"
            ],
            pricing: "Free (limited) | Creator: $12/bulan",
            website: "descript.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Google Sheets AI",
            icon: "📋",
            rating: 4.5,
            description: "Spreadsheet tracking hafalan",
            features: [
                "Database santri",
                "Auto-calculation progress",
                "Grafik otomatis",
                "Share dengan wali",
                "Mobile access"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Audacity",
            icon: "🎵",
            rating: 4.4,
            description: "Audio editor open source",
            features: [
                "Record audio hafalan",
                "Edit dan enhance audio",
                "Remove noise",
                "Export berbagai format",
                "Completely free"
            ],
            pricing: "Gratis",
            website: "audacityteam.org",
            isFree: true,
            isPriority: false,
            isEasy: false
        }
    ],
    "admin": [
        {
            name: "Notion AI",
            icon: "📚",
            rating: 4.6,
            description: "All-in-one workspace untuk admin",
            features: [
                "Database santri lengkap",
                "Document management",
                "Task tracking",
                "Meeting notes AI",
                "Team collaboration"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Bantu draft surat dan dokumen",
            features: [
                "Draft surat resmi",
                "Buat template dokumen",
                "Translate dokumen",
                "Summarize laporan",
                "Generate reports"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Workspace AI",
            icon: "📧",
            rating: 4.5,
            description: "Suite lengkap untuk administrasi",
            features: [
                "Gmail dengan smart compose",
                "Google Docs AI writing",
                "Sheets dengan formula AI",
                "Calendar smart scheduling",
                "Drive organization"
            ],
            pricing: "Workspace: Mulai $6/user/bulan",
            website: "workspace.google.com",
            isFree: false,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design dokumen dan presentasi",
            features: [
                "Template surat resmi",
                "Presentasi profesional",
                "Infografis data",
                "Certificate dan awards",
                "Social media graphics"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Zapier",
            icon: "⚡",
            rating: 4.6,
            description: "Otomasi workflow admin",
            features: [
                "Connect 5000+ apps",
                "Automation tanpa coding",
                "Email automation",
                "Data sync otomatis",
                "Save banyak waktu"
            ],
            pricing: "Free (limited) | Starter: $19.99/bulan",
            website: "zapier.com",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Grammarly",
            icon: "✍️",
            rating: 4.6,
            description: "Koreksi dokumen otomatis",
            features: [
                "Grammar checking",
                "Style improvement",
                "Tone suggestions",
                "Plagiarism detection",
                "Professional writing"
            ],
            pricing: "Free | Premium: $12/bulan",
            website: "grammarly.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Calendly",
            icon: "📅",
            rating: 4.7,
            description: "Scheduling meetings otomatis",
            features: [
                "Auto scheduling",
                "Calendar integration",
                "Meeting reminders",
                "Time zone detection",
                "Team scheduling"
            ],
            pricing: "Free | Professional: $12/bulan",
            website: "calendly.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Trello",
            icon: "📌",
            rating: 4.5,
            description: "Project management visual",
            features: [
                "Task boards",
                "Team collaboration",
                "Due dates & reminders",
                "File attachments",
                "Power-ups automation"
            ],
            pricing: "Free | Standard: $5/user/bulan",
            website: "trello.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "bendahara": [
        {
            name: "QuickBooks AI",
            icon: "💰",
            rating: 4.5,
            description: "Software accounting lengkap",
            features: [
                "Pembukuan otomatis",
                "Invoice SPP santri",
                "Laporan keuangan",
                "Expense tracking",
                "Cash flow analysis"
            ],
            pricing: "Simple Start: $15/bulan",
            website: "quickbooks.intuit.com",
            isFree: false,
            isPriority: true,
            isEasy: false
        },
        {
            name: "Google Sheets AI",
            icon: "📊",
            rating: 4.5,
            description: "Spreadsheet dengan AI features",
            features: [
                "Formula suggestions",
                "Auto-categorization",
                "Chart generation",
                "Collaboration real-time",
                "Mobile access"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Fyle",
            icon: "🧾",
            rating: 4.7,
            description: "AI expense management",
            features: [
                "Scan nota otomatis",
                "Expense categorization",
                "Approval workflows",
                "Real-time tracking",
                "Reimbursement automation"
            ],
            pricing: "Mulai $6.99/user/bulan",
            website: "fylehq.com",
            isFree: false,
            isPriority: false,
            isEasy: true
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Bantu analisis keuangan",
            features: [
                "Analisis laporan keuangan",
                "Budget planning",
                "Financial forecasting",
                "Generate reports",
                "Explain financial terms"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "📈",
            rating: 4.7,
            description: "Visualisasi laporan keuangan",
            features: [
                "Infografis keuangan",
                "Chart dan graph",
                "Financial reports",
                "Budget presentations",
                "Professional templates"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📋",
            rating: 4.6,
            description: "Database keuangan terorganisir",
            features: [
                "Budget tracking",
                "Invoice database",
                "Payment records",
                "Financial calendar",
                "Document storage"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Wave Accounting",
            icon: "🌊",
            rating: 4.5,
            description: "Free accounting software",
            features: [
                "Invoicing gratis",
                "Expense tracking",
                "Financial reports",
                "Receipt scanning",
                "Bank connections"
            ],
            pricing: "Gratis (paid features optional)",
            website: "waveapps.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        }
    ],
    "front-office": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "AI assistant untuk customer service",
            features: [
                "Draft email profesional",
                "Response templates",
                "Handle inquiries",
                "Multilingual support",
                "Professional communication"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design materials untuk tamu",
            features: [
                "Brochure yayasan",
                "Welcome materials",
                "Signage dan poster",
                "Name badges",
                "Information sheets"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Forms",
            icon: "📝",
            rating: 4.5,
            description: "Survey dan registration forms",
            features: [
                "Visitor registration",
                "Feedback forms",
                "Survey automation",
                "Data collection",
                "Auto-response"
            ],
            pricing: "Gratis",
            website: "forms.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "WhatsApp Business",
            icon: "💬",
            rating: 4.6,
            description: "Customer communication tool",
            features: [
                "Automated messages",
                "Quick replies",
                "Broadcast lists",
                "Business profile",
                "Message statistics"
            ],
            pricing: "Gratis",
            website: "business.whatsapp.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Database tamu dan events",
            features: [
                "Visitor log",
                "Event management",
                "Contact database",
                "Meeting scheduling",
                "Document organization"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Calendly",
            icon: "📅",
            rating: 4.7,
            description: "Appointment scheduling",
            features: [
                "Auto scheduling visits",
                "Calendar sync",
                "Email reminders",
                "Time zone smart",
                "Booking page"
            ],
            pricing: "Free | Essentials: $8/bulan",
            website: "calendly.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "piket-security": [
        {
            name: "Google Sheets",
            icon: "📋",
            rating: 4.5,
            description: "Log book digital dengan AI",
            features: [
                "Digital attendance log",
                "Visitor tracking",
                "Incident reporting",
                "Auto-timestamping",
                "Cloud backup"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Bantu buat laporan kejadian",
            features: [
                "Draft incident reports",
                "Generate shift reports",
                "Standard procedures",
                "Emergency protocols",
                "Professional writing"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Forms",
            icon: "📝",
            rating: 4.5,
            description: "Form digital untuk checklist",
            features: [
                "Security checklist",
                "Patrol reports",
                "Equipment checks",
                "Auto-submission",
                "Mobile friendly"
            ],
            pricing: "Gratis",
            website: "forms.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Database security protocols",
            features: [
                "SOP security",
                "Shift schedules",
                "Incident database",
                "Contact list emergency",
                "Document storage"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Google Calendar",
            icon: "📅",
            rating: 4.5,
            description: "Jadwal piket dan shift",
            features: [
                "Shift scheduling",
                "Reminders otomatis",
                "Shared calendars",
                "Mobile access",
                "Color coding"
            ],
            pricing: "Gratis",
            website: "calendar.google.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "koki": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "AI chef assistant",
            features: [
                "Recipe suggestions",
                "Menu planning santri",
                "Nutrition calculation",
                "Ingredient substitution",
                "Cooking tips"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Sheets",
            icon: "📊",
            rating: 4.5,
            description: "Inventory management dapur",
            features: [
                "Stock tracking",
                "Shopping list otomatis",
                "Budget per porsi",
                "Menu calendar",
                "Cost analysis"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design menu dan labels",
            features: [
                "Menu design",
                "Food labels",
                "Nutrition info graphics",
                "Recipe cards",
                "Kitchen posters"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Database resep dan menu",
            features: [
                "Recipe organization",
                "Menu database",
                "Shopping list",
                "Meal planning",
                "Notes & tips"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Paprika Recipe Manager",
            icon: "🌶️",
            rating: 4.6,
            description: "Recipe & meal planner",
            features: [
                "Recipe storage",
                "Meal planning",
                "Grocery lists",
                "Pantry tracking",
                "Cross-platform sync"
            ],
            pricing: "$4.99 one-time",
            website: "paprikaapp.com",
            isFree: false,
            isPriority: false,
            isEasy: true
        }
    ],
    "bisnis": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Business strategy assistant",
            features: [
                "Market analysis",
                "Business planning",
                "Marketing strategies",
                "Financial projections",
                "Competitor research"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Marketing materials design",
            features: [
                "Social media posts",
                "Flyers dan posters",
                "Product catalogs",
                "Business cards",
                "Brand materials"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Copy.ai",
            icon: "✍️",
            rating: 4.4,
            description: "AI copywriting untuk marketing",
            features: [
                "Social media captions",
                "Product descriptions",
                "Email campaigns",
                "Ad copy",
                "Content ideas"
            ],
            pricing: "Free: 2000 words | Pro: $49/bulan",
            website: "copy.ai",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📊",
            rating: 4.6,
            description: "Business management workspace",
            features: [
                "Project tracking",
                "Client database",
                "Sales pipeline",
                "Document management",
                "Team collaboration"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "Google Analytics",
            icon: "📈",
            rating: 4.6,
            description: "Website traffic analysis",
            features: [
                "Visitor tracking",
                "Behavior analysis",
                "Conversion tracking",
                "Real-time data",
                "Custom reports"
            ],
            pricing: "Gratis",
            website: "analytics.google.com",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Jasper AI",
            icon: "🎯",
            rating: 4.5,
            description: "AI content creation",
            features: [
                "Blog posts",
                "Marketing copy",
                "Product descriptions",
                "Email templates",
                "SEO optimization"
            ],
            pricing: "Creator: $49/bulan",
            website: "jasper.ai",
            isFree: false,
            isPriority: false,
            isEasy: true
        },
        {
            name: "HubSpot CRM",
            icon: "🤝",
            rating: 4.5,
            description: "Customer relationship management",
            features: [
                "Contact management",
                "Deal pipeline",
                "Email tracking",
                "Meeting scheduler",
                "Reporting dashboard"
            ],
            pricing: "Free | Starter: $15/bulan",
            website: "hubspot.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "leader": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Leadership assistant AI",
            features: [
                "Strategic planning",
                "Decision making support",
                "Team management tips",
                "Problem solving",
                "Communication strategies"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📊",
            rating: 4.6,
            description: "All-in-one workspace leader",
            features: [
                "Strategic planning docs",
                "Team goals tracking",
                "Meeting management",
                "Decision logs",
                "Knowledge base"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "Otter.ai",
            icon: "🎙️",
            rating: 4.7,
            description: "Meeting transcription & notes",
            features: [
                "Auto meeting notes",
                "Action items extraction",
                "Search transcripts",
                "Share with team",
                "Integration tools"
            ],
            pricing: "Free: 600 min | Pro: $10/bulan",
            website: "otter.ai",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Presentation untuk leadership",
            features: [
                "Strategy presentations",
                "Vision board",
                "Team org charts",
                "Performance dashboards",
                "Professional templates"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Google Workspace",
            icon: "📧",
            rating: 4.5,
            description: "Suite untuk productivity leader",
            features: [
                "Gmail for business",
                "Google Meet",
                "Shared calendars",
                "Docs collaboration",
                "Drive storage"
            ],
            pricing: "Mulai $6/user/bulan",
            website: "workspace.google.com",
            isFree: false,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Miro",
            icon: "🎯",
            rating: 4.6,
            description: "Visual collaboration platform",
            features: [
                "Strategic planning boards",
                "Mind mapping",
                "Brainstorming",
                "Workshops online",
                "Team collaboration"
            ],
            pricing: "Free | Team: $8/user/bulan",
            website: "miro.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Asana",
            icon: "✅",
            rating: 4.5,
            description: "Work management platform",
            features: [
                "Project tracking",
                "Task assignments",
                "Timeline views",
                "Goal tracking",
                "Reporting"
            ],
            pricing: "Free | Premium: $10.99/user/bulan",
            website: "asana.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "musyrif": [
        {
            name: "Notion",
            icon: "🏠",
            rating: 4.6,
            description: "Database santri asuhan",
            features: [
                "Student profiles",
                "Behavior tracking",
                "Daily reports",
                "Parent communication log",
                "Activity scheduling"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Konseling & guidance assistant",
            features: [
                "Student counseling tips",
                "Behavior analysis",
                "Parent communication",
                "Activity ideas",
                "Problem solving"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Sheets",
            icon: "📊",
            rating: 4.5,
            description: "Tracking santri harian",
            features: [
                "Attendance tracking",
                "Behavior points",
                "Activity log",
                "Health records",
                "Performance metrics"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Materials untuk pembinaan",
            features: [
                "Motivational posters",
                "Rules & guidelines",
                "Activity schedules",
                "Certificates",
                "Visual aids"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Google Forms",
            icon: "📝",
            rating: 4.5,
            description: "Survey & feedback santri",
            features: [
                "Daily check-ins",
                "Feedback forms",
                "Problem reporting",
                "Activity registration",
                "Auto-analysis"
            ],
            pricing: "Gratis",
            website: "forms.google.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Remind",
            icon: "📱",
            rating: 4.6,
            description: "Communication dengan wali santri",
            features: [
                "Mass messaging",
                "File sharing",
                "Schedule messages",
                "Translation features",
                "Safe communication"
            ],
            pricing: "Gratis",
            website: "remind.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "dkm": [
        {
            name: "Notion",
            icon: "🕌",
            rating: 4.6,
            description: "Manajemen masjid digital",
            features: [
                "Jadwal imam & muadzin",
                "Inventory masjid",
                "Keuangan masjid",
                "Program kajian",
                "Database jamaah"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Assistant untuk kemakmuran masjid",
            features: [
                "Program masjid ideas",
                "Khutbah references",
                "Event planning",
                "Fundraising strategies",
                "Community engagement"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design materials masjid",
            features: [
                "Pengumuman masjid",
                "Jadwal sholat",
                "Poster kajian",
                "Banner kegiatan",
                "Infografis islami"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Sheets",
            icon: "💰",
            rating: 4.5,
            description: "Keuangan masjid",
            features: [
                "Kas masjid",
                "Donasi tracking",
                "Expense management",
                "Financial reports",
                "Budget planning"
            ],
            pricing: "Gratis",
            website: "sheets.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Calendar",
            icon: "📅",
            rating: 4.5,
            description: "Jadwal kegiatan masjid",
            features: [
                "Event scheduling",
                "Imam roster",
                "Kajian calendar",
                "Reminders",
                "Share with jamaah"
            ],
            pricing: "Gratis",
            website: "calendar.google.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "WhatsApp Business",
            icon: "💬",
            rating: 4.6,
            description: "Komunikasi dengan jamaah",
            features: [
                "Broadcast pengumuman",
                "Quick replies",
                "Auto-responses",
                "Groups management",
                "Business profile"
            ],
            pricing: "Gratis",
            website: "business.whatsapp.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "ekskul": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Lesson planning assistant",
            features: [
                "Activity ideas",
                "Curriculum planning",
                "Project suggestions",
                "Teaching methods",
                "Assessment strategies"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design untuk ekstrakurikuler",
            features: [
                "Poster recruitment",
                "Achievement certificates",
                "Event materials",
                "Photo collages",
                "Presentation slides"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Manage ekstrakurikuler",
            features: [
                "Student roster",
                "Activity planning",
                "Progress tracking",
                "Equipment inventory",
                "Event calendar"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Google Forms",
            icon: "📝",
            rating: 4.5,
            description: "Registration & feedback",
            features: [
                "Activity registration",
                "Attendance forms",
                "Feedback surveys",
                "Parent permission",
                "Auto-responses"
            ],
            pricing: "Gratis",
            website: "forms.google.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "YouTube Studio",
            icon: "📹",
            rating: 4.5,
            description: "Dokumentasi kegiatan ekskul",
            features: [
                "Upload videos",
                "Video analytics",
                "Community engagement",
                "Thumbnails creator",
                "Monetization (optional)"
            ],
            pricing: "Gratis",
            website: "youtube.com/creators",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "dakwah": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Dakwah content assistant",
            features: [
                "Khutbah preparation",
                "Hadits references",
                "Q&A answers",
                "Content ideas",
                "Translate materials"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design konten dakwah",
            features: [
                "Islamic quotes graphics",
                "Social media posts",
                "Dakwah posters",
                "Infographic hadits",
                "Video thumbnails"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Copy.ai",
            icon: "✍️",
            rating: 4.4,
            description: "Caption media sosial dakwah",
            features: [
                "Social media captions",
                "Content variations",
                "Engaging hooks",
                "Call-to-action",
                "Multiple platforms"
            ],
            pricing: "Free: 2000 words | Pro: $49/bulan",
            website: "copy.ai",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Descript",
            icon: "🎬",
            rating: 4.7,
            description: "Edit video & audio dakwah",
            features: [
                "Text-based editing",
                "Remove filler words",
                "Add captions",
                "Audio enhancement",
                "Export ready videos"
            ],
            pricing: "Free (limited) | Creator: $12/bulan",
            website: "descript.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Content calendar dakwah",
            features: [
                "Content planning",
                "Reference database",
                "Topic tracker",
                "Schedule posts",
                "Collaboration"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "CapCut",
            icon: "✂️",
            rating: 4.6,
            description: "Video editor untuk dakwah",
            features: [
                "Easy video editing",
                "Text animations",
                "Transitions",
                "Effects & filters",
                "Export HD"
            ],
            pricing: "Gratis",
            website: "capcut.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Buffer",
            icon: "📊",
            rating: 4.5,
            description: "Social media scheduling",
            features: [
                "Schedule posts",
                "Multiple platforms",
                "Analytics",
                "Team collaboration",
                "Content calendar"
            ],
            pricing: "Free (limited) | Essentials: $6/bulan",
            website: "buffer.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ],
    "it": [
        {
            name: "GitHub Copilot",
            icon: "💻",
            rating: 4.7,
            description: "AI pair programmer",
            features: [
                "Code suggestions",
                "Auto-completion",
                "Bug detection",
                "Code explanation",
                "Multiple languages"
            ],
            pricing: "Individual: $10/bulan",
            website: "github.com/copilot",
            isFree: false,
            isPriority: true,
            isEasy: false
        },
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Coding & troubleshooting assistant",
            features: [
                "Code generation",
                "Debug assistance",
                "Documentation help",
                "Architecture advice",
                "Best practices"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Cursor",
            icon: "⌨️",
            rating: 4.8,
            description: "AI-first code editor",
            features: [
                "Natural language coding",
                "Codebase chat",
                "Auto-debugging",
                "Multi-file editing",
                "Context-aware"
            ],
            pricing: "Free (limited) | Pro: $20/bulan",
            website: "cursor.sh",
            isFree: true,
            isPriority: true,
            isEasy: false
        },
        {
            name: "Notion",
            icon: "📚",
            rating: 4.6,
            description: "Documentation & project management",
            features: [
                "Technical docs",
                "Project tracking",
                "Code snippets",
                "Bug tracking",
                "Team wiki"
            ],
            pricing: "Free | Plus: $10/bulan",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Design untuk IT projects",
            features: [
                "System diagrams",
                "Flowcharts",
                "Presentations",
                "User guides",
                "Infographics"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Replit",
            icon: "🔧",
            rating: 4.5,
            description: "Online IDE dengan AI",
            features: [
                "Code in browser",
                "AI code assistant",
                "Collaboration",
                "Hosting included",
                "Multiple languages"
            ],
            pricing: "Free | Hacker: $7/bulan",
            website: "replit.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Figma",
            icon: "🎨",
            rating: 4.7,
            description: "UI/UX design tool",
            features: [
                "Interface design",
                "Prototyping",
                "Collaboration",
                "Component library",
                "Developer handoff"
            ],
            pricing: "Free | Professional: $12/bulan",
            website: "figma.com",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Postman",
            icon: "📮",
            rating: 4.6,
            description: "API development & testing",
            features: [
                "API testing",
                "Documentation",
                "Mock servers",
                "Monitoring",
                "Collaboration"
            ],
            pricing: "Free | Basic: $12/user/bulan",
            website: "postman.com",
            isFree: true,
            isPriority: false,
            isEasy: false
        }
    ],
    "pelajar": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "AI tutor untuk semua pelajaran",
            features: [
                "Homework help",
                "Concept explanations",
                "Essay writing",
                "Study guides",
                "Research assistant"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Socratic by Google",
            icon: "🔍",
            rating: 4.7,
            description: "Scan soal dapat jawaban",
            features: [
                "Photo-based solving",
                "Step-by-step explanation",
                "Multiple subjects",
                "Visual aids",
                "Completely free"
            ],
            pricing: "Gratis",
            website: "socratic.org",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Khan Academy",
            icon: "📚",
            rating: 4.8,
            description: "Belajar gratis semua mata pelajaran",
            features: [
                "Video lessons",
                "Practice exercises",
                "Progress tracking",
                "Personalized learning",
                "Free for all"
            ],
            pricing: "Gratis",
            website: "khanacademy.org",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Quizlet AI",
            icon: "🎴",
            rating: 4.6,
            description: "Flashcards & study tools",
            features: [
                "AI-generated flashcards",
                "Practice tests",
                "Study modes",
                "Share with friends",
                "Mobile app"
            ],
            pricing: "Free | Plus: $7.99/bulan",
            website: "quizlet.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Grammarly",
            icon: "✍️",
            rating: 4.6,
            description: "Writing assistant untuk essays",
            features: [
                "Grammar checking",
                "Spelling correction",
                "Style improvement",
                "Plagiarism detection",
                "Browser extension"
            ],
            pricing: "Free | Premium: $12/bulan",
            website: "grammarly.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📝",
            rating: 4.6,
            description: "Note-taking & organization",
            features: [
                "Digital notebooks",
                "Study planner",
                "To-do lists",
                "Class notes",
                "Project management"
            ],
            pricing: "Free untuk students",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Photomath",
            icon: "🔢",
            rating: 4.7,
            description: "Math problem solver",
            features: [
                "Scan math problems",
                "Step-by-step solutions",
                "Multiple solution methods",
                "Graphing calculator",
                "Word problems"
            ],
            pricing: "Free | Plus: $9.99/bulan",
            website: "photomath.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Coursera",
            icon: "🎓",
            rating: 4.6,
            description: "Online courses platform",
            features: [
                "University courses",
                "Professional certificates",
                "Degree programs",
                "AI-powered learning",
                "Financial aid available"
            ],
            pricing: "Free courses | Plus: $59/bulan",
            website: "coursera.org",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Anki",
            icon: "🗂️",
            rating: 4.7,
            description: "Spaced repetition flashcards",
            features: [
                "Intelligent scheduling",
                "Customizable cards",
                "Multimedia support",
                "Cross-platform sync",
                "Community decks"
            ],
            pricing: "Free (PC/Android) | iOS: $24.99",
            website: "apps.ankiweb.net",
            isFree: true,
            isPriority: false,
            isEasy: false
        }
    ],
    "orangtua": [
        {
            name: "ChatGPT",
            icon: "🤖",
            rating: 4.7,
            description: "Parenting assistant AI",
            features: [
                "Parenting advice",
                "Help with homework",
                "Activity ideas",
                "Communication tips",
                "Educational resources"
            ],
            pricing: "Free | Plus: $20/bulan",
            website: "chat.openai.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Google Family Link",
            icon: "👨‍👩‍👧",
            rating: 4.4,
            description: "Monitor aktivitas digital anak",
            features: [
                "Screen time management",
                "App approval",
                "Location tracking",
                "Activity reports",
                "Content filtering"
            ],
            pricing: "Gratis",
            website: "families.google.com",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Notion",
            icon: "📋",
            rating: 4.6,
            description: "Family planner & organizer",
            features: [
                "Family calendar",
                "Chore tracker",
                "Meal planning",
                "Budget tracking",
                "Shared to-do lists"
            ],
            pricing: "Free",
            website: "notion.so",
            isFree: true,
            isPriority: false,
            isEasy: false
        },
        {
            name: "Canva",
            icon: "🎨",
            rating: 4.7,
            description: "Buat materials untuk anak",
            features: [
                "Learning materials",
                "Birthday invitations",
                "Photo collages",
                "Family newsletters",
                "Creative projects"
            ],
            pricing: "Free | Pro: $12.99/bulan",
            website: "canva.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        },
        {
            name: "Khan Academy Kids",
            icon: "🧒",
            rating: 4.8,
            description: "Educational app untuk anak",
            features: [
                "Age-appropriate content",
                "Interactive learning",
                "Progress tracking",
                "Offline mode",
                "Completely free"
            ],
            pricing: "Gratis",
            website: "khankids.org",
            isFree: true,
            isPriority: true,
            isEasy: true
        },
        {
            name: "Cozi Family Organizer",
            icon: "📱",
            rating: 4.6,
            description: "Family organization app",
            features: [
                "Shared calendar",
                "Shopping lists",
                "To-do lists",
                "Meal planner",
                "Family journal"
            ],
            pricing: "Free | Gold: $29.99/tahun",
            website: "cozi.com",
            isFree: true,
            isPriority: false,
            isEasy: true
        }
    ]
};

// Make data available globally
window.aiAppsData = aiAppsData;