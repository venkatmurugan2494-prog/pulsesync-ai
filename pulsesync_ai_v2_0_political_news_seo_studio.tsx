import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  Flame,
  Globe,
  Instagram,
  LayoutDashboard,
  Monitor,
  RefreshCw,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Youtube,
  Zap,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  Facebook,
  Hash,
  Tag,
  FileText,
  Type,
  Languages,
  Bot,
  Wand2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

// Hourly audience activity data (IST) for Tamil Nadu News Viewers
const HOURLY_ACTIVITY = [
  { time: '6 AM', active: 28, label: '6:00 AM' },
  { time: '8 AM', active: 64, label: '8:00 AM (Morning News)' },
  { time: '10 AM', active: 52, label: '10:00 AM' },
  { time: '12 PM', active: 68, label: '12:00 PM' },
  { time: '2 PM', active: 49, label: '2:00 PM' },
  { time: '4 PM', active: 93, label: '4:00 PM - 6:00 PM (PEAK)' },
  { time: '6 PM', active: 89, label: '6:00 PM' },
  { time: '8 PM', active: 98, label: '8:00 PM - 10:00 PM (MAX)' },
  { time: '10 PM', active: 82, label: '10:00 PM' },
  { time: '12 AM', active: 34, label: '12:00 AM' },
];

// Initial Connected Social Accounts
const INITIAL_ACCOUNTS = [
  {
    id: 'instagram',
    name: 'Instagram Business',
    handle: '@tnpulse.news',
    connected: true,
    followers: '128.4K',
    icon: Instagram,
    accent: 'from-pink-500 to-purple-600',
    engagement: '8.2%'
  },
  {
    id: 'facebook',
    name: 'Facebook Page',
    handle: 'TN Pulse Political News',
    connected: true,
    followers: '342.1K',
    icon: Facebook,
    accent: 'from-blue-600 to-indigo-600',
    engagement: '6.9%'
  },
  {
    id: 'youtube',
    name: 'YouTube Channel',
    handle: 'TN Pulse Live',
    connected: true,
    followers: '215.6K',
    icon: Youtube,
    accent: 'from-red-500 to-rose-600',
    engagement: '7.4%'
  }
];

// Trending Topics for Tamil Nadu Political & News (Dec 25, 2026)
const TRENDING_TOPICS = [
  {
    id: 'tn-politics',
    interestScore: 96,
    volume: '312K searches',
    growth: '+348%',
    category: 'State Politics',
    tag: 'Breaking Today',
    titles: {
      Thanglish: 'TN Arasiyal: Vijay vs MK Stalin Christmas Day Statements & 2026 Hot Debate',
      Tamil: 'தமிழக அரசியல்: விஜய் மற்றும் மு.க. ஸ்டாலின் கிறிஸ்துமஸ் அறிக்கை - 2026 பரபரப்பு',
      English: 'TN Politics: Vijay vs MK Stalin Christmas Day Statements & Key Reactions'
    },
    summary: {
      Thanglish: 'Public speeches & social media war trending across Chennai, Madurai & Coimbatore.',
      Tamil: 'சென்னை, மதுரை, கோவை முழுவதும் சமூக வலைதளங்களில் வைரலாகும் அரசியல் கருத்து மோதல்.',
      English: 'Public speeches and counter-statements trending heavily across Tamil Nadu.'
    }
  },
  {
    id: 'christmas-speeches',
    interestScore: 91,
    volume: '184K searches',
    growth: '+215%',
    category: 'Public Events',
    tag: 'High Reach',
    titles: {
      Thanglish: 'Christmas Celebrations in TN: Major Leaders Wishes & Special Public Announcements',
      Tamil: 'தமிழகம் முழுவதும் கிறிஸ்துமஸ் கொண்டாட்டம்: தலைவர்கள் வாழ்த்து மற்றும் முக்கிய அறிவிப்புகள்',
      English: 'Christmas Celebrations in Tamil Nadu: Leaders Wishes & Special Announcements'
    },
    summary: {
      Thanglish: 'High engagement on festive community videos and political goodwill messages.',
      Tamil: 'கிறிஸ்துமஸ் விழா காட்சிகள் மற்றும் அரசியல் தலைவர்களின் வாழ்த்து செய்திகளுக்கு அதிக வரவேற்பு.',
      English: 'Strong audience retention on festive coverage and civic leadership messages.'
    }
  },
  {
    id: 'law-order',
    interestScore: 89,
    volume: '146K searches',
    growth: '+174%',
    category: 'Law & Order',
    tag: 'Viral Update',
    titles: {
      Thanglish: 'TN Law & Order Update: High-Level Police Review & Festive Security Alert',
      Tamil: 'தமிழக சட்டம் ஒழுங்கு: காவல்துறை அவசர ஆலோசனை மற்றும் பாதுகாப்பு ஏற்பாடுகள்',
      English: 'TN Law & Order Update: High-Level Police Review & Festive Security Measures'
    },
    summary: {
      Thanglish: 'Local crime updates and district-wise security advisories getting high shares.',
      Tamil: 'மாவட்ட வாரியான பாதுகாப்பு நடவடிக்கைகள் மற்றும் முக்கிய செய்திகள் அதிகம் பகிரப்படுகின்றன.',
      English: 'District-wise traffic and security updates seeing high share rates on WhatsApp & FB.'
    }
  },
  {
    id: 'mers-health',
    interestScore: 85,
    volume: '128K searches',
    growth: '+142%',
    category: 'Health & Global',
    tag: 'Alert',
    titles: {
      Thanglish: 'MERS Health Alert & Global News: TN Health Dept Advisory Explained',
      Tamil: 'MERS வைரஸ் எச்சரிக்கை: தமிழக சுகாதாரத்துறை வெளியிட்ட முக்கிய வழிகாட்டுதல்கள்',
      English: 'MERS Health Alert & Global News: TN Health Department Advisory Explained'
    },
    summary: {
      Thanglish: 'Fact-based explainer videos and airport screening news performing well.',
      Tamil: 'உண்மைத் தன்மை கொண்ட விளக்க வீடியோக்கள் மற்றும் விமான நிலைய பரிசோதனை செய்திகளுக்கு வரவேற்பு.',
      English: 'Fact-checked health explainers and travel advisory updates trending strongly.'
    }
  }
];

// Dynamic AI SEO Generator (simulates Gemini AI, ChatGPT, and Meta AI)
function generateSeoKit(topicTitle, language, aiEngine, variationIdx = 0) {
  const engineTone = {
    'Gemini AI': { tag: 'Data-Driven SEO', prefix: '🔥' },
    'ChatGPT (OpenAI)': { tag: 'High-CTR Story', prefix: '⚡' },
    'Meta AI': { tag: 'Viral Social Hook', prefix: '🚨' }
  }[aiEngine] || { tag: 'Smart SEO', prefix: '🔥' };

  const hooks = {
    Thanglish: [
      `${engineTone.prefix} BREAKING: ${topicTitle}! Indha visayam theriyuma?`,
      `${engineTone.prefix} TN News Update: ${topicTitle} - Full Ground Report & Analysis!`,
      `${engineTone.prefix} Ippo Trending: ${topicTitle}! Ungal karuththu enna?`
    ],
    Tamil: [
      `${engineTone.prefix} முக்கிய செய்தி: ${topicTitle} - முழு விவரம் இதோ!`,
      `${engineTone.prefix} நேரலை அலசல்: ${topicTitle}! உங்கள் கருத்து என்ன?`,
      `${engineTone.prefix} பரபரப்பு தகவல்: ${topicTitle} - தமிழக மக்கள் அறிந்துகொள்ள வேண்டியவை!`
    ],
    English: [
      `${engineTone.prefix} BREAKING UPDATE: ${topicTitle} | Full Analysis`,
      `${engineTone.prefix} Trending in Tamil Nadu: ${topicTitle} — What You Need to Know`,
      `${engineTone.prefix} Big Story Today: ${topicTitle} | Drop Your Views Below`
    ]
  };

  const selectedHook = hooks[language][variationIdx % 3];

  if (language === 'Tamil') {
    return {
      instaFb: {
        title: selectedHook,
        description: `${topicTitle} குறித்த லேட்டஸ்ட் தகவல்கள் மற்றும் முழு அரசியல் அலசல்.\n\nஇன்று (டிசம்பர் 25, 2026) தமிழகம் முழுவதும் இந்தச் செய்தி பெரும் விவாதத்தை ஏற்படுத்தியுள்ளது. இதுகுறித்த உங்கள் நேர்மையான கருத்தை கமெண்ட் பகுதியில் பதிவு செய்யுங்கள்!\n\n✅ உடனுக்குடன் செய்திகளுக்கு ஃபாலோ செய்யுங்கள்.\n📲 இந்தப் பதிவை உங்கள் நண்பர்களுடன் பகிரவும்.\n\n[Generated via ${aiEngine} • ${engineTone.tag}]`,
        hashtags: `#TamilNaduNews #TNPolitics #BreakingNewsTamil #TamilNewsToday #ChennaiNews #TVK #DMK #PoliticalAnalysis #Dec25News #ViralTamil`
      },
      ytLong: {
        title: `${selectedHook} | முழு அரசியல் அலசல் & பொதுமக்கள் கருத்து | Dec 25, 2026`,
        description: `வணக்கம் நண்பர்களே! இந்த வீடியோவில் நாம் பார்க்கப் போவது: ${topicTitle}.\n\n📌 முக்கிய சிறப்பம்சங்கள்:\n00:00 - முக்கிய செய்தி அறிமுகம்\n01:30 - பின்னணி மற்றும் முக்கிய அறிக்கைகள்\n04:15 - தமிழக அரசியலில் இதன் தாக்கம்\n07:00 - பொதுமக்கள் மற்றும் நிபுணர்கள் கருத்து\n\n🔔 மேலும் இதுபோன்ற உடனுக்குடன் செய்திகளுக்கு சேனலை Subscribe செய்து Bell Icon-ஐ கிளிக் செய்யவும்.\n\n[Optimized by ${aiEngine}]`,
        hashtags: `#TNPolitics #TamilNews #BreakingNews #TamilNadu #PoliticalDebate #NewsAnalysis`,
        tags: `tamil nadu news, tn politics, breaking news tamil, ${topicTitle.slice(0, 28)}, chennai news today, tamil news live, dec 25 2026 news, political analysis tamil, tvk vs dmk, tamil nadu latest news`
      },
      ytShorts: {
        title: `${engineTone.prefix} ${topicTitle.slice(0, 42)} #shorts`,
        description: `${topicTitle} - 60 நொடிகளில் முழு விவரம்! உங்கள் கருத்தை கமெண்டில் சொல்லுங்கள். #TamilNews #TNPolitics #Shorts`,
        hashtags: `#Shorts #TamilShorts #TNPolitics #BreakingTamil #TrendingNews`,
        tags: `tamil news shorts, tn politics shorts, breaking news tamil, viral tamil shorts, tamil nadu updates`
      }
    };
  }

  if (language === 'English') {
    return {
      instaFb: {
        title: selectedHook,
        description: `Here is the complete breakdown of today's biggest story in Tamil Nadu: ${topicTitle}.\n\nSwipe through the key highlights and public reactions from across Chennai, Madurai, and Coimbatore (Dec 25, 2026). Where do you stand on this issue? Share your opinion in the comments below!\n\n👉 Follow for verified daily Tamil Nadu news & political insights.\n🔁 Share this post with your friends.\n\n[Generated via ${aiEngine} • ${engineTone.tag}]`,
        hashtags: `#TamilNaduNews #TNPolitics #BreakingNewsIndia #ChennaiNews #SouthIndiaPolitics #NewsUpdate #Dec25News #CurrentAffairs #ViralNews`
      },
      ytLong: {
        title: `${selectedHook} | Complete Ground Report & Expert Breakdown`,
        description: `Welcome back! Today we cover the major breaking development in Tamil Nadu: ${topicTitle}.\n\n📌 Chapters:\n00:00 - Breaking Headline Overview\n01:25 - Key Statements & Reactions\n04:10 - Impact on Tamil Nadu Politics\n06:45 - Public Sentiment & Takeaways\n\n🔔 Subscribe for daily fact-checked political news and live updates from Tamil Nadu.\n\n[Optimized by ${aiEngine}]`,
        hashtags: `#TNPolitics #TamilNaduNews #BreakingNews #IndiaNews #PoliticalAnalysis`,
        tags: `tamil nadu news, tn politics, breaking news english, chennai news today, south india news, dec 25 2026, political analysis, tamil nadu latest updates, indian politics`
      },
      ytShorts: {
        title: `${engineTone.prefix} ${topicTitle.slice(0, 44)} #Shorts`,
        description: `Quick 60-second update on ${topicTitle}. Comment your opinion below! #TNPolitics #NewsShorts #TamilNadu`,
        hashtags: `#Shorts #NewsShorts #TNPolitics #BreakingNews #Trending`,
        tags: `tamil nadu shorts, news shorts, breaking news today, tn politics update, viral news shorts`
      }
    };
  }

  // Default: Thanglish
  return {
    instaFb: {
      title: selectedHook,
      description: `${topicTitle} pathina latest updates & full analysis idho!\n\nInniku (Dec 25, 2026) Tamil Nadu muzhuvathum indha vishayam periya debate-ah poitu irukku. Idhu pathi ungaloda honest opinion enna? Comment section-la sollunga! 👇\n\n✅ Daily verified TN news-kku page-ah Follow pannunga.\n📲 Indha post-ah unga friends group-la Share pannunga.\n\n[Generated via ${aiEngine} • ${engineTone.tag}]`,
      hashtags: `#TNPolitics #TamilNews #BreakingNewsTamil #ThanglishNews #ChennaiUpdates #TamilNadu #PoliticalDebate #TVK #DMK #TrendingTN #Dec25News`
    },
    ytLong: {
      title: `${selectedHook} | Full Ground Report & Political Analysis | Dec 25, 2026`,
      description: `Vanakkam nanbargale! Innaiku video-la namma paakka poradhu: ${topicTitle}.\n\n📌 Video Timestamps:\n00:00 - Breaking News Intro\n01:30 - Mukkiya Arikkai & Statements\n04:15 - TN Arasiyal-la idhan thaakkam\n07:00 - Public Opinion & Final Verdict\n\n🔔 Daily updates miss pannama paakka channel-ah Subscribe panni Bell Icon press pannunga.\n\n[Optimized by ${aiEngine}]`,
      hashtags: `#TNPolitics #TamilNews #BreakingNews #TamilNadu #PoliticalAnalysis`,
      tags: `tamil nadu news, tn politics, thanglish news, breaking news tamil, chennai news today, tamil news live, dec 25 2026 news, tvk vs dmk, tamil nadu latest updates, political debate tamil`
    },
    ytShorts: {
      title: `${engineTone.prefix} ${topicTitle.slice(0, 42)} #shorts`,
      description: `${topicTitle} - 60 seconds-la full update! Ungal karuththu enna? Comment pannunga 👇 #TamilNews #TNPolitics #Shorts`,
      hashtags: `#Shorts #TamilShorts #TNPolitics #BreakingTamil #TrendingTN`,
      tags: `tamil news shorts, thanglish shorts, tn politics shorts, breaking news tamil, viral tamil shorts`
    }
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('seo'); // 'dashboard' | 'trends' | 'seo' | 'export'
  const [niche, setNiche] = useState('Political & News');
  const [language, setLanguage] = useState('Thanglish'); // 'Thanglish' | 'Tamil' | 'English'
  const [aiEngine, setAiEngine] = useState('Gemini AI'); // 'Gemini AI' | 'ChatGPT (OpenAI)' | 'Meta AI'
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [notification, setNotification] = useState(null);

  // SEO Studio State
  const [selectedTopicId, setSelectedTopicId] = useState(TRENDING_TOPICS[0].id);
  const [customHeadline, setCustomHeadline] = useState('');
  const [seoPlatform, setSeoPlatform] = useState('instaFb'); // 'instaFb' | 'ytLong' | 'ytShorts'
  const [variationIdx, setVariationIdx] = useState(0);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  // Resolve current topic headline for SEO Studio
  const currentTopicTitle = useMemo(() => {
    if (customHeadline.trim().length > 0) return customHeadline.trim();
    const found = TRENDING_TOPICS.find((t) => t.id === selectedTopicId) || TRENDING_TOPICS[0];
    return found.titles[language];
  }, [customHeadline, selectedTopicId, language]);

  // Dynamically generate SEO Kit
  const seoOutput = useMemo(
    () => generateSeoKit(currentTopicTitle, language, aiEngine, variationIdx),
    [currentTopicTitle, language, aiEngine, variationIdx]
  );

  // Toggle social account
  const toggleAccount = (id) => {
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, connected: !acc.connected } : acc))
    );
  };

  // Trigger Push Notification Toast
  const triggerPeakNotification = () => {
    setNotification({
      title: 'Peak Audience Active Right Now!',
      message:
        language === 'Tamil'
          ? 'உங்கள் பார்வையாளர்கள் இப்போது அதிகம் ஆன்லைனில் உள்ளனர்! அரசியல் & செய்தி பதிவு போட இது சிறந்த நேரம்.'
          : 'Audience active right now! Best time to post Political & News update.',
      timestamp: 'Just now'
    });
  };

  // Auto-dismiss notification
  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(() => setNotification(null), 6500);
    return () => clearTimeout(t);
  }, [notification]);

  // Copy helper with feedback
  const handleCopy = (key, text) => {
    try {
      navigator.clipboard.writeText(text);
    } catch (e) {
      // Fallback ignored inside sandboxed preview
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  // Regenerate AI variation
  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setVariationIdx((prev) => prev + 1);
      setIsRegenerating(false);
    }, 550);
  };

  // Jump from Trending Topic card to SEO Studio
  const openInSeoStudio = (topicId) => {
    setCustomHeadline('');
    setSelectedTopicId(topicId);
    setActiveTab('seo');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard & Alerts', shortLabel: 'Dashboard', icon: LayoutDashboard },
    { id: 'trends', label: 'Trending Topics', shortLabel: 'Trends', icon: Flame },
    { id: 'seo', label: 'AI SEO Studio', shortLabel: 'SEO Studio', icon: Sparkles },
    { id: 'export', label: 'Export APK & EXE', shortLabel: 'Export', icon: Download },
  ];

  const glassCard =
    'bg-slate-900/65 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl shadow-black/25';

  const connectedCount = accounts.filter((a) => a.connected).length;

  // Reusable Copy Button Component
  const CopyBtn = ({ copyId, value, label = 'Copy' }) => {
    const isCopied = copiedKey === copyId;
    return (
      <button
        onClick={() => handleCopy(copyId, value)}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition border ${
          isCopied
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
        }`}
      >
        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        {isCopied ? 'Copied!' : label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#060711] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-100 overflow-x-hidden relative">
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-emerald-500/15 rounded-full blur-[130px]" />
      </div>

      {/* Live Push Notification Toast */}
      {notification && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto sm:w-96 z-50">
          <div className="bg-slate-900/95 backdrop-blur-2xl border border-emerald-400/50 rounded-2xl p-4 shadow-2xl shadow-emerald-500/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    PulseSync Alert • {notification.timestamp}
                  </span>
                  <button
                    onClick={() => setNotification(null)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-bold text-sm text-white mt-0.5">{notification.title}</p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {notification.message}
                </p>
                <button
                  onClick={() => {
                    setNotification(null);
                    setActiveTab('seo');
                  }}
                  className="mt-2.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 text-xs font-semibold text-slate-950 hover:opacity-90 transition"
                >
                  Open AI SEO Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 flex min-h-screen">
        {/* Desktop Sidebar (Windows EXE Style) */}
        <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-slate-950/70 backdrop-blur-xl p-5 shrink-0 justify-between">
          <div>
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-cyan-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                  PulseSync AI
                </h1>
                <p className="text-[11px] text-cyan-400 font-semibold">v2.0 • TN News Edition</p>
              </div>
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'bg-gradient-to-r from-purple-600/30 via-cyan-500/20 to-emerald-500/20 text-white border border-cyan-400/40'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : ''}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-emerald-900/30 to-cyan-900/30 border border-emerald-500/30">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold mb-1.5">
                <Bell className="w-3.5 h-3.5" /> Live Peak Alert
              </div>
              <p className="text-xs text-slate-300 mb-3">
                Test instant push notification for TN Political & News peak hours.
              </p>
              <button
                onClick={triggerPeakNotification}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-xs font-bold text-slate-950 hover:opacity-95 transition flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" /> Simulate Alert
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1.5">
            <div className="flex justify-between">
              <span>Connected</span>
              <span className="text-emerald-400 font-semibold">{connectedCount}/3 Profiles</span>
            </div>
            <div className="flex justify-between">
              <span>Active AI</span>
              <span className="text-cyan-300 font-semibold">{aiEngine}</span>
            </div>
            <div className="flex justify-between">
              <span>Language</span>
              <span className="text-purple-300 font-semibold">{language}</span>
            </div>
          </div>
        </aside>

        {/* Main Content Shell */}
        <main className="flex-1 flex flex-col pb-24 lg:pb-8 min-w-0">
          {/* Top Control Bar (Niche + Language + AI Engine) */}
          <header className="sticky top-0 z-30 backdrop-blur-2xl bg-[#060711]/85 border-b border-white/10 px-4 sm:px-6 py-3.5">
            <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="lg:hidden w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-emerald-400 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
                      PulseSync AI v2.0
                    </h2>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-cyan-400" />
                      Dec 25, 2026 • Tamil Nadu Edition
                    </p>
                  </div>
                </div>
                <button
                  onClick={triggerPeakNotification}
                  className="lg:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold"
                >
                  <Bell className="w-3.5 h-3.5" /> Alert
                </button>
              </div>

              {/* 3 Required Global Controls */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {/* 1. Niche Selector */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 border border-white/10 rounded-xl px-2.5 py-1.5">
                  <Globe className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
                  >
                    <option className="bg-slate-900" value="Political & News">Political & News</option>
                    <option className="bg-slate-900" value="Tech">Tech</option>
                    <option className="bg-slate-900" value="Business">Business</option>
                    <option className="bg-slate-900" value="Entertainment">Entertainment</option>
                  </select>
                </div>

                {/* 2. Language Toggle */}
                <div className="flex items-center bg-slate-900/90 border border-white/10 rounded-xl p-1">
                  <Languages className="w-3.5 h-3.5 text-cyan-400 mx-1.5 hidden sm:block" />
                  {['Thanglish', 'Tamil', 'English'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                        language === lang
                          ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {lang === 'Tamil' ? 'தமிழ்' : lang}
                    </button>
                  ))}
                </div>

                {/* 3. AI Engine Selector */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 border border-purple-500/40 rounded-xl px-2.5 py-1.5">
                  <Bot className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <select
                    value={aiEngine}
                    onChange={(e) => setAiEngine(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-emerald-200 focus:outline-none cursor-pointer"
                  >
                    <option className="bg-slate-900" value="Gemini AI">Gemini AI</option>
                    <option className="bg-slate-900" value="ChatGPT (OpenAI)">ChatGPT (OpenAI)</option>
                    <option className="bg-slate-900" value="Meta AI">Meta AI</option>
                  </select>
                </div>
              </div>
            </div>
          </header>

          {/* Main Workspace Container */}
          <div className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            {/* ================= TAB 1: DASHBOARD & ALERTS ================= */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className={`${glassCard} p-4`}>
                    <p className="text-xs text-slate-400">Active Niche</p>
                    <p className="text-lg font-bold text-white mt-1">{niche}</p>
                    <span className="text-[11px] text-purple-300">Tamil Nadu Audience</span>
                  </div>
                  <div className={`${glassCard} p-4`}>
                    <p className="text-xs text-slate-400">Peak Window 1</p>
                    <p className="text-lg font-bold text-cyan-300 mt-1">4:00 – 6:00 PM IST</p>
                    <span className="text-[11px] text-emerald-400">93% Viewers Active</span>
                  </div>
                  <div className={`${glassCard} p-4`}>
                    <p className="text-xs text-slate-400">Peak Window 2</p>
                    <p className="text-lg font-bold text-emerald-300 mt-1">8:00 – 10:00 PM IST</p>
                    <span className="text-[11px] text-cyan-300">98% Max Activity</span>
                  </div>
                  <div className={`${glassCard} p-4 flex items-center justify-between`}>
                    <div>
                      <p className="text-xs text-slate-400">Selected Engine</p>
                      <p className="text-base font-bold text-white mt-1">{aiEngine}</p>
                      <span className="text-[11px] text-emerald-400">{language} Output Ready</span>
                    </div>
                    <Sparkles className="w-7 h-7 text-cyan-400 opacity-80" />
                  </div>
                </div>

                {/* Connected Accounts Toggle */}
                <div className={`${glassCard} p-5`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-bold text-base text-white">Connected Social Accounts</h3>
                      <p className="text-xs text-slate-400">Toggle accounts to sync live peak timing & SEO distribution</p>
                    </div>
                    <button
                      onClick={triggerPeakNotification}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 text-xs font-bold hover:opacity-90 transition"
                    >
                      <Bell className="w-3.5 h-3.5" /> Simulate Smart Notification
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {accounts.map((acc) => {
                      const Icon = acc.icon;
                      return (
                        <div
                          key={acc.id}
                          className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                            acc.connected
                              ? 'bg-white/[0.04] border-cyan-500/40'
                              : 'bg-slate-950/60 border-white/5 opacity-70'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${acc.accent} flex items-center justify-center shrink-0`}
                            >
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-sm text-white truncate">{acc.name}</p>
                              <p className="text-xs text-slate-400 truncate">
                                {acc.handle} • {acc.followers}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleAccount(acc.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ${
                              acc.connected
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-white/10 text-slate-300 hover:bg-white/15'
                            }`}
                          >
                            {acc.connected ? 'Active' : 'Off'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Peak Audience Active Time Chart */}
                <div className={`${glassCard} p-5`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div>
                      <h3 className="font-bold text-base text-white flex items-center gap-2">
                        <Activity className="w-5 h-5 text-cyan-400" />
                        TN News Audience Active Time (IST)
                      </h3>
                      <p className="text-xs text-slate-400">
                        Best posting slots: 4:00 PM – 6:00 PM IST & 8:00 PM – 10:00 PM IST
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                      Live Tracking
                    </span>
                  </div>

                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={HOURLY_ACTIVITY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="tnPulseGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.55} />
                            <stop offset="50%" stopColor="#06b6d4" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                        <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0f172a',
                            border: '1px solid rgba(255,255,255,0.15)',
                            borderRadius: '12px',
                            fontSize: '12px',
                            color: '#fff'
                          }}
                          formatter={(val) => [`${val}% Viewers Online`, 'Activity']}
                        />
                        <Area type="monotone" dataKey="active" stroke="#10b981" strokeWidth={3} fill="url(#tnPulseGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 2: TRENDING TOPICS ================= */}
            {activeTab === 'trends' && (
              <div className="space-y-5">
                <div className={`${glassCard} p-4 flex flex-wrap items-center justify-between gap-2`}>
                  <div className="flex items-center gap-2 text-sm text-white font-semibold">
                    <Flame className="w-5 h-5 text-pink-400" />
                    Tamil Nadu Political & News Trends — Dec 25, 2026
                  </div>
                  <span className="text-xs text-cyan-300 font-medium">
                    Displaying in {language === 'Tamil' ? 'தமிழ்' : language}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {TRENDING_TOPICS.map((topic) => (
                    <div
                      key={topic.id}
                      className={`${glassCard} p-5 flex flex-col justify-between gap-4 hover:border-cyan-400/50 transition`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[11px] font-semibold">
                              {topic.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-pink-500/15 text-pink-300 text-[10px] font-semibold">
                              {topic.tag}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                            <TrendingUp className="w-3.5 h-3.5" /> {topic.growth}
                          </span>
                        </div>

                        <h3 className="font-bold text-base text-white leading-snug">
                          {topic.titles[language]}
                        </h3>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          {topic.summary[language]}
                        </p>

                        <div className="flex items-center gap-4 mt-4 text-xs">
                          <span className="text-slate-400">
                            Search Trend: <strong className="text-white">{topic.volume}</strong>
                          </span>
                          <span className="text-emerald-300 font-semibold">
                            Interest: {topic.interestScore}% High
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => openInSeoStudio(topic.id)}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-500 text-xs font-bold text-slate-950 hover:opacity-95 transition flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-4 h-4" /> Generate AI SEO Kit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= TAB 3: AI SEO STUDIO (MAIN) ================= */}
            {activeTab === 'seo' && (
              <div className="space-y-6">
                {/* Input / Topic Selection Panel */}
                <div className={`${glassCard} p-5 space-y-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-lg text-white flex items-center gap-2">
                        <Wand2 className="w-5 h-5 text-cyan-400" />
                        AI SEO Studio
                      </h3>
                      <p className="text-xs text-slate-400">
                        Multi-AI ready titles, descriptions, hashtags & YouTube attribute tags in{' '}
                        <span className="text-cyan-300 font-semibold">{language}</span>
                      </p>
                    </div>
                    <button
                      onClick={handleRegenerate}
                      disabled={isRegenerating}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-xs font-bold text-white hover:opacity-90 transition shadow-lg shadow-purple-500/25 disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      {isRegenerating ? 'Generating...' : `Regenerate with ${aiEngine}`}
                    </button>
                  </div>

                  {/* Quick Topic Chips */}
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_TOPICS.map((t) => {
                      const active = !customHeadline.trim() && selectedTopicId === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            setCustomHeadline('');
                            setSelectedTopicId(t.id);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
                            active
                              ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50'
                              : 'bg-slate-950/60 text-slate-400 border-white/10 hover:text-white'
                          }`}
                        >
                          {t.category} ({t.interestScore}%)
                        </button>
                      );
                    })}
                  </div>

                  {/* Custom News Headline Input */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Or type a custom news headline / breaking topic:
                    </label>
                    <input
                      type="text"
                      value={customHeadline}
                      onChange={(e) => setCustomHeadline(e.target.value)}
                      placeholder="e.g., Chennai Metro Phase 2 new update announced today..."
                      className="w-full bg-slate-950/80 border border-white/10 focus:border-cyan-400/60 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Platform Tabs inside SEO Studio */}
                <div className="flex flex-wrap items-center gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-white/10 w-fit">
                  {[
                    { id: 'instaFb', label: 'Instagram & Facebook', icon: Instagram },
                    { id: 'ytLong', label: 'YouTube Long Video', icon: Youtube },
                    { id: 'ytShorts', label: 'YouTube Shorts', icon: Zap },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = seoPlatform === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setSeoPlatform(tab.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                          active
                            ? 'bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-500 text-slate-950 shadow'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Generated SEO Output Cards */}
                <div className="grid grid-cols-1 gap-4">
                  {/* Block 1: Title / Hook */}
                  <div className={`${glassCard} p-5`}>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                        <Type className="w-4 h-4" />
                        {seoPlatform === 'instaFb'
                          ? 'Catchy Post Title / Hook'
                          : seoPlatform === 'ytShorts'
                          ? 'Punchy Short Title (Under 60 chars)'
                          : 'High-CTR YouTube Video Title'}
                      </span>
                      <CopyBtn
                        copyId="title"
                        value={seoOutput[seoPlatform].title}
                        label="Copy Title"
                      />
                    </div>
                    <p className="text-sm sm:text-base font-bold text-white leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-white/5">
                      {seoOutput[seoPlatform].title}
                    </p>
                  </div>

                  {/* Block 2: Description / Caption */}
                  <div className={`${glassCard} p-5`}>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
                        <FileText className="w-4 h-4" />
                        {seoPlatform === 'instaFb'
                          ? 'Full Caption / Description'
                          : 'SEO-Optimized Description'}
                      </span>
                      <CopyBtn
                        copyId="desc"
                        value={seoOutput[seoPlatform].description}
                        label="Copy Description"
                      />
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-white/5">
                      {seoOutput[seoPlatform].description}
                    </pre>
                  </div>

                  {/* Block 3: Trending Hashtags */}
                  <div className={`${glassCard} p-5`}>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                        <Hash className="w-4 h-4" />
                        Trending Hashtags
                      </span>
                      <CopyBtn
                        copyId="hashtags"
                        value={seoOutput[seoPlatform].hashtags}
                        label="Copy Hashtags"
                      />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-emerald-200 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-white/5">
                      {seoOutput[seoPlatform].hashtags}
                    </p>
                  </div>

                  {/* Block 4: Comma-Separated Attribute Tags (YouTube Long & Shorts) */}
                  {(seoPlatform === 'ytLong' || seoPlatform === 'ytShorts') && (
                    <div className={`${glassCard} p-5 border-cyan-500/30`}>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                          <Tag className="w-4 h-4" />
                          Comma-Separated Attribute Tags (Ready for YouTube Studio)
                        </span>
                        <CopyBtn
                          copyId="tags"
                          value={seoOutput[seoPlatform].tags}
                          label="Copy Tags"
                        />
                      </div>
                      <p className="font-mono text-xs text-amber-100 leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-amber-500/20">
                        {seoOutput[seoPlatform].tags}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================= TAB 4: EXPORT APK & EXE ================= */}
            {activeTab === 'export' && (
              <div className="space-y-6">
                <div className={`${glassCard} p-6`}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-cyan-500 to-emerald-500 flex items-center justify-center shrink-0">
                      <Download className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white">
                        Build Real Android APK & Windows EXE Installers
                      </h3>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">
                        Package PulseSync AI v2.0 into standalone mobile and desktop apps using the commands below.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950/70 border border-emerald-500/30">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                        <Smartphone className="w-4 h-4" /> Android APK (Flutter / Capacitor)
                      </div>
                      <p className="text-xs text-slate-400 mb-3">
                        Builds a signed `.apk` with native push notifications via Firebase Cloud Messaging.
                      </p>
                      <div className="flex items-center justify-between bg-black/60 p-2.5 rounded-lg border border-white/10">
                        <code className="text-[11px] text-emerald-300 font-mono">
                          flutter build apk --release
                        </code>
                        <CopyBtn copyId="cmd-apk" value="flutter build apk --release" />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/70 border border-cyan-500/30">
                      <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm mb-2">
                        <Monitor className="w-4 h-4" /> Windows EXE (Flutter / Electron)
                      </div>
                      <p className="text-xs text-slate-400 mb-3">
                        Generates a standalone Windows desktop `.exe` with system-tray peak time alerts.
                      </p>
                      <div className="flex items-center justify-between bg-black/60 p-2.5 rounded-lg border border-white/10">
                        <code className="text-[11px] text-cyan-300 font-mono">
                          flutter build windows --release
                        </code>
                        <CopyBtn copyId="cmd-exe" value="flutter build windows --release" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${glassCard} p-6`}>
                  <h4 className="font-bold text-base text-white mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    Required Production API Keys
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {[
                      { name: 'Gemini API Key', desc: 'Google AI Studio — Multi-lingual Tamil & Thanglish SEO generation' },
                      { name: 'OpenAI API Key', desc: 'ChatGPT (GPT-4o) — High-CTR YouTube titles & story hooks' },
                      { name: 'Meta Graph API', desc: 'Instagram Business & Facebook Page insights + Meta AI' },
                      { name: 'YouTube Data API v3', desc: 'Live regional trending topics & Shorts/Video analytics' }
                    ].map((api) => (
                      <div key={api.name} className="p-3.5 rounded-xl bg-slate-950/60 border border-white/10">
                        <p className="font-bold text-white flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {api.name}
                        </p>
                        <p className="text-slate-400 mt-1">{api.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation (Android APK Style) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-2xl border-t border-white/10 px-2 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
                active ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-semibold">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}