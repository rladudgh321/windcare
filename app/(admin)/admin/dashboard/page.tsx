
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          대시보드
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          바람길케어 운영 현황을 확인하세요.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "오늘 신규 예약", value: "12건" },
          { title: "기사 배정 대기", value: "5건" },
          { title: "작업 진행 중", value: "8건" },
          { title: "이번 달 예약", value: "245건" },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <p className="text-sm text-gray-500">
              {item.title}
            </p>
            <p className="mt-3 text-2xl font-bold text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            최근 예약 내역
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-3">예약번호</th>
                <th className="px-5 py-3">고객명</th>
                <th className="px-5 py-3">서비스</th>
                <th className="px-5 py-3">지역</th>
                <th className="px-5 py-3">상태</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100">
                <td className="px-5 py-4">BC-00001</td>
                <td className="px-5 py-4">홍길동</td>
                <td className="px-5 py-4">벽걸이 에어컨</td>
                <td className="px-5 py-4">대전 서구</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700">
                    배정 대기
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
