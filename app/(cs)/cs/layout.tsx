
import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  {
    title: "대시보드",
    href: "/cs",
    icon: "▦",
  },
  {
    title: "예약 관리",
    href: "/cs/bookings",
    icon: "▤",
  },
  {
    title: "기사 배정",
    href: "/cs/assignments",
    icon: "♧",
  },
  {
    title: "견적 관리",
    href: "/cs/quotes",
    icon: "₩",
  },
  {
    title: "민원 및 후기",
    href: "/cs/reviews",
    icon: "☏",
  },
];

export default function CSLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 사이드바 */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-gray-200 bg-white lg:block">
        <div className="flex h-16 items-center border-b border-gray-200 px-6">
          <Link href="/cs" className="text-xl font-bold text-blue-600">
            바람길케어
          </Link>
        </div>

        <div className="px-4 py-6">
          <div className="mb-3 px-3 text-xs font-semibold tracking-wider text-gray-400">
            CUSTOMER SERVICE
          </div>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                <span className="w-5 text-center text-lg">
                  {item.icon}
                </span>
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full border-t border-gray-200 p-4">
          <div className="rounded-lg bg-blue-50 p-3">
            <p className="text-sm font-semibold text-gray-800">
              CS 담당자
            </p>
            <p className="mt-1 text-xs text-gray-500">
              고객 상담 및 예약 관리
            </p>
          </div>
        </div>
      </aside>

      {/* 메인 영역 */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <div>
            <h1 className="text-sm font-semibold text-gray-800">
              바람길케어 고객센터
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-500 sm:block">
              CS 담당자
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
              CS
            </div>
          </div>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
