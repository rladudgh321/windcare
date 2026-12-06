
"use client";

import { useMemo, useState } from "react";

type BookingStatus =
  | "신규 접수"
  | "기사 배정 대기"
  | "기사 배정 완료"
  | "작업 진행 중"
  | "작업 완료"
  | "취소";

type Booking = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  district: string;
  airconType: string;
  quantity: number;
  preferredDate: string;
  status: BookingStatus;
  createdAt: string;
};

const initialBookings: Booking[] = [
  {
    id: "BC-00128",
    customer: "홍길동",
    phone: "010-1234-5678",
    address: "대전 서구 둔산동",
    district: "서구",
    airconType: "벽걸이",
    quantity: 1,
    preferredDate: "2026-12-10",
    status: "신규 접수",
    createdAt: "2026-12-06",
  },
  {
    id: "BC-00127",
    customer: "김철수",
    phone: "010-2345-6789",
    address: "대전 유성구 봉명동",
    district: "유성구",
    airconType: "시스템",
    quantity: 3,
    preferredDate: "2026-12-11",
    status: "기사 배정 대기",
    createdAt: "2026-12-06",
  },
  {
    id: "BC-00126",
    customer: "이영희",
    phone: "010-3456-7890",
    address: "대전 중구 문화동",
    district: "중구",
    airconType: "스탠드",
    quantity: 1,
    preferredDate: "2026-12-08",
    status: "작업 완료",
    createdAt: "2026-12-05",
  },
  {
    id: "BC-00125",
    customer: "박민수",
    phone: "010-4567-8901",
    address: "대전 동구 가오동",
    district: "동구",
    airconType: "벽걸이",
    quantity: 2,
    preferredDate: "2026-12-12",
    status: "기사 배정 완료",
    createdAt: "2026-12-05",
  },
  {
    id: "BC-00124",
    customer: "최서연",
    phone: "010-5678-9012",
    address: "대전 대덕구 송촌동",
    district: "대덕구",
    airconType: "천장형",
    quantity: 4,
    preferredDate: "2026-12-09",
    status: "취소",
    createdAt: "2026-12-04",
  },
];

const statuses: BookingStatus[] = [
  "신규 접수",
  "기사 배정 대기",
  "기사 배정 완료",
  "작업 진행 중",
  "작업 완료",
  "취소",
];

function getStatusStyle(status: BookingStatus) {
  switch (status) {
    case "신규 접수":
      return "bg-blue-50 text-blue-700";
    case "기사 배정 대기":
      return "bg-amber-50 text-amber-700";
    case "기사 배정 완료":
      return "bg-purple-50 text-purple-700";
    case "작업 진행 중":
      return "bg-indigo-50 text-indigo-700";
    case "작업 완료":
      return "bg-green-50 text-green-700";
    case "취소":
      return "bg-gray-100 text-gray-500";
  }
}

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [districtFilter, setDistrictFilter] = useState("전체");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesKeyword = [
        booking.id,
        booking.customer,
        booking.phone,
        booking.address,
      ].some((value) =>
        value.toLowerCase().includes(keyword.toLowerCase())
      );

      const matchesStatus =
        statusFilter === "전체" || booking.status === statusFilter;

      const matchesDistrict =
        districtFilter === "전체" ||
        booking.district === districtFilter;

      return matchesKeyword && matchesStatus && matchesDistrict;
    });
  }, [bookings, keyword, statusFilter, districtFilter]);

  const updateStatus = (id: string, status: BookingStatus) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  };

  const counts = {
    total: bookings.length,
    new: bookings.filter((b) => b.status === "신규 접수").length,
    waiting: bookings.filter(
      (b) => b.status === "기사 배정 대기"
    ).length,
    completed: bookings.filter(
      (b) => b.status === "작업 완료"
    ).length,
  };

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            예약 관리
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            고객의 에어컨 청소 신청 내역을 관리합니다.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setKeyword("");
            setStatusFilter("전체");
            setDistrictFilter("전체");
          }}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
        >
          필터 초기화
        </button>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "전체 예약", value: counts.total, color: "text-gray-900" },
          { label: "신규 접수", value: counts.new, color: "text-blue-600" },
          { label: "기사 배정 대기", value: counts.waiting, color: "text-amber-600" },
          { label: "작업 완료", value: counts.completed, color: "text-green-600" },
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

      {/* 검색 및 필터 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="예약번호, 고객명, 연락처, 주소 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="전체">전체 예약 상태</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="전체">전체 지역</option>
            <option value="서구">서구</option>
            <option value="유성구">유성구</option>
            <option value="중구">중구</option>
            <option value="동구">동구</option>
            <option value="대덕구">대덕구</option>
          </select>
        </div>
      </div>

      {/* 예약 테이블 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              예약 목록
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              검색 결과 {filteredBookings.length}건
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객정보</th>
                <th className="px-5 py-3 font-medium">주소</th>
                <th className="px-5 py-3 font-medium">에어컨 종류</th>
                <th className="px-5 py-3 font-medium">희망일</th>
                <th className="px-5 py-3 font-medium">접수일</th>
                <th className="px-5 py-3 font-medium">예약 상태</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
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
                    {booking.address}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {booking.airconType}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {booking.quantity}대
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {booking.preferredDate}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {booking.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        updateStatus(
                          booking.id,
                          e.target.value as BookingStatus
                        )
                      }
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold outline-none ${getStatusStyle(
                        booking.status
                      )}`}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {filteredBookings.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-16 text-center text-gray-400"
                  >
                    검색 조건에 맞는 예약이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-gray-400">
        현재는 화면 구현을 위한 임시 데이터입니다.
        실제 데이터 연동은 PostgreSQL 및 Prisma 연결 단계에서 진행합니다.
      </p>
    </div>
  );
}
