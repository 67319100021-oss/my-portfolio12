"use client";

import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/95 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 transition-all duration-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    {/* โลโก้และชื่อวิทยาลัย */}
                    <div className="flex items-center gap-3 cursor-pointer">
                        <img
                            src="/ppt.jpg"
                            alt="โลโก้วิทยาลัย"
                            className="h-12 w-auto object-contain"
                            onError={(e) => { e.target.style.display = 'none'; }}
                        />
                        <div className="flex flex-col">
                            <span className="font-bold text-slate-900 tracking-tight leading-tight text-base sm:text-lg">
                                วิทยาลัยพณิชยการธนบุรี
                            </span>
                            <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                                Thonburi College of Commerce
                            </span>
                        </div>
                    </div>

                    {/* เมนูหน้าจอคอมพิวเตอร์ */}
                    <div className="hidden md:flex items-center gap-1">
                        <a href="#" className="px-4 py-2 text-sm font-semibold text-blue-600 rounded-xl bg-blue-50">หน้าแรก</a>
                        <a href="#" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-all">เกี่ยวกับวิทยาลัย</a>
                        <a href="#" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-all">ข่าวประชาสัมพันธ์</a>
                        <a href="#" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-all">ติดต่อเรา</a>
                    </div>

                    {/* ปุ่มเข้าสู่ระบบ */}
                    <div className="hidden md:flex items-center">
                        <button className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-sm">
                            เข้าสู่ระบบ เจ้าหน้าที่
                        </button>
                    </div>

                    {/* ปุ่มเปิดเมนูบนมือถือ */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                </div>
            </div>

            {/* เมนูยืดหดบนมือถือ */}
            {isOpen && (
                <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-4 space-y-1 shadow-inner">
                    <a href="#" className="block px-4 py-2.5 text-base font-semibold text-blue-600 bg-blue-50 rounded-xl">หน้าแรก</a>
                    <a href="#" className="block px-4 py-2.5 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl">เกี่ยวกับวิทยาลัย</a>
                    <a href="#" className="block px-4 py-2.5 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl">ข่าวประชาสัมพันธ์</a>
                    <a href="#" className="block px-4 py-2.5 text-base font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-xl">ติดต่อเรา</a>
                </div>
            )}
        </nav>
    );
}