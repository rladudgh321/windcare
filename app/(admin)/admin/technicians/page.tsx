
"use client";

import { useMemo, useState } from "react";

type TechnicianStatus = "활동 중" | "배정 불가" | "계약 종료";

type Technician = {
  id: string;
  name: string;
  phone: string;
  districts: string[];
  specialties: string[];
  status: TechnicianStatus;
  joinedAt: string;
};

const initialTechnicians: Technician[] = [
  {
    id: "T001",
    name: "김기사",
    phone: "010-1234-5678",
    districts: ["서구", "유성구"],
    specialties: ["벽걸이", "스탠드", "시스템"],
    status: "활동 중",
    joinedAt: "2026-10-01",
  },
  {
    id: "T002",
    name: "박기사",
    phone: "010-2345-6789",
    districts: ["동구", "중구"],
    specialties: ["벽걸이", "스탠드"],
    status: "활동 중",
    joinedAt: "2026-10-05",
  },
  {
    id: "T003",
    name: "이기사",
    phone: "010-3456-7890",
    districts: ["대덕구", "동구"],
    specialties: ["벽걸이", "시스템"],
    status: "배정 불가",
    joinedAt: "2026-10-10",
  },
  {
    id: "T004",
    name: "최기사",
    phone: "010-4567-8901",
    districts: ["서구", "중구", "유성구"],
    specialties: ["벽걸이", "스탠드", "시스템"],
    status: "활동 중",
    joinedAt: "2026-10-15",
  },
  {
    id: "T005",
    name: "정기사",
    phone: "010-5678-9012",
    districts: ["유성구"],
    specialties: ["스탠드"],
    status: "계약 종료",
    joinedAt: "2026-09-20",
  },
];

const districts = ["서구", "유성구", "중구", "동구", "대덕구"];

const statusStyles: Record<TechnicianStatus, string> = {
  "활동 중": "bg-green-50 text-green-700",
  "배정 불가": "bg-amber-50 text-amber-700",
  "계약 종료": "bg-gray-100 text-gray-500",
};

export default function TechniciansPage() {
  const [technicians, setTechnicians] = useState(initialTechnicians);
  const [keyword, setKeyword] = useState("");
  const [districtFilter, setDistrictFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedTechnician, setSelectedTechnician] =
    useState<Technician | null>(null);

  const filteredTechnicians = useMemo(() => {
    return technicians.filter((technician) => {
      const matchesKeyword =
        `${technician.id} ${technician.name} ${technician.phone}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesDistrict =
        districtFilter === "전체" ||
        technician.districts.includes(districtFilter);

      const matchesStatus =
        statusFilter === "전체" ||
        technician.status === statusFilter;

      return matchesKeyword && matchesDistrict && matchesStatus;
    });
  }, [technicians, keyword, districtFilter, statusFilter]);

  const updateStatus = (
    id: string,
    status: TechnicianStatus
  ) => {
    setTechnicians((previous) =>
      previous.map((technician) =>
        technician.id === id
          ? { ...technician, status }
          : technician
      )
    );

    setSelectedTechnician((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );
  };

  const counts = {
    total: technicians.length,
    active: technicians.filter((t) => t.status === "활동 중").length,
    unavailable: technicians.filter(
      (t) => t.status === "배정 불가"
    ).length,
    ended: technicians.filter(
      (t) => t.status === "계약 종료"
    ).length,
  };

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            기사 관리
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            바람길케어 협력 기사의 정보와 활동 상태를 관리합니다.
          </p>
        </div>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          { label: "전체 기사", value: counts.total, color: "text-gray-900" },
          { label: "활동 중", value: counts.active, color: "text-green-600" },
          { label: "배정 불가", value: counts.unavailable, color: "text-amber-600" },
          { label: "계약 종료", value: counts.ended, color: "text-gray-500" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-3xl font-bold ${item.color}`}>
              {item.value}
              <span className="ml-1 text-sm font-normal text-gray-400">
                명
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* 검색 및 필터 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="기사명, 연락처, 기사번호 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 활동 지역</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 활동 상태</option>
            <option value="활동 중">활동 중</option>
            <option value="배정 불가">배정 불가</option>
            <option value="계약 종료">계약 종료</option>
          </select>
        </div>
      </div>

      {/* 기사 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            협력 기사 목록
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredTechnicians.length}명
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">기사번호</th>
                <th className="px-5 py-3 font-medium">기사 정보</th>
                <th className="px-5 py-3 font-medium">활동 지역</th>
                <th className="px-5 py-3 font-medium">작업 가능 기종</th>
                <th className="px-5 py-3 font-medium">등록일</th>
                <th className="px-5 py-3 font-medium">활동 상태</th>
                <th className="px-5 py-3 font-medium">상세 정보</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTechnicians.map((technician) => (
                <tr key={technician.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {technician.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {technician.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {technician.phone}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {technician.districts.join(", ")}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {technician.specialties.join(", ")}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {technician.joinedAt}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={technician.status}
                      onChange={(e) =>
                        updateStatus(
                          technician.id,
                          e.target.value as TechnicianStatus
                        )
                      }
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[technician.status]}`}
                    >
                      <option value="활동 중">활동 중</option>
                      <option value="배정 불가">배정 불가</option>
                      <option value="계약 종료">계약 종료</option>
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedTechnician(technician)}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                    >
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTechnicians.length === 0 && (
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

      {/* 상세 정보 모달 */}
      {selectedTechnician && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                기사 상세 정보
              </h2>
              <button
                type="button"
                onClick={() => setSelectedTechnician(null)}
                className="text-2xl text-gray-400 hover:text-gray-700"
                aria-label="닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500">기사번호</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">기사명</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">연락처</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">활동 지역</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.districts.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">작업 가능 기종</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.specialties.join(", ")}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">활동 상태</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTechnician.status]}`}
                >
                  {selectedTechnician.status}
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-500">등록일</p>
                <p className="mt-1 font-semibold">
                  {selectedTechnician.joinedAt}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedTechnician(null)}
              className="mt-7 w-full rounded-lg bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-400">
        현재는 화면 확인을 위한 임시 데이터입니다.
        실제 기사 등록 및 수정 기능은 데이터베이스 연동 단계에서 구현합니다.
      </p>
    </div>
  );
}
