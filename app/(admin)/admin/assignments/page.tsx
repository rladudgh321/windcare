
"use client";

import { useMemo, useState } from "react";

type AssignmentStatus = "배정 대기" | "배정 완료" | "배정 거절";

type Assignment = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  district: string;
  airconType: string;
  quantity: number;
  preferredDate: string;
  technician: string;
  status: AssignmentStatus;
};

const technicians = [
  { id: "T001", name: "김기사", districts: ["서구", "유성구"] },
  { id: "T002", name: "박기사", districts: ["동구", "중구"] },
  { id: "T003", name: "이기사", districts: ["대덕구", "동구"] },
  { id: "T004", name: "최기사", districts: ["서구", "중구", "유성구"] },
];

const initialAssignments: Assignment[] = [
  {
    id: "BC-00128",
    customer: "홍길동",
    phone: "010-1234-5678",
    address: "대전 서구 둔산동",
    district: "서구",
    airconType: "벽걸이",
    quantity: 1,
    preferredDate: "2026-12-10",
    technician: "",
    status: "배정 대기",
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
    technician: "김기사",
    status: "배정 완료",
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
    technician: "",
    status: "배정 대기",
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
    technician: "이기사",
    status: "배정 완료",
  },
];

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [districtFilter, setDistrictFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [keyword, setKeyword] = useState("");

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const matchesDistrict =
        districtFilter === "전체" || item.district === districtFilter;

      const matchesStatus =
        statusFilter === "전체" || item.status === statusFilter;

      const matchesKeyword =
        `${item.id} ${item.customer} ${item.address}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      return matchesDistrict && matchesStatus && matchesKeyword;
    });
  }, [assignments, districtFilter, statusFilter, keyword]);

  const assignTechnician = (id: string, technician: string) => {
    setAssignments((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              technician,
              status: technician ? "배정 완료" : "배정 대기",
            }
          : item
      )
    );
  };

  const pendingCount = assignments.filter(
    (item) => item.status === "배정 대기"
  ).length;

  const completedCount = assignments.filter(
    (item) => item.status === "배정 완료"
  ).length;

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          기사 배정 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          고객 예약에 지역별 협력 기사를 배정합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">기사 배정 대기</p>
          <p className="mt-2 text-3xl font-bold text-amber-600">
            {pendingCount}
            <span className="ml-1 text-sm font-normal text-gray-400">
              건
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">기사 배정 완료</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {completedCount}
            <span className="ml-1 text-sm font-normal text-gray-400">
              건
            </span>
          </p>
        </div>
      </div>

      {/* 검색 및 필터 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="예약번호, 고객명, 주소 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 지역</option>
            <option value="서구">서구</option>
            <option value="유성구">유성구</option>
            <option value="중구">중구</option>
            <option value="동구">동구</option>
            <option value="대덕구">대덕구</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 배정 상태</option>
            <option value="배정 대기">배정 대기</option>
            <option value="배정 완료">배정 완료</option>
            <option value="배정 거절">배정 거절</option>
          </select>
        </div>
      </div>

      {/* 배정 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            예약별 기사 배정
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            총 {filteredAssignments.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">예약번호</th>
                <th className="px-5 py-3 font-medium">고객정보</th>
                <th className="px-5 py-3 font-medium">주소</th>
                <th className="px-5 py-3 font-medium">청소 정보</th>
                <th className="px-5 py-3 font-medium">희망일</th>
                <th className="px-5 py-3 font-medium">기사 선택</th>
                <th className="px-5 py-3 font-medium">배정 상태</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredAssignments.map((item) => {
                const availableTechnicians = technicians.filter(
                  (technician) =>
                    technician.districts.includes(item.district)
                );

                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-semibold text-blue-600">
                      {item.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {item.customer}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.address}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium">{item.airconType}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.quantity}대
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.preferredDate}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={item.technician}
                        onChange={(e) =>
                          assignTechnician(item.id, e.target.value)
                        }
                        className="max-w-40 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                      >
                        <option value="">기사 선택</option>
                        {availableTechnicians.map((technician) => (
                          <option
                            key={technician.id}
                            value={technician.name}
                          >
                            {technician.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          item.status === "배정 완료"
                            ? "bg-green-50 text-green-700"
                            : item.status === "배정 거절"
                              ? "bg-red-50 text-red-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredAssignments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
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

      <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
        <p className="font-semibold">현재 개발 상태</p>
        <p className="mt-1">
          임시 데이터로 기사 배정 화면을 구현했습니다.
          실제 기사 정보와 예약 정보는 추후 Prisma 데이터베이스와 연결합니다.
        </p>
      </div>
    </div>
  );
}
