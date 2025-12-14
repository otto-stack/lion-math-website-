import React from 'react';
import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = "69192710";
const WHATSAPP_LINK = "https://wa.link/b4a0bh";

export const Footer = () => {
    return (
        <footer className="bg-[#1A1A1A] text-white pt-16 pb-8 border-t border-white/10" id="contact">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="font-black text-3xl text-[#C5A059] tracking-tighter mb-6">LION MATH</div>
                        <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
                            "VENI, VIDI, VICI"<br/>
                            專科專教，由底子出發。配合獨家筆記與技巧，助你於數學科奪星。
                        </p>
                        <div className="flex space-x-4">
                            <a 
                                href="https://www.instagram.com/dselion.math/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A059] hover:text-white transition-all duration-300"
                            >
                                <Instagram size={20} />
                            </a>
                            <a 
                                href={WHATSAPP_LINK}
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all duration-300"
                            >
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">快速連結</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#C5A059] transition-colors">回到首頁</button></li>
                            <li><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#C5A059] transition-colors">導師簡介</button></li>
                            <li><button onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#C5A059] transition-colors">課程列表</button></li>
                            <li><button onClick={() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-[#C5A059] transition-colors">戰績見證</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">聯絡我們</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start">
                                <Phone size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                <span>
                                    WhatsApp: {WHATSAPP_NUMBER}
                                    <br/>
                                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-xs text-[#C5A059] hover:underline">按此即時查詢</a>
                                </span>
                            </li>
                            <li className="flex items-start">
                                <Instagram size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                <span>@dselion.math</span>
                            </li>
                            <li className="flex items-start">
                                <MapPin size={18} className="text-[#C5A059] mr-3 mt-1 shrink-0" />
                                <span>
                                    旺角 Mong Kok<br/>
                                    元朗 Yuen Long
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Lion Math. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Design with <span className="text-red-500">♥</span> for Education</p>
                </div>
            </div>
        </footer>
    );
};