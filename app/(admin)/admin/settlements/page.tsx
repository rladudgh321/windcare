
"use client";

import { useMemo, useState } from "react";

type SettlementStatus = "정산 대기" | "지급 완료";

type Settlement = {
  id: string;
  technician: string;
  phone: string;
  region: string;
  bookingId: string;
  customer: string;
  paymentAmount: number;
  refundAmount: number;
  settledAmount: number;
  technicianAmount: number;
  platformAmount: number;
  requestedAt: string;
  paidAt: string | null;
  status: SettlementStatus;
};

const initialSettlements: Settlement[] = [
  {
    id: "ST-00128",
    technician: "김기사",
    phone: "010-1234-5678",
    region: "대전 서구",
    bookingId: "BC-00128",
    customer: "홍길동",
    paymentAmount: 150000,
    refundAmount: 20000,
    settledAmount: 130000,
    technicianAmount: 104000,
    platformAmount: 26000,
    requestedAt: "2026-12-05",
    paidAt: null,
    status: "정산 대기",
  },
  {
    id: "ST-00127",
    technician: "박기사",
    phone: "010-2345-6789",
    region: "대전 유성구",
    bookingId: "BC-00127",
    customer: "김철수",
    paymentAmount: 180000,
    refundAmount: 0,
    settledAmount: 180000,
    technicianAmount: 144000,
    platformAmount: 36000,
    requestedAt: "2026-12-04",
    paidAt: "2026-12-05",
    status: "지급 완료",
  },
  {
    id: "ST-00126",
    technician: "이기사",
    phone: "010-3456-7890",
    region: "대전 중구",
    bookingId: "BC-00126",
    customer: "이영희",
    paymentAmount: 120000,
    refundAmount: 60000,
    settledAmount: 60000,
    technicianAmount: 48000,
    platformAmount: 12000,
    requestedAt: "2026-12-04",
    paidAt: null,
    status: "정산 대기",
  },
  {
    id: "ST-00125",
    technician: "최기사",
    phone: "010-4567-8901",
    region: "대전 동구",
    bookingId: "BC-00125",
    customer: "박민수",
    paymentAmount: 170000,
    refundAmount: 0,
    settledAmount: 170000,
    technicianAmount: 136000,
    platformAmount: 34000,
    requestedAt: "2026-12-03",
    paidAt: "2026-12-04",
    status: "지급 완료",
  },
  {
    id: "ST-00124",
    technician: "김기사",
    phone: "010-1234-5678",
    region: "대전 서구",
    bookingId: "BC-00124",
    customer: "최서연",
    paymentAmount: 220000,
    refundAmount: 20000,
    settledAmount: 200000,
    technicianAmount: 160000,
    platformAmount: 40000,
    requestedAt: "2026-12-02",
    paidAt: null,
    status: "정산 대기",
  },
];

const formatPrice = (amount: number) =>
  `${amount.toLocaleString("ko-KR")}원`;

const statusStyles: Record<SettlementStatus, string> = {
  "정산 대기": "bg-amber-50 text-amber-700",
  "지급 완료": "bg-green-50 text-green-700",
};

export default function SettlementsPage() {
  const [settlements, setSettlements] = useState(initialSettlements);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selected, setSelected] = useState<Settlement | null>(null);

  const filteredSettlements = useMemo(() => {
    return settlements.filter((item) => {
      const matchesKeyword =
        `${item.id} ${item.technician} ${item.phone} ${item.bookingId} ${item.customer}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesStatus =
        statusFilter === "전체" || item.status === statusFilter;

      return matchesKeyword && matchesStatus;
    });
  }, [settlements, keyword, statusFilter]);

  const pending = settlements.filter(
    (item) => item.status === "정산 대기"
  );

  const completed = settlements.filter(
    (item) => item.status === "지급 완료"
  );

  const pendingAmount = pending.reduce(
    (sum, item) => sum + item.technicianAmount,
    0
  );

  const completedAmount = completed.reduce(
    (sum, item) => sum + item.technicianAmount,
    0
  );

  const platformTotal = settlements.reduce(
    (sum, item) => sum + item.platformAmount,
    0
  );

  const markAsPaid = (id: string) => {
    const paidAt = new Date().toLocaleDateString("sv-SE");

    setSettlements((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "지급 완료", paidAt }
          : item
      )
    );

    setSelected((previous) =>
      previous?.id === id
        ? { ...previous, status: "지급 완료", paidAt }
        : previous
    );
  };

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          기사 정산 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          협력 기사별 지급 금액과 바람길케어 수수료를 관리합니다.
        </p>
      </div>

      {/* 요약 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "전체 정산 건수",
            value: `${settlements.length}건`,
            color: "text-gray-900",
          },
          {
            label: "정산 대기 금액",
            value: formatPrice(pendingAmount),
            color: "text-amber-600",
          },
          {
            label: "지급 완료 금액",
            value: formatPrice(completedAmount),
            color: "text-green-600",
          },
          {
            label: "플랫폼 배분액",
            value: formatPrice(platformTotal),
            color: "text-blue-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* 배분 기준 */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              정산 배분 기준
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              환불 반영 후 정산 대상 금액 기준
            </p>
          </div>

          <div className="flex gap-3">
            <div className="rounded-lg bg-green-50 px-4 py-3">
              <p className="text-xs text-green-700">기사 지급</p>
              <p className="text-xl font-bold text-green-700">80%</p>
            </div>
            <div className="rounded-lg bg-blue-50 px-4 py-3">
              <p className="text-xs text-blue-700">플랫폼 배분</p>
              <p className="text-xl font-bold text-blue-700">20%</p>
            </div>
          </div>
        </div>
      </div>

      {/* 검색 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="정산번호, 기사명, 고객명, 예약번호 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 정산 상태</option>
            <option value="정산 대기">정산 대기</option>
            <option value="지급 완료">지급 완료</option>
          </select>
        </div>
      </div>

      {/* 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            정산 내역
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredSettlements.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">정산번호</th>
                <th className="px-5 py-3 font-medium">기사</th>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객 결제액</th>
                <th className="px-5 py-3 font-medium">환불액</th>
                <th className="px-5 py-3 font-medium">정산 대상</th>
                <th className="px-5 py-3 font-medium">기사 지급액</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 font-medium">상세</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredSettlements.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {item.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {item.technician}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.region}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.bookingId}
                  </td>

                  <td className="px-5 py-4">
                    {formatPrice(item.paymentAmount)}
                  </td>

                  <td className="px-5 py-4 text-red-600">
                    {formatPrice(item.refundAmount)}
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {formatPrice(item.settledAmount)}
                  </td>

                  <td className="px-5 py-4 font-bold text-green-700">
                    {formatPrice(item.technicianAmount)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                    >
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredSettlements.length === 0 && (
                <tr>
                  <td
                    colSpan={9}
                    className="px-5 py-16 text-center text-gray-400"
                  >
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 상세 모달 */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">정산 상세 정보</h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-2xl text-gray-400"
                aria-label="닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">정산번호</p>
                <p className="mt-1 font-semibold">{selected.id}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">담당 기사</p>
                <p className="mt-1 font-semibold">
                  {selected.technician} ({selected.phone})
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 및 예약번호</p>
                <p className="mt-1 font-semibold">
                  {selected.customer} / {selected.bookingId}
                </p>
              </div>

              <div className="space-y-3 rounded-xl bg-gray-50 p-4">
                {[
                  ["고객 결제 금액", selected.paymentAmount],
                  ["환불 금액", -selected.refundAmount],
                  ["정산 대상 금액", selected.settledAmount],
                  ["기사 지급액 (80%)", selected.technicianAmount],
                  ["바람길케어 배분액 (20%)", selected.platformAmount],
                ].map(([label, amount]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-gray-500">{label}</span>
                    <span className="font-semibold">
                      {formatPrice(Number(amount))}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs text-gray-500">정산 요청일</p>
                <p className="mt-1 text-sm">{selected.requestedAt}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">지급 완료일</p>
                <p className="mt-1 text-sm">
                  {selected.paidAt ?? "미지급"}
                </p>
              </div>

              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                지급 완료 버튼은 현재 화면의 테스트 상태만 변경합니다.
                실제 계좌 이체 및 지급 확인 기능은 아직 연동되지 않았습니다.
              </div>

              {selected.status === "정산 대기" && (
                <button
                  type="button"
                  onClick={() => {
                    markAsPaid(selected.id);
                    alert("테스트상 지급 완료로 변경했습니다.");
                  }}
                  className="w-full rounded-lg bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  지급 완료 처리
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="mt-4 w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        현재는 테스트용 가상 데이터입니다. 실제 기사 정산 및 계좌 이체는
        데이터베이스와 지급 시스템 연동 후 사용할 수 있습니다.
      </p>
    </div>
  );
}
