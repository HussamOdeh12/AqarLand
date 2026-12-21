import Link from 'next/link';

export default function ArabicNotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-6 py-24 text-center bg-[#FBF7F1] dark:bg-[#1F1A16] text-[#1F1A16] dark:text-[#F3EADD]">
      <div className="max-w-lg space-y-5">
        <p className="text-xs font-semibold text-[#8E3315] dark:text-[#E8845C]">404</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">الصفحة غير موجودة</h1>
        <p className="text-sm sm:text-base text-[#6B6057] dark:text-[#C2B5A6]">
          لم يتم العثور على الصفحة المطلوبة في موقع عقار لاند. يمكنك العودة إلى الصفحة الرئيسية أو تصفح خدماتنا ومشاريعنا.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/ar"
            className="min-h-[46px] inline-flex items-center rounded-xl bg-[#C2491D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#8E3315] transition-colors"
          >
            العودة إلى الرئيسية
          </Link>
          <Link
            href="/"
            className="min-h-[46px] inline-flex items-center rounded-xl border border-[#DFD1C0] dark:border-[#3D332B] px-6 py-3 text-sm font-semibold"
          >
            English Home
          </Link>
        </div>
      </div>
    </div>
  );
}
