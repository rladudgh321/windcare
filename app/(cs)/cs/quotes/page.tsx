
"use client";

import { useMemo, useState } from "react";

type QuoteStatus =
  | "안내 대기"
  | "고객 안내 완료"
  | "고객 동의"
  | "고객 거절"
  | "재협의 필요";

type Quote = {
  id: string;
  bookingId: string;
  customer: string;
  phone: string;
  region: string;
  airconType: string;
  quantity: number;
  technician: string;
  basePrice: number;
  submittedAt: string;
  status: QuoteStatus;
  customerMemo: string;
  history: {
    date: string;
    price: number;
    memo: string;
  }[];
};

const initialQuotes: Quote[] = [
  {
    id: "QT-20261206-001",
    bookingId: "BK-20261206-001",
    customer: "김민수",
    phone: "010-1234-5678",
    region: "서구",
    airconType: "벽걸이형",
    quantity: 2,
    technician: "김기사",
    basePrice: 80000,
    submittedAt: "2026-12-06 10:30",
    status: "안내 대기",
    customerMemo: "",
    history: [
      {
        date: "2026-12-06 10:30",
        price: 80000,
        memo: "최초 견적 제출",
      },
    ],
  },
  {
    id: "QT-20261206-002",
    bookingId: "BK-20261206-002",
    customer: "이서연",
    phone: "010-2345-6789",
    region: "유성구",
    airconType: "시스템에어컨",
    quantity: 4,
    technician: "박기사",
    basePrice: 280000,
    submittedAt: "2026-12-06 11:20",
    status: "고객 안내 완료",
    customerMemo: "고객이 가족과 상의 후 연락하기로 함.",
    history: [
      {
        date: "2026-12-06 11:20",
        price: 280000,
        memo: "최초 견적 제출",
      },
    ],
  },
  {
    id: "QT-20261206-003",
    bookingId: "BK-20261206-003",
    customer: "박지훈",
    phone: "010-3456-7890",
    region: "중구",
    airconType: "스탠드형",
    quantity: 1,
    technician: "이기사",
    basePrice: 90000,
    submittedAt: "2026-12-06 12:10",
    status: "고객 동의",
    customerMemo: "견적 확인 후 진행 동의.",
    history: [
      {
        date: "2026-12-06 12:10",
        price: 90000,
        memo: "최초 견적 제출",
      },
    ],
  },
  {
    id: "QT-20261206-004",
    bookingId: "BK-20261206-004",
    customer: "최유진",
    phone: "010-4567-8901",
    region: "동구",
    airconType: "벽걸이형",
    quantity: 1,
    technician: "정기사",
    basePrice: 45000,
    submittedAt: "2026-12-06 13:15",
    status: "고객 거절",
    customerMemo: "가격 부담으로 진행하지 않기로 함.",
    history: [
      {
        date: "2026-12-06 13:15",
        price: 45000,
        memo: "최초 견적 제출",
      },
    ],
  },
  {
    id: "QT-20261206-005",
    bookingId: "BK-20261206-005",
    customer: "정하늘",
    phone: "010-5678-9012",
    region: "대덕구",
    airconType: "천장형",
    quantity: 3,
    technician: "김기사",
    basePrice: 210000,
    submittedAt: "2026-12-06 14:00",
    status: "재협의 필요",
    customerMemo: "작업 범위 추가 확인 필요.",
    history: [
      {
        date: "2026-12-06 14:00",
        price: 210000,
        memo: "최초 견적 제출",
      },
    ],
  },
];

const statusStyles: Record<QuoteStatus, string> = {
  "안내 대기": "bg-orange-50 text-orange-700",
  "고객 안내 완료": "bg-blue-50 text-blue-700",
  "고객 동의": "bg-green-50 text-green-700",
  "고객 거절": "bg-gray-100 text-gray-600",
  "재협의 필요": "bg-red-50 text-red-700",
};

const statuses: QuoteStatus[] = [
  "안내 대기",
  "고객 안내 완료",
  "고객 동의",
  "고객 거절",
  "재협의 필요",
];

function formatPrice(price: number) {
  return `${price.toLocaleString("ko-KR")}원`;
}

export default function CSQuotesPage() {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [customerMemo, setCustomerMemo] = useState("");

  const counts = useMemo(() => ({
    total: quotes.length,
    waiting: quotes.filter((q) => q.status === "안내 대기").length,
    informed: quotes.filter((q) => q.status === "고객 안내 완료").length,
    accepted: quotes.filter((q) => q.status === "고객 동의").length,
    rejected: quotes.filter((q) => q.status === "고객 거절").length,
  }), [quotes]);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((quote) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        quote.id.toLowerCase().includes(keyword) ||
        quote.bookingId.toLowerCase().includes(keyword) ||
        quote.customer.toLowerCase().includes(keyword) ||
        quote.phone.includes(keyword);

      const matchesStatus =
        statusFilter === "전체" || quote.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [quotes, search, statusFilter]);

  function openDetail(quote: Quote) {
    setSelectedQuote(quote);
    setCustomerMemo(quote.customerMemo);
  }

  function updateStatus(status: QuoteStatus) {
    if (!selectedQuote) return;

    setQuotes((prev) =>
      prev.map((quote) =>
        quote.id === selectedQuote.id
          ? { ...quote, status }
          : quote
      )
    );

    setSelectedQuote((prev) =>
      prev ? { ...prev, status } : prev
    );
  }

  function saveMemo() {
    if (!selectedQuote) return;

    setQuotes((prev) =>
      prev.map((quote) =>
        quote.id === selectedQuote.id
          ? { ...quote, customerMemo }
          : quote
      )
    );

    setSelectedQuote((prev) =>
      prev ? { ...prev, customerMemo } : prev
    );

    alert("고객 상담 메모를 저장했습니다.");
  }

  function markInformed() {
    if (!selectedQuote) return;

    updateStatus("고객 안내 완료");
    alert("고객 안내 상태로 변경했습니다. 실제 문자 발송은 연결되지 않았습니다.");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* 제목 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          견적 관리
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          협력 기사가 제출한 기본 견적을 확인하고 고객 안내 및 동의 여부를 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard title="전체 견적" value={counts.total} />
        <StatCard title="안내 대기" value={counts.waiting} color="orange" />
        <StatCard title="안내 완료" value={counts.informed} color="blue" />
        <StatCard title="고객 동의" value={counts.accepted} color="green" />
        <StatCard title="고객 거절" value={counts.rejected} color="gray" />
      </div>

      {/* 검색 */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              견적 검색
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="견적번호, 예약번호, 고객명, 전화번호"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              견적 상태
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="전체">전체 상태</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 견적 목록 */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h3 className="font-bold text-gray-900">
            견적 목록
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredQuotes.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">견적번호</th>
                <th className="px-5 py-3 font-medium">고객</th>
                <th className="px-5 py-3 font-medium">청소 종류</th>
                <th className="px-5 py-3 font-medium">담당 기사</th>
                <th className="px-5 py-3 font-medium">기본 견적</th>
                <th className="px-5 py-3 font-medium">제출일</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 text-right font-medium">관리</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredQuotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-gray-700">
                    {quote.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {quote.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {quote.region}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {quote.airconType}
                    <span className="ml-1 text-xs text-gray-400">
                      {quote.quantity}대
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {quote.technician}
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-900">
                    {formatPrice(quote.basePrice)}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {quote.submittedAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[quote.status]}`}
                    >
                      {quote.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openDetail(quote)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                    >
                      상세보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredQuotes.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-gray-400">
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 견적 상세 모달 */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  견적 상세정보
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedQuote.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedQuote(null)}
                className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* 예약 정보 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 및 예약 정보
                </h4>

                <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                  <DetailItem label="고객명" value={selectedQuote.customer} />
                  <DetailItem label="연락처" value={selectedQuote.phone} />
                  <DetailItem label="지역" value={selectedQuote.region} />
                  <DetailItem label="예약번호" value={selectedQuote.bookingId} />
                  <DetailItem label="에어컨 종류" value={selectedQuote.airconType} />
                  <DetailItem label="수량" value={`${selectedQuote.quantity}대`} />
                </div>
              </div>

              {/* 견적 금액 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  기사 제출 견적
                </h4>

                <div className="rounded-xl border border-gray-200 p-5">
                  <p className="text-sm text-gray-500">
                    기본 청소 견적
                  </p>

                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {formatPrice(selectedQuote.basePrice)}
                  </p>

                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <DetailItem
                      label="견적 제출 기사"
                      value={selectedQuote.technician}
                    />
                    <div className="mt-3">
                      <DetailItem
                        label="제출 시간"
                        value={selectedQuote.submittedAt}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 추가금 안내 */}
              <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                <p className="text-sm font-semibold text-orange-800">
                  현장 추가 비용 안내
                </p>
                <p className="mt-2 text-sm leading-6 text-orange-700">
                  이동거리 또는 현장 상황에 따른 추가 비용은 기사와 고객이 별도로 협의하는 항목입니다.
                  바람길케어의 기본 견적 및 플랫폼 수수료에는 포함하지 않습니다.
                </p>
              </div>

              {/* 고객 메모 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 상담 기록
                </h4>

                <textarea
                  value={customerMemo}
                  onChange={(e) => setCustomerMemo(e.target.value)}
                  rows={3}
                  placeholder="고객에게 견적을 안내한 결과를 기록하세요."
                  className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
                />

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={saveMemo}
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
                  >
                    상담 기록 저장
                  </button>
                </div>
              </div>

              {/* 상태 관리 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 응답 상태
                </h4>

                <select
                  value={selectedQuote.status}
                  onChange={(e) =>
                    updateStatus(e.target.value as QuoteStatus)
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-gray-400">
                  현재 상태 변경은 화면에서만 적용됩니다.
                </p>
              </div>

              {/* 안내 버튼 */}
              {selectedQuote.status === "안내 대기" && (
                <button
                  onClick={markInformed}
                  className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  고객 안내 완료 처리
                </button>
              )}

              {/* 견적 이력 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  견적 제출 이력
                </h4>

                <div className="space-y-3">
                  {selectedQuote.history.map((item, index) => (
                    <div
                      key={`${item.date}-${index}`}
                      className="rounded-lg border border-gray-100 p-4"
                    >
                      <div className="flex justify-between gap-3">
                        <span className="text-sm font-semibold text-gray-800">
                          {formatPrice(item.price)}
                        </span>
                        <span className="text-xs text-gray-400">
                          {item.date}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-gray-500">
                        {item.memo}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-200 px-6 py-4">
              <button
                onClick={() => setSelectedQuote(null)}
                className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-700"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  color = "gray",
}: {
  title: string;
  value: number;
  color?: string;
}) {
  const styles: Record<string, string> = {
    gray: "text-gray-900",
    blue: "text-blue-600",
    orange: "text-orange-600",
    green: "text-green-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`mt-3 text-2xl font-bold ${styles[color]}`}>
        {value}건
      </p>
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-gray-800">
        {value}
      </p>
    </div>
  );
}
