
import Link from "next/link";

const stats = [
  {
    title: "오늘 접수된 예약",
    value: "24건",
    description: "오늘 신규 접수",
    color: "blue",
  },
  {
    title: "상담 대기",
    value: "8건",
    description: "고객 연락 필요",
    color: "orange",
  },
  {
    title: "기사 배정 대기",
    value: "5건",
    description: "기사 배정 필요",
    color: "purple",
  },
  {
    title: "배정 완료",
    value: "11건",
    description: "기사 수락 완료",
    color: "green",
  },
];

const recentBookings = [
  {
    id: "BK-20261206-001",
    customer: "김OO",
    region: "대전 서구",
    type: "벽걸이형",
    status: "상담 대기",
    color: "orange",
  },
  {
    id: "BK-20261206-002",
    customer: "이OO",
    region: "대전 유성구",
    type: "시스템에어컨",
    status: "기사 배정 대기",
    color: "purple",
  },
  {
    id: "BK-20261206-003",
    customer: "박OO",
    region: "대전 중구",
    type: "스탠드형",
    status: "기사 수락 완료",
    color: "green",
  },
  {
    id: "BK-20261206-004",
    customer: "최OO",
    region: "대전 동구",
    type: "벽걸이형 2대",
    status: "상담 대기",
    color: "orange",
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700",
  orange: "bg-orange-50 text-orange-700",
  purple: "bg-purple-50 text-purple-700",
  green: "bg-green-50 text-green-700",
};

export default function CSDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          CS 대시보드
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          바람길케어 고객 예약 및 기사 배정 현황을 확인하세요.
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {stat.title}
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {stat.value}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              {stat.description}
            </p>
          </div>
        ))}
      </div>

      {/* 빠른 업무 메뉴 */}
      <section>
        <h3 className="mb-4 text-lg font-bold text-gray-900">
          빠른 업무 처리
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <QuickMenu
            title="예약 확인"
            description="신규 예약 및 상담 대기 확인"
            href="/cs/bookings"
            icon="▤"
          />

          <QuickMenu
            title="기사 배정"
            description="협력 기사 선택 및 배정"
            href="/cs/assignments"
            icon="♧"
          />

          <QuickMenu
            title="견적 확인"
            description="기사 견적 및 고객 안내"
            href="/cs/quotes"
            icon="₩"
          />

          <QuickMenu
            title="민원 처리"
            description="고객 불만 및 후기 관리"
            href="/cs/reviews"
            icon="☏"
          />
        </div>
      </section>

      {/* 최근 예약 */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h3 className="font-bold text-gray-900">
              최근 접수된 예약
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              최근 접수된 고객 예약 내역입니다.
            </p>
          </div>

          <Link
            href="/cs/bookings"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            전체 보기 →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객명</th>
                <th className="px-5 py-3 font-medium">지역</th>
                <th className="px-5 py-3 font-medium">에어컨 종류</th>
                <th className="px-5 py-3 font-medium">처리 상태</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-gray-700">
                    {booking.id}
                  </td>

                  <td className="px-5 py-4 text-gray-700">
                    {booking.customer}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.region}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.type}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${colorStyles[booking.color]}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 업무 안내 */}
      <section className="rounded-xl border border-blue-100 bg-blue-50 p-5">
        <h3 className="font-bold text-gray-900">
          CS 업무 처리 안내
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-gray-600">
          <li>• 신규 예약이 접수되면 고객에게 연락하여 상세 내용을 확인하세요.</li>
          <li>• 고객의 지역과 에어컨 종류에 맞는 협력 기사를 배정하세요.</li>
          <li>• 기사 배정 후에는 기사의 수락 여부를 확인하세요.</li>
          <li>• 기사가 거절하거나 응답하지 않으면 다른 기사에게 재배정하세요.</li>
        </ul>
      </section>
    </div>
  );
}

function QuickMenu({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-xl text-blue-600">
        {icon}
      </div>

      <h4 className="mt-4 font-bold text-gray-900 group-hover:text-blue-600">
        {title}
      </h4>

      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>
    </Link>
  );
}
