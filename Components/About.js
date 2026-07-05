export default function About() {
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase">เกี่ยวกับเรา</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">ปรัชญา & วิสัยทัศน์</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              วิทยาลัยพณิชยการธนบุรี มุ่งเน้นการจัดการเรียนการสอนเพื่อความเป็นเลิศทางด้านพาณิชยกรรมและบริหารธุรกิจ มุ่งสร้างสรรค์นวัตกรรมและเทคโนโลยีเพื่อพัฒนาชุมชนและสังคมไทยให้ยั่งยืน
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-2xl mb-1">🎯</div>
                <div className="font-bold text-slate-800 text-sm">วิสัยทัศน์</div>
                <div className="text-xs text-slate-500 mt-1">เป็นผู้นำด้านวิชาชีพบริหารธุรกิจ</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-2xl mb-1">💎</div>
                <div className="font-bold text-slate-800 text-sm">อัตลักษณ์</div>
                <div className="text-xs text-slate-500 mt-1">บริการเด่น เน้นคุณธรรม</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-2xl mb-1">🤝</div>
                <div className="font-bold text-slate-800 text-sm">เอกลักษณ์</div>
                <div className="text-xs text-slate-500 mt-1">รอบรู้คู่เทคโนโลยี</div>
              </div>
            </div>
          </div>
          <div className="relative bg-slate-100 rounded-2xl aspect-video flex items-center justify-center border border-slate-200 text-slate-400 shadow-inner">
            📍 แผนที่ / วิดีโอแนะนำวิทยาลัย
          </div>
        </div>
      </div>
    </section>
  );
}