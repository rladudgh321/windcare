
import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  {
    title: "대시보드",
    href: "/admin/dashboard",
    icon: "▦",
  },
  {
    title: "예약 관리",
    href: "/admin/bookings",
    icon: "▤",
  },
  {
    title: "기사 관리",
    href: "/admin/technicians",
    icon: "♙",
  },
  {
    title: "기사 배정",
    href: "/admin/assignments",
    icon: "⇄",
  },
  {
    title: "견적 관리",
    href: "/admin/quotes",
    icon: "₩",
  },
  {
    title: "결제 관리",
    href: "/admin/payments",
    icon: "▣",
  },
  {
    title: "환불 관리",
    href: "/admin/refunds",
    icon: "↩",
  },
  {
    title: "정산 관리",
    href: "/admin/settlements",
    icon: "◫",
  },
  {
    title: "민원 및 후기",
    href: "/admin/reviews",
    icon: "☆",
  },
  {
    title: "CS 담당자 관리",
    href: "/admin/staff",
    icon: "♙",
  },
];

function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white lg:flex lg:flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-gray-200 px-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            바
          </div>

          <div>
            <p className="text-base font-bold text-gray-900">
              바람길케어
            </p>
            <p className="text-[11px] text-gray-500">
              ADMINISTRATION
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-gray-400">
          WORKSPACE
        </p>

        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
          >
            <span className="flex h-5 w-5 items-center justify-center text-lg text-gray-400 group-hover:text-blue-600">
              {item.icon}
            </span>

            {item.title}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-200 p-4">
        <Link
          href="/admin/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
        >
          <span>⚙</span>
          시스템 설정
        </Link>

        <div className="mt-4 rounded-xl bg-gray-50 p-3">
          <p className="text-xs font-semibold text-gray-700">
            바람길케어 관리자
          </p>
          <p className="mt-1 text-[11px] text-gray-500">
            Business Management System
          </p>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold text-blue-600 lg:hidden">
          바람길케어
        </span>

        <span className="hidden text-sm text-gray-500 lg:block">
          Business Management
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          aria-label="알림"
        >
          <span className="text-lg">♧</span>
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            관
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              관리자
            </p>
            <p className="text-xs text-gray-500">
              SUPER ADMIN
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-[1600px]">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
