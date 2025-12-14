import React from 'react';
import { ArrowLeft, Check, X, CheckCircle, Book, FileText, Zap, Clock, PenTool, Video, MessageCircle, Layers, ChevronRight, Download, FileSignature } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { PageProps } from '../types';

const ENROLL_LINK = "https://wa.link/b4a0bh";
const BROCHURE_PDF_LINK = "https://drive.google.com/drive/folders/1zv0BEpfFzZkzWeOz6OpnWUNpBTA3_IPF?usp=sharing";
const GOOGLE_FORM_LINK = "https://bio.link/dselionmath?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnx0pHGWAnDcPI-aRjLpPg7IsLqZdNN8NAAgiZcJku11v2sjHMcTmUmM1N-SU_aem_L2kueKHmr5OtLeKT2ZSOgA";
const WHATSAPP_LINK = "https://wa.link/b4a0bh";

export const ComparisonPage: React.FC<PageProps> = ({ onBack }) => {
    return (
        <section className="py-24 bg-white min-h-screen">
            <div className="container mx-auto px-6">
                <ScrollReveal>
                    <div className="mb-12 relative">
                        <button 
                            onClick={onBack}
                            className="flex items-center text-[#C5A059] font-bold hover:underline mb-4 md:mb-0 md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2 z-10"
                        >
                            <ArrowLeft size={20} className="mr-2" /> 返回
                        </button>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 flex flex-wrap items-center justify-center gap-3 text-center">
                            學習模式 
                            <span className="inline-block text-white bg-[#D93025] px-4 py-1 rounded shadow-md skew-x-[-10deg]">
                                <span className="inline-block skew-x-[10deg]">與眾不同</span>
                            </span>
                        </h2>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                    <div className="max-w-5xl mx-auto overflow-hidden rounded-3xl shadow-2xl border border-gray-100">
                        {/* Table Header */}
                        <div className="flex text-white text-center">
                            <div className="w-[15%] md:w-[8%] bg-white shrink-0"></div>
                            <div className="flex-1 bg-[#C5A059] py-6 flex flex-col justify-center items-center relative overflow-hidden">
                                <div className="relative z-10">
                                    <div className="text-lg md:text-2xl font-black tracking-wider">LION MATH</div>
                                    <div className="text-xs md:text-sm opacity-90 mt-1">獅子數學補習室</div>
                                </div>
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] md:text-xs px-3 py-1 rounded-bl-xl font-bold">奪星之選</div>
                            </div>
                            <div className="flex-1 bg-gray-500 py-6 flex flex-col justify-center items-center">
                                <div className="text-lg md:text-2xl font-black tracking-wider text-gray-100">坊間一般</div>
                                <div className="text-xs md:text-sm opacity-80 mt-1 text-gray-200">數學補習班</div>
                            </div>
                        </div>

                        {/* Table Rows */}
                        {[
                            {
                                title: "精準教學",
                                lion: ["釐清概念 + 原創技巧，以不變應萬變", "獨家編寫計數機 Program，速度快人一步", "試題庫包含 40 年 Past Paper 及名校試題"],
                                others: ["死記硬背「神技」，題目稍變即死", "使用坊間罐頭 Program，功能單一", "練習題目過淺或與 DSE 脫節"]
                            },
                            {
                                title: "針對訓練",
                                lion: ["100% 評卷員視角詳細改卷，指出失分位", "筆記收錄 \"Lion's Remarks\" 踢爆常犯錯誤", "定期高強度測驗與模擬試 (Mock)"],
                                others: ["僅提供分數，缺乏具體改進建議", "照書讀，未針對學生盲點", "缺乏實戰操練機會"]
                            },
                            {
                                title: "支援配套",
                                lion: ["Lion Sir 親自 WhatsApp 錄音/文字回覆", "彈性補堂安排 (Video / Zoom Live)", "課後無限支援，跟進進度"],
                                others: ["助教代覆，甚至「已讀不回」", "補堂限制多，缺乏彈性", "上完堂即與導師斷聯"]
                            }
                        ].map((section, idx) => (
                            <div key={idx} className="flex border-b border-gray-100 last:border-0 min-h-[180px]">
                                <div className="w-[15%] md:w-[8%] bg-gray-50 flex items-center justify-center p-2 border-r border-gray-200 shrink-0">
                                    <div className="writing-vertical-lr text-gray-400 font-black text-lg md:text-xl tracking-widest whitespace-nowrap">
                                        {section.title}
                                    </div>
                                </div>

                                <div className="flex-1 p-4 md:p-8 bg-[#C5A059]/5 flex flex-col justify-center space-y-4 border-r border-dashed border-[#C5A059]/30">
                                    {section.lion.map((item, i) => (
                                        <div key={i} className="flex items-start">
                                            <div className="bg-[#C5A059] rounded-full p-1 mr-3 mt-0.5 shrink-0 shadow-sm">
                                                <Check size={12} className="text-white" strokeWidth={4} />
                                            </div>
                                            <span className="text-gray-800 font-bold text-sm md:text-base leading-snug">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex-1 p-4 md:p-8 bg-gray-50 flex flex-col justify-center space-y-4">
                                    {section.others.map((item, i) => (
                                        <div key={i} className="flex items-start opacity-70">
                                            <div className="bg-red-500 rounded-full p-1 mr-3 mt-0.5 shrink-0 shadow-sm">
                                                <X size={12} className="text-white" strokeWidth={4} />
                                            </div>
                                            <span className="text-gray-500 font-medium text-sm md:text-base leading-snug">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
                
                <div className="mt-12 text-center">
                    <ScrollReveal delay={400}>
                        <a 
                            href={ENROLL_LINK}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center bg-[#C5A059] hover:bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                        >
                            體驗與眾不同的教學，立即報讀
                            <ChevronRight className="ml-2" />
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export const MaterialsPage: React.FC<PageProps> = ({ onBack }) => {
    const materials = [
        {
            title: "精美主筆記 & 附加筆記",
            desc: "設計簡潔不沉悶，中英對照。針對考試編寫，涵蓋課題概念及題型。特定課題附送附加筆記深化概念。",
            icon: <Book size={32} className="text-white" />,
            color: "bg-[#C5A059]"
        },
        {
            title: "40年歷屆試題合集",
            desc: "精選近 40 年最值得做的試題 (CE + AL 非 Out-syl)，按課題分類，熟習考評局出題思路。",
            icon: <FileText size={32} className="text-white" />,
            color: "bg-blue-600"
        },
        {
            title: "地獄/精選操練題目",
            desc: "包含海量長題目與 MC，按難度劃分。題目 100% 貼準考評 (DSE/名校改編)，適合實戰。",
            icon: <Zap size={32} className="text-white" />,
            color: "bg-red-600"
        },
        {
            title: "課前測驗 (Quiz)",
            desc: "無預警不定時測驗，數分鐘時間鞏固並重溫上一堂所學概念，鼓勵每週溫習。",
            icon: <Clock size={32} className="text-white" />,
            color: "bg-purple-600"
        },
        {
            title: "課堂功課",
            desc: "每期設有特定功課，完成後通過 WhatsApp 發送給導師批改，鞏固所學。",
            icon: <PenTool size={32} className="text-white" />,
            color: "bg-green-600"
        },
        {
            title: "額外課堂影片",
            desc: "部分課題設有額外影片，示範完整題目做法或涵蓋更深題目，掃描筆記 QR Code 即可收看。",
            icon: <Video size={32} className="text-white" />,
            color: "bg-orange-500"
        },
        {
            title: "無限問書服務",
            desc: "直接 WhatsApp Lion Sir，親自錄音/文字回覆。不經助教，保證問到識為止。",
            icon: <MessageCircle size={32} className="text-white" />,
            color: "bg-teal-500"
        },
        {
            title: "Last-Minute Summary",
            desc: "每期附送一頁重點懶人包，囊括該期課題重點、陷阱位，臨考前數分鐘必備。",
            icon: <Layers size={32} className="text-white" />,
            color: "bg-indigo-600"
        }
    ];

    return (
        <section className="py-24 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="mb-12">
                    <button 
                        onClick={onBack}
                        className="flex items-center text-[#C5A059] font-bold hover:underline mb-6"
                    >
                        <ArrowLeft size={20} className="mr-2" /> 返回首頁
                    </button>
                    <ScrollReveal>
                        <div className="text-center max-w-3xl mx-auto">
                            <span className="text-[#C5A059] font-bold tracking-widest uppercase text-sm">Exclusive Materials</span>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">全方位課程配套</h2>
                            <div className="w-20 h-1.5 bg-[#C5A059] mx-auto mt-6 rounded-full"></div>
                            <p className="text-gray-500 mt-6 text-lg">
                                我們提供的不只是補習，而是一套完整的奪星系統，助你全方位提升。
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {materials.map((item, idx) => (
                        <ScrollReveal key={idx} delay={idx * 100} className="h-full">
                            <div 
                                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group relative overflow-hidden h-full"
                            >
                                <div className={`absolute top-0 right-0 w-24 h-24 ${item.color} opacity-5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-700`}></div>
                                
                                <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
                                    {item.icon}
                                </div>
                                
                                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed relative z-10">
                                    {item.desc}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <ScrollReveal delay={800}>
                        <a 
                            href={ENROLL_LINK}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center bg-[#1A1A1A] hover:bg-[#333] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            立即報名，獲取所有配套
                            <ChevronRight className="ml-2" />
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export const EnrollmentPage: React.FC<PageProps> = ({ onBack }) => {
    return (
        <section className="py-24 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="mb-10">
                    <button 
                        onClick={onBack}
                        className="flex items-center text-[#C5A059] font-bold hover:underline mb-6"
                    >
                        <ArrowLeft size={20} className="mr-2" /> 返回首頁
                    </button>
                    <ScrollReveal>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 text-center mb-4">
                            報名補習流程
                        </h2>
                        <p className="text-gray-500 text-center text-lg">
                            簡單兩步，開啟您的奪星之旅
                        </p>
                    </ScrollReveal>
                </div>

                <div className="space-y-6">
                    <ScrollReveal delay={100}>
                        <a 
                            href={GOOGLE_FORM_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group relative overflow-hidden"
                        >
                            <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#C5A059] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                            <div className="flex items-center">
                                <div className="bg-[#C5A059]/10 p-4 rounded-full mr-6 group-hover:bg-[#C5A059] transition-colors duration-300">
                                    <FileSignature size={32} className="text-[#C5A059] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#C5A059] transition-colors">1. 填寫報名表格</h3>
                                    <p className="text-gray-500 text-sm">點擊此處填寫 Google Form，我們將盡快確認您的報名。</p>
                                </div>
                                <ChevronRight className="ml-auto text-gray-300 group-hover:text-[#C5A059] transition-colors duration-300 transform group-hover:translate-x-1" size={24} />
                            </div>
                        </a>
                    </ScrollReveal>

                    <ScrollReveal delay={200}>
                        <a 
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group relative overflow-hidden"
                        >
                            <div className="absolute left-0 top-0 bottom-0 w-2 bg-green-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                            <div className="flex items-center">
                                <div className="bg-green-100 p-4 rounded-full mr-6 group-hover:bg-green-500 transition-colors duration-300">
                                    <MessageCircle size={32} className="text-green-600 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">2. WhatsApp 查詢課程詳情</h3>
                                    <p className="text-gray-500 text-sm">如有任何疑問，歡迎直接 WhatsApp 聯絡 Lion Sir。</p>
                                </div>
                                <ChevronRight className="ml-auto text-gray-300 group-hover:text-green-500 transition-colors duration-300 transform group-hover:translate-x-1" size={24} />
                            </div>
                        </a>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export const BrochurePage: React.FC<PageProps> = ({ onBack }) => {
    return (
        <section className="py-24 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-10">
                    <button 
                        onClick={onBack}
                        className="flex items-center text-[#C5A059] font-bold hover:underline mb-6"
                    >
                        <ArrowLeft size={20} className="mr-2" /> 返回首頁
                    </button>
                    <ScrollReveal>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 flex items-center mb-4">
                            <FileText className="mr-3 text-[#C5A059]" size={36} /> 課程章程與時間表
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            這份文件包含了所有課程的詳細介紹、教學進度表 (Syllabus) 以及上課時間安排。建議所有同學下載並詳細閱讀。
                        </p>
                    </ScrollReveal>
                </div>

                <ScrollReveal delay={200}>
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                        <div className="w-full md:w-1/3 bg-[#1A1A1A] p-8 flex flex-col justify-center items-center text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059] rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
                            <FileText size={80} className="text-white/20 mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">LION MATH</h3>
                            <p className="text-[#C5A059] font-medium">課程章程 2025-26</p>
                            <div className="mt-8 text-xs text-gray-400">PDF Document</div>
                        </div>
                        
                        <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">下載完整章程</h3>
                            <ul className="space-y-3 mb-8 text-gray-600">
                                <li className="flex items-center">
                                    <CheckCircle size={18} className="text-[#C5A059] mr-2" />
                                    <span>詳細課程大綱與教學目標</span>
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle size={18} className="text-[#C5A059] mr-2" />
                                    <span>最新上課時間表 (Timetable)</span>
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle size={18} className="text-[#C5A059] mr-2" />
                                    <span>學費說明</span>
                                </li>
                            </ul>
                            
                            <a 
                                href={BROCHURE_PDF_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center bg-[#C5A059] hover:bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-95 w-full md:w-auto"
                            >
                                <Download className="mr-2" size={20} />
                                下載 / 查看 PDF
                            </a>
                            <p className="text-xs text-gray-400 mt-4 text-center md:text-left">
                                * 檔案格式為 PDF，建議使用平板或電腦閱讀
                            </p>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};