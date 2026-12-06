
"use client";

import { useMemo, useState } from "react";

type QuoteStatus =
  | "작성 대기"
  | "고객 동의 대기"
  | "동의 완료"
  | "고객 거절"
  | "만료";

type Quote = {
  id: string;
  customer: string;
  phone: string;
  district: string;
  technician: string;
  airconType: string;
  quantity: number;
  amount: number;
  description: string;
  createdAt: string;
  status: QuoteStatus;
};

const initialQuotes: Quote[] = [
  {
    id: "BC-00128",
    customer: "홍길동",
    phone: "010-1234-5678",
    district: "서구",
    technician: "김기사",
    airconType: "벽걸이",
    quantity: 1,
    amount: 80000,
    description: "벽걸이 에어컨 1대 분해 청소",
    createdAt: "2026-12-06",
    status: "고객 동의 대기",
  },
  {
    id: "BC-00127",
    customer: "김철수",
    phone: "010-2345-6789",
    district: "유성구",
    technician: "박기사",
    airconType: "시스템",
    quantity: 3,
    amount: 180000,
    description: "시스템 에어컨 3대 분해 청소",
    createdAt: "2026-12-06",
    status: "동의 완료",
  },
  {
    id: "BC-00126",
    customer: "이영희",
    phone: "010-3456-7890",
    district: "중구",
    technician: "이기사",
    airconType: "스탠드",
    quantity: 1,
    amount: 120000,
    description: "스탠드 에어컨 1대 분해 청소",
    createdAt: "2026-12-05",
    status: "고객 거절",
  },
  {
    id: "BC-00125",
    customer: "박민수",
    phone: "010-4567-8901",
    district: "동구",
    technician: "최기사",
    airconType: "벽걸이",
    quantity: 2,
    amount: 140000,
    description: "벽걸이 에어컨 2대 분해 청소",
    createdAt: "2026-12-05",
    status: "고객 동의 대기",
  },
  {
    id: "BC-00124",
    customer: "최서연",
    phone: "010-5678-9012",
    district: "대덕구",
    technician: "김기사",
    airconType: "천장형",
    quantity: 4,
    amount: 320000,
    description: "천장형 에어컨 4대 분해 청소",
    createdAt: "2026-12-04",
    status: "동의 완료",
  },
];

const statuses: QuoteStatus[] = [
  "작성 대기",
  "고객 동의 대기",
  "동의 완료",
  "고객 거절",
  "만료",
];

const statusStyles: Record<QuoteStatus, string> = {
  "작성 대기": "bg-gray-100 text-gray-600",
  "고객 동의 대기": "bg-amber-50 text-amber-700",
  "동의 완료": "bg-green-50 text-green-700",
  "고객 거절": "bg-red-50 text-red-700",
  만료: "bg-gray-100 text-gray-500",
};

const formatPrice = (amount: number) =>
  `${amount.toLocaleString("ko-KR")}원`;

export default function QuotesPage() {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((quote) => {
      const matchesKeyword =
        `${quote.id} ${quote.customer} ${quote.technician} ${quote.phone}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesStatus =
        statusFilter === "전체" || quote.status === statusFilter;

      return matchesKeyword && matchesStatus;
    });
  }, [quotes, keyword, statusFilter]);

  const updateStatus = (id: string, status: QuoteStatus) => {
    setQuotes((previous) =>
      previous.map((quote) =>
        quote.id === id ? { ...quote, status } : quote
      )
    );

    setSelectedQuote((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const counts = {
    total: quotes.length,
    waiting: quotes.filter(
      (q) => q.status === "고객 동의 대기"
    ).length,
    agreed: quotes.filter((q) => q.status === "동의 완료").length,
    rejected: quotes.filter((q) => q.status === "고객 거절").length,
  };

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          견적 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          협력 기사가 등록한 청소 견적과 고객 동의 상태를 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "전체 견적", value: counts.total, color: "text-gray-900" },
          { label: "고객 동의 대기", value: counts.waiting, color: "text-amber-600" },
          { label: "동의 완료", value: counts.agreed, color: "text-green-600" },
          { label: "고객 거절", value: counts.rejected, color: "text-red-600" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-3xl font-bold ${item.color}`}>
              {item.value}
              <span className="ml-1 text-sm font-normal text-gray-400">
                건
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* 검색 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="예약번호, 고객명, 기사명, 연락처 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 견적 상태</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 견적 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            견적 목록
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredQuotes.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객</th>
                <th className="px-5 py-3 font-medium">지역 / 기사</th>
                <th className="px-5 py-3 font-medium">에어컨 정보</th>
                <th className="px-5 py-3 font-medium">견적 금액</th>
                <th className="px-5 py-3 font-medium">등록일</th>
                <th className="px-5 py-3 font-medium">동의 상태</th>
                <th className="px-5 py-3 font-medium">상세</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredQuotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {quote.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {quote.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {quote.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-gray-800">{quote.district}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {quote.technician}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium">{quote.airconType}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {quote.quantity}대
                    </p>
                  </td>

                  <td className="px-5 py-4 font-semibold text-gray-900">
                    {formatPrice(quote.amount)}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {quote.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[quote.status]}`}
                    >
                      {quote.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedQuote(quote)}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                    >
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredQuotes.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center text-gray-400">
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 견적 상세 모달 */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                견적 상세 정보
              </h2>
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                className="text-2xl text-gray-400"
                aria-label="닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">예약번호</p>
                <p className="mt-1 font-semibold">{selectedQuote.id}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 정보</p>
                <p className="mt-1 font-semibold">
                  {selectedQuote.customer} / {selectedQuote.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">담당 기사</p>
                <p className="mt-1 font-semibold">
                  {selectedQuote.technician}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">청소 정보</p>
                <p className="mt-1 font-semibold">
                  {selectedQuote.airconType} {selectedQuote.quantity}대
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">견적 금액</p>
                <p className="mt-1 text-2xl font-bold text-blue-600">
                  {formatPrice(selectedQuote.amount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">작업 내용</p>
                <p className="mt-1 text-sm text-gray-700">
                  {selectedQuote.description}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 동의 상태</p>
                <select
                  value={selectedQuote.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedQuote.id,
                      e.target.value as QuoteStatus
                    )
                  }
                  className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-amber-700">
                  현재는 테스트용 상태 변경입니다. 실제 고객 동의는 고객 본인의 인증된 동작으로 처리해야 합니다.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedQuote(null)}
              className="mt-7 w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        현재는 임시 데이터입니다. 실제 견적 등록과 고객 동의 이력은
        추후 데이터베이스 및 고객 페이지와 연동해야 합니다.
      </p>
    </div>
  );
}
