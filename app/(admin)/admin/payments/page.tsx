
"use client";

import { useMemo, useState } from "react";

type PaymentStatus =
  | "결제 대기"
  | "결제 완료"
  | "결제 실패"
  | "부분 환불"
  | "환불 완료";

type Payment = {
  id: string;
  customer: string;
  phone: string;
  technician: string;
  originalAmount: number;
  additionalAmount: number;
  refundedAmount: number;
  method: string;
  pgTransactionId: string;
  paidAt: string;
  status: PaymentStatus;
};

const initialPayments: Payment[] = [
  {
    id: "BC-00128",
    customer: "홍길동",
    phone: "010-1234-5678",
    technician: "김기사",
    originalAmount: 80000,
    additionalAmount: 20000,
    refundedAmount: 0,
    method: "카드",
    pgTransactionId: "PG-20261206001",
    paidAt: "2026-12-06 10:30",
    status: "결제 완료",
  },
  {
    id: "BC-00127",
    customer: "김철수",
    phone: "010-2345-6789",
    technician: "박기사",
    originalAmount: 180000,
    additionalAmount: 0,
    refundedAmount: 0,
    method: "계좌이체",
    pgTransactionId: "-",
    paidAt: "-",
    status: "결제 대기",
  },
  {
    id: "BC-00126",
    customer: "이영희",
    phone: "010-3456-7890",
    technician: "이기사",
    originalAmount: 120000,
    additionalAmount: 0,
    refundedAmount: 120000,
    method: "카드",
    pgTransactionId: "PG-20261205002",
    paidAt: "2026-12-05 14:20",
    status: "환불 완료",
  },
  {
    id: "BC-00125",
    customer: "박민수",
    phone: "010-4567-8901",
    technician: "최기사",
    originalAmount: 140000,
    additionalAmount: 30000,
    refundedAmount: 50000,
    method: "카드",
    pgTransactionId: "PG-20261205003",
    paidAt: "2026-12-05 16:10",
    status: "부분 환불",
  },
  {
    id: "BC-00124",
    customer: "최서연",
    phone: "010-5678-9012",
    technician: "김기사",
    originalAmount: 320000,
    additionalAmount: 0,
    refundedAmount: 0,
    method: "카드",
    pgTransactionId: "PG-20261204001",
    paidAt: "2026-12-04 09:15",
    status: "결제 실패",
  },
];

const statuses: PaymentStatus[] = [
  "결제 대기",
  "결제 완료",
  "결제 실패",
  "부분 환불",
  "환불 완료",
];

const statusStyles: Record<PaymentStatus, string> = {
  "결제 대기": "bg-amber-50 text-amber-700",
  "결제 완료": "bg-green-50 text-green-700",
  "결제 실패": "bg-red-50 text-red-700",
  "부분 환불": "bg-orange-50 text-orange-700",
  "환불 완료": "bg-gray-100 text-gray-600",
};

const formatPrice = (amount: number) =>
  `${amount.toLocaleString("ko-KR")}원`;

export default function PaymentsPage() {
  const [payments] = useState(initialPayments);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedPayment, setSelectedPayment] =
    useState<Payment | null>(null);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const matchesKeyword =
        `${payment.id} ${payment.customer} ${payment.phone} ${payment.technician}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesStatus =
        statusFilter === "전체" || payment.status === statusFilter;

      return matchesKeyword && matchesStatus;
    });
  }, [payments, keyword, statusFilter]);

  const totalAmount = payments.reduce(
    (sum, p) => sum + p.originalAmount + p.additionalAmount,
    0
  );

  const completedAmount = payments
    .filter((p) => p.status === "결제 완료" || p.status === "부분 환불")
    .reduce(
      (sum, p) =>
        sum +
        p.originalAmount +
        p.additionalAmount -
        p.refundedAmount,
      0
    );

  const pendingAmount = payments
    .filter((p) => p.status === "결제 대기")
    .reduce(
      (sum, p) => sum + p.originalAmount + p.additionalAmount,
      0
    );

  const refundedAmount = payments.reduce(
    (sum, p) => sum + p.refundedAmount,
    0
  );

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          결제 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          고객 결제 내역과 환불 현황을 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "전체 결제 예정액",
            value: totalAmount,
            color: "text-gray-900",
          },
          {
            label: "결제 완료 순액",
            value: completedAmount,
            color: "text-green-600",
          },
          {
            label: "결제 대기",
            value: pendingAmount,
            color: "text-amber-600",
          },
          {
            label: "누적 환불액",
            value: refundedAmount,
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-2xl font-bold ${item.color}`}>
              {formatPrice(item.value)}
            </p>
          </div>
        ))}
      </div>

      {/* 검색 및 필터 */}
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
            <option value="전체">전체 결제 상태</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 결제 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            결제 내역
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredPayments.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객 / 기사</th>
                <th className="px-5 py-3 font-medium">기본 금액</th>
                <th className="px-5 py-3 font-medium">추가 금액</th>
                <th className="px-5 py-3 font-medium">환불 금액</th>
                <th className="px-5 py-3 font-medium">실결제 순액</th>
                <th className="px-5 py-3 font-medium">결제 수단</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 font-medium">상세</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayments.map((payment) => {
                const gross =
                  payment.originalAmount + payment.additionalAmount;
                const net = gross - payment.refundedAmount;

                return (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-semibold text-blue-600">
                      {payment.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {payment.customer}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        기사: {payment.technician}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatPrice(payment.originalAmount)}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {formatPrice(payment.additionalAmount)}
                    </td>

                    <td className="px-5 py-4 text-red-600">
                      {formatPrice(payment.refundedAmount)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-900">
                      {formatPrice(net)}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {payment.method}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[payment.status]}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedPayment(payment)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                      >
                        상세 보기
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredPayments.length === 0 && (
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

      {/* 결제 상세 모달 */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                결제 상세 정보
              </h2>
              <button
                type="button"
                onClick={() => setSelectedPayment(null)}
                className="text-2xl text-gray-400"
                aria-label="닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">예약번호</p>
                <p className="mt-1 font-semibold">{selectedPayment.id}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 / 기사</p>
                <p className="mt-1 font-semibold">
                  {selectedPayment.customer} / {selectedPayment.technician}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">기본 견적 금액</p>
                <p className="mt-1 font-semibold">
                  {formatPrice(selectedPayment.originalAmount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">추가 결제 금액</p>
                <p className="mt-1 font-semibold">
                  {formatPrice(selectedPayment.additionalAmount)}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">누적 환불 금액</p>
                <p className="mt-1 font-semibold text-red-600">
                  {formatPrice(selectedPayment.refundedAmount)}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-xs text-gray-500">환불 차감 후 금액</p>
                <p className="mt-1 text-2xl font-bold text-blue-600">
                  {formatPrice(
                    selectedPayment.originalAmount +
                      selectedPayment.additionalAmount -
                      selectedPayment.refundedAmount
                  )}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">결제 수단</p>
                <p className="mt-1 font-semibold">
                  {selectedPayment.method}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">PG 거래번호</p>
                <p className="mt-1 break-all font-mono text-sm">
                  {selectedPayment.pgTransactionId}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">결제 일시</p>
                <p className="mt-1 font-semibold">
                  {selectedPayment.paidAt}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">결제 상태</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedPayment.status]}`}
                >
                  {selectedPayment.status}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPayment(null)}
              className="mt-7 w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        현재 화면은 임시 데이터로 구현했습니다. 실제 결제 승인과 환불은
        PG사 API 및 서버 검증을 연결해야 합니다.
      </p>
    </div>
  );
}
