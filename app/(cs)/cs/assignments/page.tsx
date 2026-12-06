
"use client";

import { useMemo, useState } from "react";

type AssignmentStatus =
  | "배정 대기"
  | "기사 응답 대기"
  | "기사 수락"
  | "기사 거절"
  | "응답 시간 초과";

type Booking = {
  id: string;
  customer: string;
  phone: string;
  region: string;
  address: string;
  airconType: string;
  quantity: number;
  preferredDate: string;
  preferredTime: string;
  status: AssignmentStatus;
  technicianId: string | null;
  assignedAt: string | null;
};

type Technician = {
  id: string;
  name: string;
  phone: string;
  regions: string[];
  airconTypes: string[];
  status: "활동 중" | "휴무" | "정지";
  rating: number;
  completedCount: number;
};

const initialBookings: Booking[] = [
  {
    id: "BK-20261206-001",
    customer: "김민수",
    phone: "010-1234-5678",
    region: "서구",
    address: "대전광역시 서구 둔산동 123",
    airconType: "벽걸이형",
    quantity: 2,
    preferredDate: "2026-12-10",
    preferredTime: "오전",
    status: "배정 대기",
    technicianId: null,
    assignedAt: null,
  },
  {
    id: "BK-20261206-002",
    customer: "이서연",
    phone: "010-2345-6789",
    region: "유성구",
    address: "대전광역시 유성구 봉명동 456",
    airconType: "시스템에어컨",
    quantity: 4,
    preferredDate: "2026-12-11",
    preferredTime: "오후",
    status: "기사 응답 대기",
    technicianId: "T001",
    assignedAt: "2026-12-06 10:30",
  },
  {
    id: "BK-20261206-003",
    customer: "박지훈",
    phone: "010-3456-7890",
    region: "중구",
    address: "대전광역시 중구 문화동 789",
    airconType: "스탠드형",
    quantity: 1,
    preferredDate: "2026-12-12",
    preferredTime: "오전",
    status: "기사 거절",
    technicianId: "T003",
    assignedAt: "2026-12-06 11:30",
  },
  {
    id: "BK-20261206-004",
    customer: "최유진",
    phone: "010-4567-8901",
    region: "동구",
    address: "대전광역시 동구 가양동 321",
    airconType: "벽걸이형",
    quantity: 1,
    preferredDate: "2026-12-13",
    preferredTime: "오후",
    status: "기사 수락",
    technicianId: "T002",
    assignedAt: "2026-12-06 13:40",
  },
  {
    id: "BK-20261206-005",
    customer: "정하늘",
    phone: "010-5678-9012",
    region: "대덕구",
    address: "대전광역시 대덕구 송촌동 654",
    airconType: "천장형",
    quantity: 3,
    preferredDate: "2026-12-14",
    preferredTime: "시간 협의",
    status: "배정 대기",
    technicianId: null,
    assignedAt: null,
  },
];

const initialTechnicians: Technician[] = [
  {
    id: "T001",
    name: "김기사",
    phone: "010-1111-2222",
    regions: ["서구", "유성구"],
    airconTypes: ["벽걸이형", "스탠드형", "시스템에어컨"],
    status: "활동 중",
    rating: 4.9,
    completedCount: 128,
  },
  {
    id: "T002",
    name: "이기사",
    phone: "010-2222-3333",
    regions: ["동구", "중구", "대덕구"],
    airconTypes: ["벽걸이형", "스탠드형", "천장형"],
    status: "활동 중",
    rating: 4.8,
    completedCount: 96,
  },
  {
    id: "T003",
    name: "박기사",
    phone: "010-3333-4444",
    regions: ["중구", "서구"],
    airconTypes: ["벽걸이형", "시스템에어컨", "천장형"],
    status: "활동 중",
    rating: 4.7,
    completedCount: 84,
  },
  {
    id: "T004",
    name: "최기사",
    phone: "010-4444-5555",
    regions: ["유성구", "대덕구"],
    airconTypes: ["벽걸이형", "스탠드형", "천장형"],
    status: "휴무",
    rating: 4.6,
    completedCount: 62,
  },
  {
    id: "T005",
    name: "정기사",
    phone: "010-5555-6666",
    regions: ["동구", "중구", "대덕구"],
    airconTypes: ["벽걸이형", "스탠드형", "시스템에어컨", "천장형"],
    status: "정지",
    rating: 4.5,
    completedCount: 45,
  },
];

const statusStyles: Record<AssignmentStatus, string> = {
  "배정 대기": "bg-orange-50 text-orange-700",
  "기사 응답 대기": "bg-blue-50 text-blue-700",
  "기사 수락": "bg-green-50 text-green-700",
  "기사 거절": "bg-red-50 text-red-700",
  "응답 시간 초과": "bg-gray-100 text-gray-600",
};

export default function CSAssignmentsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [technicians] = useState(initialTechnicians);

  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");

  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const [selectedTechnicianId, setSelectedTechnicianId] =
    useState("");

  const [detailBooking, setDetailBooking] =
    useState<Booking | null>(null);

  const counts = useMemo(() => ({
    waiting: bookings.filter(
      (b) => b.status === "배정 대기"
    ).length,
    responding: bookings.filter(
      (b) => b.status === "기사 응답 대기"
    ).length,
    accepted: bookings.filter(
      (b) => b.status === "기사 수락"
    ).length,
    rejected: bookings.filter(
      (b) =>
        b.status === "기사 거절" ||
        b.status === "응답 시간 초과"
    ).length,
  }), [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        booking.id.toLowerCase().includes(keyword) ||
        booking.customer.toLowerCase().includes(keyword) ||
        booking.phone.includes(keyword);

      const matchesRegion =
        regionFilter === "전체" ||
        booking.region === regionFilter;

      const matchesStatus =
        statusFilter === "전체" ||
        booking.status === statusFilter;

      return matchesSearch && matchesRegion && matchesStatus;
    });
  }, [bookings, search, regionFilter, statusFilter]);

  const availableTechnicians = useMemo(() => {
    if (!selectedBooking) return [];

    return technicians.filter((technician) => {
      return (
        technician.status === "활동 중" &&
        technician.regions.includes(selectedBooking.region) &&
        technician.airconTypes.includes(selectedBooking.airconType)
      );
    });
  }, [selectedBooking, technicians]);

  function openAssignment(booking: Booking) {
    setSelectedBooking(booking);
    setSelectedTechnicianId("");
  }

  function sendAssignment() {
    if (!selectedBooking || !selectedTechnicianId) {
      alert("배정할 기사를 선택해 주세요.");
      return;
    }

    const technician = technicians.find(
      (t) => t.id === selectedTechnicianId
    );

    if (!technician) return;

    if (
      technician.status !== "활동 중" ||
      !technician.regions.includes(selectedBooking.region) ||
      !technician.airconTypes.includes(selectedBooking.airconType)
    ) {
      alert("해당 예약을 배정할 수 없는 기사입니다.");
      return;
    }

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === selectedBooking.id
          ? {
              ...booking,
              status: "기사 응답 대기",
              technicianId: technician.id,
              assignedAt: new Date().toLocaleString("ko-KR"),
            }
          : booking
      )
    );

    alert(
      `${technician.name}에게 배정 요청을 보냈습니다. (화면 예시)`
    );

    setSelectedBooking(null);
    setSelectedTechnicianId("");
  }

  function resetAssignment(booking: Booking) {
    if (
      !confirm(
        "기존 기사 배정을 해제하고 재배정 대기 상태로 변경할까요?"
      )
    ) {
      return;
    }

    setBookings((prev) =>
      prev.map((item) =>
        item.id === booking.id
          ? {
              ...item,
              status: "배정 대기",
              technicianId: null,
              assignedAt: null,
            }
          : item
      )
    );

    setDetailBooking(null);
  }

  function simulateTechnicianResponse(
    booking: Booking,
    status: "기사 수락" | "기사 거절"
  ) {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === booking.id
          ? { ...item, status }
          : item
      )
    );

    setDetailBooking((prev) =>
      prev?.id === booking.id
        ? { ...prev, status }
        : prev
    );
  }

  function getTechnicianName(id: string | null) {
    if (!id) return "-";

    return (
      technicians.find((technician) => technician.id === id)?.name ??
      "알 수 없음"
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* 제목 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          기사 배정 관리
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          예약별 협력 기사를 배정하고 수락 여부를 확인합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard title="배정 대기" value={counts.waiting} color="orange" />
        <StatCard title="기사 응답 대기" value={counts.responding} color="blue" />
        <StatCard title="기사 수락" value={counts.accepted} color="green" />
        <StatCard title="거절 및 시간 초과" value={counts.rejected} color="red" />
      </div>

      {/* 검색 */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              예약 검색
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="예약번호, 고객명, 전화번호"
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
              배정 상태
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="전체">전체 상태</option>
              {Object.keys(statusStyles).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 예약별 배정 현황 */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h3 className="font-bold text-gray-900">
            예약별 기사 배정 현황
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            총 {filteredBookings.length}건의 예약
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객</th>
                <th className="px-5 py-3 font-medium">지역</th>
                <th className="px-5 py-3 font-medium">에어컨</th>
                <th className="px-5 py-3 font-medium">희망 방문일</th>
                <th className="px-5 py-3 font-medium">배정 기사</th>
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

                  <td className="px-5 py-4 text-gray-700">
                    {booking.customer}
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

                  <td className="px-5 py-4 text-gray-700">
                    {getTechnicianName(booking.technicianId)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[booking.status]}`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setDetailBooking(booking)}
                        className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                      >
                        상세
                      </button>

                      {booking.status !== "기사 수락" && (
                        <button
                          onClick={() => openAssignment(booking)}
                          className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          {booking.technicianId ? "재배정" : "기사 배정"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-gray-400">
                    예약 내역이 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 기사 배정 모달 */}
      {selectedBooking && (
        <Modal onClose={() => setSelectedBooking(null)}>
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                협력 기사 배정
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {selectedBooking.id}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <p className="font-semibold text-gray-900">
                {selectedBooking.customer} 고객
              </p>
              <p className="mt-2 text-sm text-gray-600">
                {selectedBooking.address}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {selectedBooking.airconType} {selectedBooking.quantity}대
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {selectedBooking.preferredDate} / {selectedBooking.preferredTime}
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-bold text-gray-800">
                배정 가능한 기사
              </h4>

              {availableTechnicians.length === 0 ? (
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-700">
                  해당 지역과 에어컨 종류에 맞는 활동 중인 기사가 없습니다.
                </div>
              ) : (
                <div className="space-y-3">
                  {availableTechnicians.map((technician) => (
                    <label
                      key={technician.id}
                      className={`block cursor-pointer rounded-xl border p-4 transition ${
                        selectedTechnicianId === technician.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="technician"
                          value={technician.id}
                          checked={selectedTechnicianId === technician.id}
                          onChange={(e) =>
                            setSelectedTechnicianId(e.target.value)
                          }
                          className="mt-1"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-gray-900">
                              {technician.name}
                            </p>
                            <span className="text-sm font-semibold text-orange-500">
                              ★ {technician.rating}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-gray-500">
                            {technician.phone}
                          </p>

                          <p className="mt-2 text-xs text-gray-600">
                            활동 지역: {technician.regions.join(", ")}
                          </p>

                          <p className="mt-1 text-xs text-gray-600">
                            청소 가능: {technician.airconTypes.join(", ")}
                          </p>

                          <p className="mt-2 text-xs text-gray-400">
                            누적 작업 {technician.completedCount}건
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
              <button
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600"
              >
                취소
              </button>

              <button
                onClick={sendAssignment}
                disabled={!selectedTechnicianId}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                기사 배정 요청
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* 배정 상세 모달 */}
      {detailBooking && (
        <Modal onClose={() => setDetailBooking(null)}>
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                배정 상세정보
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {detailBooking.id}
              </p>
            </div>

            <div className="space-y-3 rounded-xl bg-gray-50 p-4 text-sm">
              <DetailRow label="고객명" value={detailBooking.customer} />
              <DetailRow label="연락처" value={detailBooking.phone} />
              <DetailRow label="주소" value={detailBooking.address} />
              <DetailRow
                label="청소 종류"
                value={`${detailBooking.airconType} ${detailBooking.quantity}대`}
              />
              <DetailRow
                label="희망 일정"
                value={`${detailBooking.preferredDate} / ${detailBooking.preferredTime}`}
              />
              <DetailRow
                label="배정 기사"
                value={getTechnicianName(detailBooking.technicianId)}
              />
              <DetailRow
                label="배정 상태"
                value={detailBooking.status}
              />
              <DetailRow
                label="배정 요청 시각"
                value={detailBooking.assignedAt ?? "-"}
              />
            </div>

            {detailBooking.status === "기사 응답 대기" && (
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-800">
                  기사 응답 대기 중
                </p>
                <p className="mt-1 text-xs text-blue-600">
                  아래 버튼은 실제 기사의 응답이 아닌 UI 테스트용입니다.
                </p>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() =>
                      simulateTechnicianResponse(detailBooking, "기사 수락")
                    }
                    className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white"
                  >
                    수락 테스트
                  </button>

                  <button
                    onClick={() =>
                      simulateTechnicianResponse(detailBooking, "기사 거절")
                    }
                    className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white"
                  >
                    거절 테스트
                  </button>
                </div>
              </div>
            )}

            {detailBooking.status === "기사 수락" && (
              <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                기사가 배정 요청을 수락했습니다.
              </div>
            )}

            <div className="flex justify-between gap-2 border-t border-gray-100 pt-4">
              <button
                onClick={() => resetAssignment(detailBooking)}
                disabled={!detailBooking.technicianId}
                className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 disabled:opacity-40"
              >
                배정 해제 및 재배정
              </button>

              <button
                onClick={() => setDetailBooking(null)}
                className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                닫기
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  const styles: Record<string, string> = {
    orange: "text-orange-600",
    blue: "text-blue-600",
    green: "text-green-600",
    red: "text-red-600",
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

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="break-words font-medium text-gray-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  );
}
