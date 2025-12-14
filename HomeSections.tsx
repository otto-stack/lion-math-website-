import React from 'react';
import { CheckCircle, Star, BookOpen, Calculator, MessageCircle, ChevronRight, GraduationCap, Award, Instagram, TrendingUp } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const ENROLL_LINK = "https://wa.link/b4a0bh";
const WHATSAPP_LINK = "https://wa.link/b4a0bh";

export const Hero = () => {
    return (
        <section className="relative min-h-[100dvh] flex items-center pt-24 pb-12 hero-bg overflow-hidden bg-[#1A1A1A]" id="home">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#1A1A1A] z-0"></div>
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-12 items-center">
                    <div className="text-white space-y-6 md:space-y-8 text-center md:text-left order-2 md:order-1">
                        <ScrollReveal delay={100}>
                            <div className="inline-block bg-[#C5A059]/20 border border-[#C5A059] text-[#C5A059] px-4 py-1.5 rounded text-xs md:text-sm font-bold tracking-widest uppercase mb-2">
                                HKDSE 數學科導師 LION SIR
                            </div>
                        </ScrollReveal>
                        
                        <ScrollReveal delay={200}>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight drop-shadow-lg">
                                <span className="text-[#C5A059]">系出名門</span> <br className="hidden md:block" />
                                <span className="text-white">專科專教</span>
                            </h1>
                        </ScrollReveal>
                        
                        <ScrollReveal delay={300}>
                            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 font-light italic">
                                "VENI, VIDI, VICI"<br/>
                                <span className="text-sm not-italic text-gray-400 mt-2 block font-normal tracking-wide">我來，我見，我征服</span>
                            </p>
                        </ScrollReveal>
                        
                        <ScrollReveal delay={400}>
                            <div className="space-y-4 py-6 border-t border-b border-white/10 md:border-y-0 md:border-l-4 md:border-[#C5A059] md:pl-6 max-w-sm mx-auto md:mx-0">
                                <p className="flex items-center justify-center md:justify-start text-gray-200 text-sm md:text-base">
                                    <CheckCircle size={16} className="text-[#C5A059] mr-3 shrink-0" />
                                    <span>業內首位「00後」數學導師</span>
                                </p>
                                
                                <div className="flex items-center justify-center md:justify-start bg-[#C5A059]/10 p-2.5 rounded-lg -mx-2 md:mx-0 md:-ml-2 md:pl-3 border border-[#C5A059]/30 shadow-[0_0_15px_rgba(197,160,89,0.2)]">
                                    <Star size={20} className="text-[#C5A059] mr-3 shrink-0 fill-[#C5A059]" />
                                    <span className="text-white font-bold text-base md:text-lg tracking-wide">
                                        5 年 DSE Core x M2 <span className="text-[#C5A059] text-xl ml-1">全奪 5**</span>
                                    </span>
                                </div>

                                <p className="flex items-center justify-center md:justify-start text-gray-200 text-sm md:text-base">
                                    <CheckCircle size={16} className="text-[#C5A059] mr-3 shrink-0" />
                                    <span>香港大學精算及金融雙主修 (Dean's Honors)</span>
                                </p>
                                <p className="flex items-center justify-center md:justify-start text-gray-200 text-sm md:text-base">
                                    <CheckCircle size={16} className="text-[#C5A059] mr-3 shrink-0" />
                                    <span>創下 MC 卷 45/45 滿分記錄</span>
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={500}>
                            <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full max-w-sm mx-auto md:mx-0">
                                <a href={ENROLL_LINK} target="_blank" rel="noopener noreferrer" className="flex-1 bg-[#C5A059] hover:bg-white hover:text-[#1A1A1A] text-white text-center px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg shadow-[#C5A059]/20 active:scale-95">
                                    立即報讀
                                </a>
                                <button onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })} className="flex-1 border border-white/30 backdrop-blur-sm hover:bg-white hover:text-black text-white text-center px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 active:scale-95">
                                    查看課程資訊
                                </button>
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="relative flex justify-center md:justify-end order-1 md:order-2 w-full max-w-sm md:max-w-md mx-auto">
                        <ScrollReveal delay={600} className="w-full">
                            <div className="relative w-4/5 md:w-full aspect-square mx-auto">
                                <div className="absolute -inset-4 bg-[#C5A059]/20 rounded-full blur-3xl animate-pulse"></div>
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#1A1A1A] md:transform md:rotate-3 hover:rotate-0 transition-transform duration-500 bg-white">
                                     {/* Placeholder for the Cartoon Lion image */}
                                     <img 
                                        src="https://picsum.photos/600/600?random=1" 
                                        alt="Lion Sir Cartoon" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const PainPoints = () => {
    return (
        <section className="py-20 bg-white" id="about">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">
                    <div className="w-full md:w-1/2">
                        <ScrollReveal>
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl group mx-auto max-w-lg md:max-w-none">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
                                {/* Placeholder for Classroom image */}
                                <img 
                                    src="https://picsum.photos/800/600?random=2" 
                                    alt="Student Studying" 
                                    className="w-full h-64 sm:h-80 md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute bottom-6 left-6 z-20 text-white">
                                    <p className="font-bold text-xl md:text-2xl mb-1">專注．奮鬥</p>
                                    <p className="text-sm md:text-base opacity-90 font-light">我們的課堂實況</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                    
                    <div className="w-full md:w-1/2 space-y-6 md:space-y-8 text-center md:text-left">
                        <ScrollReveal delay={200}>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
                                你是否也曾在數學科<br className="hidden md:block"/>
                                <span className="text-red-600 inline-block border-b-4 border-red-600 pb-1 mt-1 md:mt-0">屢遇失敗？</span>
                            </h2>
                        </ScrollReveal>
                        
                        <ScrollReveal delay={300}>
                            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    「我中四時曾經因為不清楚技巧與概念，在題目上浪費大量時間，成績差到被老師當眾取笑...」
                                </p>
                                <p>
                                    你也許正如當年的我，渴望進步卻欠缺一盞明燈。
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={400}>
                            <div className="bg-[#F9F9F9] p-6 md:p-8 rounded-2xl border-t-4 md:border-t-0 md:border-l-4 border-[#C5A059] shadow-sm">
                                <h4 className="font-bold text-[#1A1A1A] text-xl mb-3 flex items-center justify-center md:justify-start">
                                    <Star size={24} className="text-[#C5A059] mr-2 fill-current" />
                                    Lion Sir 的承諾
                                </h4>
                                <p className="text-gray-700 leading-relaxed text-center md:text-left">
                                    我曾付出 120% 的努力鑽研解題方法，現在，我將用這套原創技巧，帶領你像獅子般克服困難，由底子不好一步步走向草原之王的位置。
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const About = () => {
    return (
        <section className="py-20 bg-[#1A1A1A] text-white relative">
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-[#1A1A1A]"></div>
            <div className="absolute top-20 right-0 w-72 h-72 bg-[#C5A059] rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse"></div>

            <div className="container mx-auto px-6 relative z-10 pt-10">
                <ScrollReveal>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#C5A059] font-bold tracking-widest uppercase text-sm">About Lion Sir</span>
                        <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">系出名門 <span className="text-[#C5A059]">實戰王者</span></h2>
                        <p className="text-gray-400">從中四的挫折到 DSE 的頂峰，這不只是一份履歷，更是一段奮鬥的見證。</p>
                    </div>
                </ScrollReveal>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <ScrollReveal delay={200}>
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 rounded-full bg-white p-1 border-2 border-[#C5A059] overflow-hidden mr-4 shadow-lg shrink-0">
                                    {/* Placeholder for Tutor Avatar */}
                                    <img src="https://picsum.photos/600/600?random=1" alt="Lion Sir Avatar" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Lion Sir</h3>
                                    <p className="text-[#C5A059] text-sm">HKDSE 數學科導師</p>
                                </div>
                            </div>
                            
                            <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base">
                                <p>
                                    <strong>「為何叫獅子數學？」</strong>
                                </p>
                                <p>
                                    獅子在成為百獸之王前，幼獅階段經歷了無數痛苦與挫折。正如我當年在數學科屢遇失敗，但我深信：<strong>「VENI, VIDI, VICI」</strong>（我來，我見，我征服）。
                                </p>
                                <p>
                                    曾經被嘲笑的經歷，令我決心付出超過 120% 的努力鑽研。我希望我的學生也能如獅子般，即便底子不好，只要願意克服困難，都能一步步登上頂峰，成為真正的王者。
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={400}>
                        <div className="space-y-8">
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                                    <GraduationCap className="text-[#C5A059] mr-3" />
                                    頂尖學歷背景
                                </h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start bg-[#C5A059]/10 p-3 rounded-xl border border-[#C5A059]/30">
                                        <Star size={20} className="text-[#C5A059] mr-3 mt-1 shrink-0 fill-[#C5A059]" />
                                        <span className="text-white font-bold text-lg">
                                            連續 5 年親身應戰 DSE <span className="text-[#C5A059]">全奪 5**</span>
                                        </span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                        <span className="text-gray-300">香港大學精算及金融雙主修 (Double-Major)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                        <span className="text-gray-300">獲頒 Dean's Honors List (院長榮譽錄)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                        <span className="text-gray-300">正考取北美精算師協會 (ASA) 精算師執業資格</span>
                                    </li>
                                    <li className="flex items-start">
                                        <CheckCircle size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                        <span className="text-gray-300">曾任教大學統計學及工程數學課程的學生</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="relative group">
                                <div className="absolute -inset-2 bg-[#C5A059]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                                    {/* Placeholder for Certificate */}
                                    <img 
                                        src="https://picsum.photos/600/400?random=3" 
                                        alt="DSE 5** Certificate" 
                                        className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                                        <div className="flex items-center text-white">
                                            <Award className="text-[#C5A059] mr-2" />
                                            <span className="font-bold">DSE 數學科 5** 實力鐵證</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export const Features = () => {
    const featureList = [
        {
            icon: <BookOpen size={32} />,
            title: "獨家原創筆記",
            desc: "化繁為簡，筆記內包含大量「Lion's Remarks」，精準指出學生常犯錯誤與陷阱。內容豐富，助你培養數感。",
            image: "https://picsum.photos/400/300?random=4",
            hasImage: true,
            link: false
        },
        {
            icon: <Calculator size={32} />,
            title: "概念 x 技巧",
            desc: (
                <>
                    獨門 <strong className="text-[#C5A059]">百解 Program</strong>。
                    用咗之後，真係快過全香港 99.9% 中學生！唔洗用腦諗就直出答案，對我哋黎講係缺一不可。
                </>
            ),
            hasImage: false,
            link: false
        },
        {
            icon: <MessageCircle size={32} />,
            title: "無限支援",
            desc: "設有 WhatsApp 問書服務，由 Lion Sir 親自錄音或文字回覆，絕非助教代勞，保證問到識為止。",
            link: true,
            hasImage: false
        }
    ];

    return (
        <section className="py-20 md:py-24 bg-gray-50" id="features">
            <div className="container mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                        <span className="text-[#C5A059] font-bold tracking-widest uppercase text-xs md:text-sm">Why Choose Us</span>
                        <h2 className="text-2xl md:text-4xl font-black text-gray-900 mt-2">拒絕神技 概念為本 原創技巧</h2>
                        <div className="w-16 md:w-20 h-1.5 bg-[#C5A059] mx-auto mt-4 rounded-full"></div>
                    </div>
                </ScrollReveal>

                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {featureList.map((item, idx) => (
                        <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                            <div 
                                className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group h-full"
                            >
                                <div className="w-16 h-16 bg-[#F9F9F9] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#C5A059] transition-colors duration-300 transform group-hover:rotate-6">
                                    <div className="text-[#C5A059] group-hover:text-white transition-colors">
                                        {item.icon}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                <div className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                                    {item.desc}
                                </div>
                                
                                {item.hasImage && (
                                    <div className="mt-auto w-full aspect-video rounded-xl overflow-hidden bg-gray-200 shadow-inner">
                                        <img 
                                            src={item.image} 
                                            alt={item.title} 
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                )}

                                {item.link && (
                                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center text-[#C5A059] font-bold hover:underline bg-[#C5A059]/10 px-4 py-2 rounded-lg transition-colors hover:bg-[#C5A059] hover:text-white">
                                        試下問書 <ChevronRight size={16} className="ml-1" />
                                    </a>
                                )}
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const Results = () => {
    // Placeholder images - in a real scenario, these would be the uploaded feedback screenshots
    const resultImages = [
        "https://picsum.photos/400/500?random=5",
        "https://picsum.photos/400/500?random=6", 
        "https://picsum.photos/400/500?random=7", 
        "https://picsum.photos/400/500?random=8"
    ];

    const testimonials = [
        {
            name: "Jasmine",
            grade: "Lv 3 → 5*",
            content: "Lion sir 嘅堂會操好多題目... 唔識嘅題目 Lion sir 就會好快覆，由唔明講到明，幫左我超多！"
        },
        {
            name: "Retaker",
            grade: "3 → 5",
            content: "超級努力的學生，從 F6 先開始跟起，用咗半年時間，最後 3 升 5。"
        },
        {
            name: "Student",
            grade: "Lv 3 → 5",
            content: "真係快過全香港 99.9% 中學生！！真係唔洗用腦諗就直出答案，你嘅每條 program 對我嚟講都係缺一不可。"
        }
    ];

    return (
        <section className="py-20 md:py-24 bg-[#1A1A1A] text-white relative overflow-hidden" id="results">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A059] opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900 opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-12 md:gap-16">
                    <div className="w-full md:w-1/2 space-y-8 md:space-y-10">
                        <ScrollReveal>
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">實戰見證 <br className="md:hidden" /><span className="text-[#C5A059]">奪星首選</span></h2>
                                <p className="text-gray-400 text-sm md:text-base">數據不會說謊，我們的學生成績就是最好的證明。</p>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            {[
                                { val: "TOP 15", desc: "Mock Exam 600+考生中排名" },
                                { val: "45/45", desc: "MC 卷超高分戰績" },
                                { val: "90%+", desc: "整體學生升Grade率" },
                                { val: "UP 3+", desc: "重讀生半年升3個Grade" }
                            ].map((stat, i) => (
                                <ScrollReveal key={i} delay={i * 100}>
                                    <div className="bg-white/5 p-4 md:p-6 rounded-xl border border-white/10 hover:border-[#C5A059]/50 transition-colors">
                                        <div className="text-2xl md:text-3xl font-black text-[#C5A059] mb-1">{stat.val}</div>
                                        <div className="text-xs md:text-sm text-gray-300 leading-snug">{stat.desc}</div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>

                        <ScrollReveal delay={400}>
                            <div className="space-y-6">
                                {testimonials.map((t, i) => (
                                    <div key={i} className="bg-white/10 p-5 rounded-xl border-l-4 border-[#C5A059] relative overflow-hidden">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-white">{t.name}</span>
                                            <span className="bg-[#C5A059] text-black text-xs font-bold px-2 py-1 rounded flex items-center">
                                                <TrendingUp size={12} className="mr-1" /> {t.grade}
                                            </span>
                                        </div>
                                        <p className="text-gray-300 text-sm italic leading-relaxed">
                                            "{t.content}"
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="w-full md:w-1/2 flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-3 md:gap-4 w-full">
                            {resultImages.map((img, i) => (
                                <ScrollReveal key={i} delay={i * 150} className={`w-full ${i % 2 === 1 ? 'md:translate-y-6' : ''}`}>
                                    <div className="bg-white p-2 rounded-xl transform transition-all duration-300 hover:scale-105 shadow-xl">
                                        <img 
                                            src={img} 
                                            alt={`Student Review ${i+1}`} 
                                            className="w-full h-32 sm:h-40 md:h-48 object-cover rounded-lg"
                                        />
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const Courses = () => {
    const courses = [
        {
            title: "S4-S5 王者常規系列",
            subtitle: "Regular Series",
            desc: "打穩地基，從零開始教學，新手視角拆解概念。適合補底及清概念的同學。",
            tags: ["中四", "中五", "補底"],
            price: "$950",
            featured: false
        },
        {
            title: "S6 Masterclass 精讀課程",
            subtitle: "LQ & MC",
            desc: "針對 LQ 卷一得分位及 MC 卷二速解技巧。教授超過 100+ 種題型。",
            tags: ["中六", "技巧", "Program"],
            featured: true,
            price: "$950"
        },
        {
            title: "S6 Ultimate Class 煉獄操卷",
            subtitle: "Drilling Series",
            desc: "地獄式高強度操練，目標直指 5**。包含 Mock Exam 及詳細改卷。",
            tags: ["中六", "奪星", "操練"],
            price: "$950",
            featured: false
        }
    ];

    return (
        <section className="py-20 md:py-24 bg-white" id="courses">
            <div className="container mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                        <span className="text-[#C5A059] font-bold tracking-widest uppercase text-xs md:text-sm">Curriculum</span>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">完整課程體系</h2>
                        <p className="text-gray-500 mt-4 text-sm md:text-base px-4">針對不同目標與程度，量身打造的奪星之路</p>
                    </div>
                </ScrollReveal>

                <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-lg mx-auto md:max-w-none">
                    {courses.map((course, index) => (
                        <ScrollReveal key={index} delay={index * 150} className="h-full">
                            <div 
                                className={`relative rounded-3xl p-6 md:p-8 border flex flex-col transition-all duration-300 h-full ${course.featured ? 'border-[#C5A059] bg-white shadow-xl md:scale-105 z-10 ring-4 ring-[#C5A059]/10' : 'border-gray-100 bg-gray-50 hover:shadow-lg'}`}
                            >
                                {course.featured && (
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#C5A059] text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider shadow-md">
                                        POPULAR
                                    </div>
                                )}
                                <div className="text-[#C5A059] font-bold text-xs md:text-sm tracking-wide mb-2 uppercase">{course.subtitle}</div>
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{course.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{course.desc}</p>
                                
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {course.tags.map(tag => (
                                        <span key={tag} className="bg-gray-200/70 text-gray-600 text-xs px-2.5 py-1 rounded-md font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                
                                <div className="pt-6 border-t border-gray-200/60 mt-auto">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <span className="text-gray-500 text-xs md:text-sm">每期 4 堂</span>
                                        <span className="text-2xl md:text-3xl font-black text-gray-900">{course.price}</span>
                                    </div>
                                    <div className="text-right text-xs text-gray-400 mb-4 transform -mt-1">
                                        * 詳細價錢以IG post公布為準
                                    </div>
                                    <a href={ENROLL_LINK} target="_blank" rel="noopener noreferrer" className={`block w-full text-center py-3.5 rounded-xl font-bold transition-transform active:scale-95 shadow-md ${course.featured ? 'bg-[#C5A059] text-white hover:bg-[#D4AF37]' : 'bg-gray-900 text-white hover:bg-gray-700'}`}>
                                        立即報讀
                                    </a>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <div className="text-center mt-12 md:mt-16">
                    <ScrollReveal delay={500}>
                         <a href={ENROLL_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-[#C5A059] font-bold hover:underline text-sm md:text-base">
                            查看詳細課程時間表 <ChevronRight size={18} className="ml-1" />
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export const IGShowcase = () => {
    return (
        <section className="py-20 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-6 text-center">
                <ScrollReveal>
                    <div className="mb-10">
                        <span className="text-[#C5A059] font-bold tracking-widest uppercase text-xs md:text-sm">Follow Us</span>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-4">緊貼最新資訊</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
                            追蹤我們的 Instagram，第一時間獲取最新考試 Tip 題、免費資源派發消息及課程獨家優惠！
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                    <div className="relative max-w-sm mx-auto mb-10 group">
                        <div className="absolute -inset-1 bg-gradient-to-tr from-[#C5A059] to-[#D4AF37] rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative">
                            <img 
                                src="https://picsum.photos/400/600?random=10" 
                                alt="Lion Math Instagram" 
                                className="rounded-2xl shadow-2xl w-full border border-gray-100"
                            />
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={400}>
                    <a 
                        href="https://www.instagram.com/dselion.math/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                        <Instagram className="mr-2" size={20} />
                        立即 Follow @dselion.math
                    </a>
                </ScrollReveal>
            </div>
        </section>
    );
};
