
"use client";

import { useMemo, useState } from "react";

type BookingStatus =
  | "신규 접수"
  | "상담 중"
  | "기사 배정 대기"
  | "기사 배정 완료"
  | "예약 취소";

type Booking = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  region: string;
  airconType: string;
  quantity: number;
  preferredDate: string;
  preferredTime: string;
  status: BookingStatus;
  request: string;
  memo: string;
  createdAt: string;
};

const initialBookings: Booking[] = [
  {
    id: "BK-20261206-001",
    customer: "김민수",
    phone: "010-1234-5678",
    address: "대전광역시 서구 둔산동 123",
    region: "서구",
    airconType: "벽걸이형",
    quantity: 2,
    preferredDate: "2026-12-10",
    preferredTime: "오전",
    status: "신규 접수",
    request: "에어컨에서 냄새가 나서 청소를 요청합니다.",
    memo: "",
    createdAt: "2026-12-06 09:20",
  },
  {
    id: "BK-20261206-002",
    customer: "이서연",
    phone: "010-2345-6789",
    address: "대전광역시 유성구 봉명동 456",
    region: "유성구",
    airconType: "시스템에어컨",
    quantity: 4,
    preferredDate: "2026-12-11",
    preferredTime: "오후",
    status: "상담 중",
    request: "아파트 시스템에어컨 전체 청소 희망",
    memo: "고객과 통화 완료. 날짜 확인 중.",
    createdAt: "2026-12-06 10:15",
  },
  {
    id: "BK-20261206-003",
    customer: "박지훈",
    phone: "010-3456-7890",
    address: "대전광역시 중구 문화동 789",
    region: "중구",
    airconType: "스탠드형",
    quantity: 1,
    preferredDate: "2026-12-12",
    preferredTime: "오전",
    status: "기사 배정 대기",
    request: "이사 전 청소를 원합니다.",
    memo: "고객 상담 완료. 기사 배정 필요.",
    createdAt: "2026-12-06 11:30",
  },
  {
    id: "BK-20261206-004",
    customer: "최유진",
    phone: "010-4567-8901",
    address: "대전광역시 동구 가양동 321",
    region: "동구",
    airconType: "벽걸이형",
    quantity: 1,
    preferredDate: "2026-12-13",
    preferredTime: "오후",
    status: "기사 배정 완료",
    request: "곰팡이 냄새 제거 요청",
    memo: "기사 배정 및 수락 확인 완료.",
    createdAt: "2026-12-06 13:40",
  },
  {
    id: "BK-20261206-005",
    customer: "정하늘",
    phone: "010-5678-9012",
    address: "대전광역시 대덕구 송촌동 654",
    region: "대덕구",
    airconType: "천장형",
    quantity: 3,
    preferredDate: "2026-12-14",
    preferredTime: "시간 협의",
    status: "신규 접수",
    request: "사무실 천장형 에어컨 청소",
    memo: "",
    createdAt: "2026-12-06 14:10",
  },
];

const statusStyles: Record<BookingStatus, string> = {
  "신규 접수": "bg-blue-50 text-blue-700",
  "상담 중": "bg-orange-50 text-orange-700",
  "기사 배정 대기": "bg-purple-50 text-purple-700",
  "기사 배정 완료": "bg-green-50 text-green-700",
  "예약 취소": "bg-gray-100 text-gray-500",
};

const statuses: BookingStatus[] = [
  "신규 접수",
  "상담 중",
  "기사 배정 대기",
  "기사 배정 완료",
  "예약 취소",
];

export default function CSBookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);
  const [memo, setMemo] = useState("");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        booking.customer.toLowerCase().includes(keyword) ||
        booking.phone.includes(keyword) ||
        booking.id.toLowerCase().includes(keyword);

      const matchesRegion =
        regionFilter === "전체" ||
        booking.region === regionFilter;

      const matchesStatus =
        statusFilter === "전체" ||
        booking.status === statusFilter;

      return matchesSearch && matchesRegion && matchesStatus;
    });
  }, [bookings, search, regionFilter, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: bookings.length,
      new: bookings.filter((b) => b.status === "신규 접수").length,
      consulting: bookings.filter((b) => b.status === "상담 중").length,
      waiting: bookings.filter(
        (b) => b.status === "기사 배정 대기"
      ).length,
      assigned: bookings.filter(
        (b) => b.status === "기사 배정 완료"
      ).length,
    };
  }, [bookings]);

  function updateStatus(id: string, status: BookingStatus) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );

    setSelectedBooking((prev) =>
      prev?.id === id ? { ...prev, status } : prev
    );
  }

  function openDetail(booking: Booking) {
    setSelectedBooking(booking);
    setMemo(booking.memo);
  }

  function saveMemo() {
    if (!selectedBooking) return;

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === selectedBooking.id
          ? { ...booking, memo }
          : booking
      )
    );

    setSelectedBooking((prev) =>
      prev ? { ...prev, memo } : prev
    );

    alert("상담 메모가 저장되었습니다.");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* 제목 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          예약 관리
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          고객 예약을 확인하고 상담 및 예약 상태를 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard title="전체 예약" value={counts.total} />
        <StatCard title="신규 접수" value={counts.new} color="blue" />
        <StatCard title="상담 중" value={counts.consulting} color="orange" />
        <StatCard title="배정 대기" value={counts.waiting} color="purple" />
        <StatCard title="배정 완료" value={counts.assigned} color="green" />
      </div>

      {/* 검색 및 필터 */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              예약 검색
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="고객명, 전화번호, 예약번호 검색"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              지역
            </label>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="전체">전체 지역</option>
              <option value="서구">서구</option>
              <option value="유성구">유성구</option>
              <option value="중구">중구</option>
              <option value="동구">동구</option>
              <option value="대덕구">대덕구</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              예약 상태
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

      {/* 예약 목록 */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h3 className="font-bold text-gray-900">
              예약 목록
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              검색 결과 {filteredBookings.length}건
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객정보</th>
                <th className="px-5 py-3 font-medium">지역</th>
                <th className="px-5 py-3 font-medium">에어컨 종류</th>
                <th className="px-5 py-3 font-medium">희망 방문일</th>
                <th className="px-5 py-3 font-medium">접수일</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 text-right font-medium">관리</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-gray-700">
                    {booking.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {booking.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {booking.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.region}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.airconType}
                    <span className="ml-1 text-xs text-gray-400">
                      {booking.quantity}대
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.preferredDate}
                    <p className="mt-1 text-xs text-gray-400">
                      {booking.preferredTime}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {booking.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openDetail(booking)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                    >
                      상세보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredBookings.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-gray-400"
                  >
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 예약 상세 모달 */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  예약 상세정보
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedBooking.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* 고객 정보 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 정보
                </h4>

                <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                  <DetailItem label="고객명" value={selectedBooking.customer} />
                  <DetailItem label="연락처" value={selectedBooking.phone} />
                  <div className="sm:col-span-2">
                    <DetailItem label="주소" value={selectedBooking.address} />
                  </div>
                </div>
              </div>

              {/* 청소 정보 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  청소 정보
                </h4>

                <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                  <DetailItem
                    label="에어컨 종류"
                    value={selectedBooking.airconType}
                  />
                  <DetailItem
                    label="청소 수량"
                    value={`${selectedBooking.quantity}대`}
                  />
                  <DetailItem
                    label="희망 방문일"
                    value={selectedBooking.preferredDate}
                  />
                  <DetailItem
                    label="희망 시간"
                    value={selectedBooking.preferredTime}
                  />
                </div>
              </div>

              {/* 고객 요청 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 요청사항
                </h4>
                <div className="rounded-xl border border-gray-200 p-4 text-sm leading-6 text-gray-600">
                  {selectedBooking.request || "요청사항이 없습니다."}
                </div>
              </div>

              {/* 상담 메모 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  상담 메모
                </h4>

                <textarea
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  rows={4}
                  placeholder="고객과 통화한 내용이나 특이사항을 기록하세요."
                  className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
                />

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={saveMemo}
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
                  >
                    상담 메모 저장
                  </button>
                </div>
              </div>

              {/* 상태 변경 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  예약 상태 변경
                </h4>

                <select
                  value={selectedBooking.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedBooking.id,
                      e.target.value as BookingStatus
                    )
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs leading-5 text-gray-400">
                  현재는 화면에서만 상태가 변경됩니다. 실제 기사 배정이나 고객 알림은 아직 연결되지 않았습니다.
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-200 px-6 py-4">
              <button
                onClick={() => setSelectedBooking(null)}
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
    purple: "text-purple-600",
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
