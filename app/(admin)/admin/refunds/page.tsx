
"use client";

import { useMemo, useState } from "react";

type RefundStatus =
  | "검토 대기"
  | "승인 대기"
  | "환불 처리 중"
  | "환불 완료"
  | "환불 거절";

type Refund = {
  id: string;
  customer: string;
  phone: string;
  technician: string;
  paymentAmount: number;
  requestedAmount: number;
  approvedAmount: number;
  reason: string;
  requestedAt: string;
  status: RefundStatus;
};

const initialRefunds: Refund[] = [
  {
    id: "BC-00128",
    customer: "홍길동",
    phone: "010-1234-5678",
    technician: "김기사",
    paymentAmount: 80000,
    requestedAmount: 80000,
    approvedAmount: 0,
    reason: "예약 취소 요청",
    requestedAt: "2026-12-06 10:30",
    status: "검토 대기",
  },
  {
    id: "BC-00127",
    customer: "김철수",
    phone: "010-2345-6789",
    technician: "박기사",
    paymentAmount: 180000,
    requestedAmount: 50000,
    approvedAmount: 50000,
    reason: "일부 작업 미진행",
    requestedAt: "2026-12-05 14:20",
    status: "환불 완료",
  },
  {
    id: "BC-00126",
    customer: "이영희",
    phone: "010-3456-7890",
    technician: "이기사",
    paymentAmount: 120000,
    requestedAmount: 120000,
    approvedAmount: 60000,
    reason: "작업 품질 불만",
    requestedAt: "2026-12-05 16:10",
    status: "환불 완료",
  },
  {
    id: "BC-00125",
    customer: "박민수",
    phone: "010-4567-8901",
    technician: "최기사",
    paymentAmount: 170000,
    requestedAmount: 170000,
    approvedAmount: 0,
    reason: "작업 일정 변경",
    requestedAt: "2026-12-06 09:00",
    status: "승인 대기",
  },
  {
    id: "BC-00124",
    customer: "최서연",
    phone: "010-5678-9012",
    technician: "김기사",
    paymentAmount: 320000,
    requestedAmount: 320000,
    approvedAmount: 0,
    reason: "환불 정책에 따른 검토 요청",
    requestedAt: "2026-12-04 11:00",
    status: "환불 거절",
  },
];

const statuses: RefundStatus[] = [
  "검토 대기",
  "승인 대기",
  "환불 처리 중",
  "환불 완료",
  "환불 거절",
];

const statusStyles: Record<RefundStatus, string> = {
  "검토 대기": "bg-amber-50 text-amber-700",
  "승인 대기": "bg-blue-50 text-blue-700",
  "환불 처리 중": "bg-purple-50 text-purple-700",
  "환불 완료": "bg-green-50 text-green-700",
  "환불 거절": "bg-red-50 text-red-700",
};

const formatPrice = (amount: number) =>
  `${amount.toLocaleString("ko-KR")}원`;

export default function RefundsPage() {
  const [refunds, setRefunds] = useState(initialRefunds);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedRefund, setSelectedRefund] =
    useState<Refund | null>(null);
  const [approvedAmount, setApprovedAmount] = useState("");

  const filteredRefunds = useMemo(() => {
    return refunds.filter((refund) => {
      const matchesKeyword =
        `${refund.id} ${refund.customer} ${refund.phone} ${refund.technician}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesStatus =
        statusFilter === "전체" || refund.status === statusFilter;

      return matchesKeyword && matchesStatus;
    });
  }, [refunds, keyword, statusFilter]);

  const pendingCount = refunds.filter(
    (r) => r.status === "검토 대기" || r.status === "승인 대기"
  ).length;

  const completedRefunds = refunds.filter(
    (r) => r.status === "환불 완료"
  );

  const completedAmount = completedRefunds.reduce(
    (sum, r) => sum + r.approvedAmount,
    0
  );

  const updateStatus = (id: string, status: RefundStatus) => {
    setRefunds((previous) =>
      previous.map((refund) =>
        refund.id === id ? { ...refund, status } : refund
      )
    );

    setSelectedRefund((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const openDetail = (refund: Refund) => {
    setSelectedRefund(refund);
    setApprovedAmount(
      String(refund.requestedAmount)
    );
  };

  const approveRefund = () => {
    if (!selectedRefund) return;

    const amount = Number(approvedAmount);

    if (
      !Number.isInteger(amount) ||
      amount <= 0 ||
      amount > selectedRefund.requestedAmount ||
      amount > selectedRefund.paymentAmount
    ) {
      alert("환불 금액을 올바르게 입력해주세요.");
      return;
    }

    updateStatus(selectedRefund.id, "승인 대기");

    setRefunds((previous) =>
      previous.map((refund) =>
        refund.id === selectedRefund.id
          ? { ...refund, approvedAmount: amount }
          : refund
      )
    );

    setSelectedRefund((previous) =>
      previous
        ? { ...previous, approvedAmount: amount, status: "승인 대기" }
        : previous
    );

    alert(
      "환불 승인 요청 상태로 변경했습니다. 실제 PG 환불은 아직 처리되지 않았습니다."
    );
  };

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          환불 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          고객 환불 요청을 확인하고 환불 승인 및 처리 현황을 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "전체 환불 요청",
            value: refunds.length,
            color: "text-gray-900",
            unit: "건",
          },
          {
            label: "검토 및 승인 대기",
            value: pendingCount,
            color: "text-amber-600",
            unit: "건",
          },
          {
            label: "환불 완료",
            value: completedRefunds.length,
            color: "text-green-600",
            unit: "건",
          },
          {
            label: "환불 완료 금액",
            value: formatPrice(completedAmount),
            color: "text-red-600",
            unit: "",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-2xl font-bold ${item.color}`}>
              {item.value}
              {item.unit && (
                <span className="ml-1 text-sm font-normal text-gray-400">
                  {item.unit}
                </span>
              )}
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
            <option value="전체">전체 환불 상태</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 환불 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            환불 요청 목록
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredRefunds.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객 / 기사</th>
                <th className="px-5 py-3 font-medium">결제 금액</th>
                <th className="px-5 py-3 font-medium">요청 금액</th>
                <th className="px-5 py-3 font-medium">환불 사유</th>
                <th className="px-5 py-3 font-medium">요청 일시</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 font-medium">상세</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredRefunds.map((refund) => (
                <tr key={refund.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {refund.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {refund.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {refund.technician}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {formatPrice(refund.paymentAmount)}
                  </td>

                  <td className="px-5 py-4 font-semibold text-red-600">
                    {formatPrice(refund.requestedAmount)}
                  </td>

                  <td className="max-w-48 truncate px-5 py-4 text-gray-600">
                    {refund.reason}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {refund.requestedAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[refund.status]}`}
                    >
                      {refund.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => openDetail(refund)}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                    >
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRefunds.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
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
      {selectedRefund && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                환불 요청 상세
              </h2>
              <button
                type="button"
                onClick={() => setSelectedRefund(null)}
                className="text-2xl text-gray-400"
                aria-label="닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">예약번호</p>
                <p className="mt-1 font-semibold">{selectedRefund.id}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 / 연락처</p>
                <p className="mt-1 font-semibold">
                  {selectedRefund.customer} / {selectedRefund.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">담당 기사</p>
                <p className="mt-1 font-semibold">
                  {selectedRefund.technician}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">결제 금액</p>
                <p className="mt-1 font-semibold">
                  {formatPrice(selectedRefund.paymentAmount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 요청 금액</p>
                <p className="mt-1 font-semibold text-red-600">
                  {formatPrice(selectedRefund.requestedAmount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">환불 사유</p>
                <p className="mt-1 text-sm text-gray-700">
                  {selectedRefund.reason}
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-500">
                  승인 검토 금액
                </label>
                <input
                  type="number"
                  min="1"
                  max={Math.min(
                    selectedRefund.requestedAmount,
                    selectedRefund.paymentAmount
                  )}
                  value={approvedAmount}
                  onChange={(e) => setApprovedAmount(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
                <p className="mt-1 text-xs text-gray-400">
                  요청 금액 이하로 입력할 수 있습니다.
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">현재 상태</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedRefund.status]}`}
                >
                  {selectedRefund.status}
                </span>
              </div>

              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                이 화면의 승인은 테스트용 상태 변경입니다.
                실제 환불은 서버에서 PG사 환불 API를 호출하고,
                승인 결과를 확인한 뒤 완료 처리해야 합니다.
              </div>

              {selectedRefund.status === "검토 대기" && (
                <button
                  type="button"
                  onClick={approveRefund}
                  className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  환불 승인 요청
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedRefund(null)}
              className="mt-4 w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        현재는 임시 데이터로 화면을 구현했습니다.
        실제 환불 처리는 PG사 API 연동 이후 가능합니다.
      </p>
    </div>
  );
}
