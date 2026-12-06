
"use client";

import { useMemo, useState } from "react";

type StaffStatus = "활성" | "초대 대기" | "정지";

type Staff = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: StaffStatus;
  createdAt: string;
  lastLogin: string;
  memo: string;
};

const initialStaff: Staff[] = [
  {
    id: 1,
    name: "김민수",
    email: "minsu@example.com",
    phone: "010-1234-5678",
    status: "활성",
    createdAt: "2026-11-20",
    lastLogin: "2026-12-06 09:30",
    memo: "대전 지역 고객 상담 담당",
  },
  {
    id: 2,
    name: "이지은",
    email: "jieun@example.com",
    phone: "010-2345-6789",
    status: "활성",
    createdAt: "2026-11-25",
    lastLogin: "2026-12-05 16:20",
    memo: "예약 접수 및 기사 배정 담당",
  },
  {
    id: 3,
    name: "박준호",
    email: "junho@example.com",
    phone: "010-3456-7890",
    status: "초대 대기",
    createdAt: "2026-12-01",
    lastLogin: "-",
    memo: "신규 CS 담당자",
  },
];

const permissions = [
  {
    category: "고객 및 예약 관리",
    items: [
      "고객 예약 조회",
      "고객 정보 수정",
      "예약 일정 변경",
      "고객 상담 기록 작성",
    ],
  },
  {
    category: "기사 배정 관리",
    items: [
      "협력 기사 목록 조회",
      "기사 배정 확정",
      "기사 재배정",
      "기사 수락 및 거절 상태 확인",
    ],
  },
  {
    category: "견적 및 고객 응대",
    items: [
      "기사 견적 조회",
      "고객 견적 안내",
      "고객 동의 상태 확인",
      "리뷰 및 민원 접수",
    ],
  },
];

const restrictedPermissions = [
  "PG 결제 취소 및 환불 승인",
  "기사 정산 및 송금",
  "기사 정산 계좌 변경",
  "플랫폼 수수료율 변경",
  "사업자 및 회사 정보 변경",
  "관리자 계정 및 권한 관리",
  "고객 데이터 대량 다운로드",
];

export default function StaffPage() {
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    memo: "",
  });

  const filteredStaff = useMemo(() => {
    return staff.filter((person) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        person.name.toLowerCase().includes(keyword) ||
        person.email.toLowerCase().includes(keyword) ||
        person.phone.includes(search);

      const matchesStatus =
        statusFilter === "전체" || person.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [staff, search, statusFilter]);

  const activeCount = staff.filter((item) => item.status === "활성").length;
  const pendingCount = staff.filter(
    (item) => item.status === "초대 대기"
  ).length;
  const stoppedCount = staff.filter((item) => item.status === "정지").length;

  const handleCreateStaff = () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("이름, 이메일, 연락처를 입력해주세요.");
      return;
    }

    const newStaff: Staff = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      status: "초대 대기",
      createdAt: new Date().toISOString().slice(0, 10),
      lastLogin: "-",
      memo: form.memo.trim(),
    };

    setStaff((prev) => [newStaff, ...prev]);
    setForm({ name: "", email: "", phone: "", memo: "" });
    setShowCreateModal(false);

    alert(
      "CS 담당자가 목록에 추가되었습니다. 실제 초대 이메일 발송 기능은 아직 연결되지 않았습니다."
    );
  };

  const handleToggleStatus = (person: Staff) => {
    const nextStatus: StaffStatus =
      person.status === "정지" ? "활성" : "정지";

    if (
      !confirm(
        `${person.name} 담당자의 계정을 ${
          nextStatus === "정지" ? "정지" : "활성화"
        }하시겠습니까?`
      )
    ) {
      return;
    }

    setStaff((prev) =>
      prev.map((item) =>
        item.id === person.id ? { ...item, status: nextStatus } : item
      )
    );

    setSelectedStaff(null);
  };

  const statusStyle = (status: StaffStatus) => {
    switch (status) {
      case "활성":
        return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
      case "초대 대기":
        return "bg-amber-50 text-amber-700 ring-amber-600/20";
      case "정지":
        return "bg-gray-100 text-gray-600 ring-gray-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            CS 담당자 관리
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            외주 CS 담당자의 계정과 업무 권한을 관리합니다.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700"
        >
          <span className="text-lg leading-none">+</span>
          CS 담당자 등록
        </button>
      </div>

      {/* 안내 */}
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex gap-3">
          <div className="text-lg">ⓘ</div>
          <div>
            <p className="text-sm font-semibold text-blue-900">
              CS 담당자 권한 안내
            </p>
            <p className="mt-1 text-sm leading-6 text-blue-800">
              CS 담당자는 고객 상담, 예약 관리, 기사 배정 및 재배정 업무를
              수행할 수 있습니다. 결제 취소, 환불 승인, 정산, 수수료 변경 및
              관리자 계정 관리는 대표 관리자만 가능합니다.
            </p>
          </div>
        </div>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="전체 담당자"
          value={staff.length}
          description="등록된 CS 계정"
        />
        <StatCard
          title="활성 계정"
          value={activeCount}
          description="현재 업무 가능"
          color="green"
        />
        <StatCard
          title="초대 대기 / 정지"
          value={`${pendingCount} / ${stoppedCount}`}
          description="계정 상태 확인 필요"
          color="amber"
        />
      </div>

      {/* 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">담당자 목록</h2>
            <p className="mt-1 text-xs text-gray-500">
              담당자 계정 및 접속 상태를 확인할 수 있습니다.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="이름, 이메일, 연락처 검색"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400 sm:w-64"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-400"
            >
              <option value="전체">전체 상태</option>
              <option value="활성">활성</option>
              <option value="초대 대기">초대 대기</option>
              <option value="정지">정지</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">담당자</th>
                <th className="px-5 py-3 font-medium">연락처</th>
                <th className="px-5 py-3 font-medium">계정 상태</th>
                <th className="px-5 py-3 font-medium">등록일</th>
                <th className="px-5 py-3 font-medium">최근 로그인</th>
                <th className="px-5 py-3 text-right font-medium">관리</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStaff.map((person) => (
                <tr key={person.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-gray-900">
                      {person.name}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {person.email}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {person.phone}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyle(
                        person.status
                      )}`}
                    >
                      {person.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {person.createdAt}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {person.lastLogin}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedStaff(person)}
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                    >
                      상세 관리
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStaff.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-gray-400"
                  >
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
          총 {filteredStaff.length}명의 담당자
        </div>
      </div>

      {/* 권한 안내 */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold text-gray-900">
            CS 담당자 허용 권한
          </h3>

          <div className="mt-4 space-y-4">
            {permissions.map((group) => (
              <div key={group.category}>
                <p className="mb-2 text-xs font-semibold text-gray-500">
                  {group.category}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <span className="text-emerald-600">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-red-100 bg-white p-5">
          <h3 className="font-semibold text-gray-900">
            대표 전용 권한
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            CS 담당자는 아래 기능에 접근할 수 없습니다.
          </p>

          <div className="mt-4 space-y-3">
            {restrictedPermissions.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <span className="text-red-500">×</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 담당자 등록 모달 */}
      {showCreateModal && (
        <Modal
          title="CS 담당자 등록"
          onClose={() => setShowCreateModal(false)}
        >
          <div className="space-y-4">
            <p className="text-sm leading-6 text-gray-500">
              담당자 정보를 입력하세요. 등록된 계정에는 CS 담당자 권한만
              부여하도록 설계합니다.
            </p>

            <FormField label="이름">
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="담당자 이름"
                className="form-input"
              />
            </FormField>

            <FormField label="이메일">
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="example@email.com"
                className="form-input"
              />
            </FormField>

            <FormField label="연락처">
              <input
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="010-0000-0000"
                className="form-input"
              />
            </FormField>

            <FormField label="관리 메모">
              <textarea
                value={form.memo}
                onChange={(e) =>
                  setForm({ ...form, memo: e.target.value })
                }
                placeholder="담당 업무 또는 참고사항"
                rows={3}
                className="form-input resize-none"
              />
            </FormField>

            <div className="rounded-lg bg-gray-50 p-3 text-xs leading-5 text-gray-600">
              기본 역할: CS 담당자
              <br />
              결제·환불 승인 및 정산 권한: 없음
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700"
              >
                취소
              </button>
              <button
                onClick={handleCreateStaff}
                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
              >
                담당자 등록
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* 상세 관리 모달 */}
      {selectedStaff && (
        <Modal
          title="담당자 상세 관리"
          onClose={() => setSelectedStaff(null)}
        >
          <div className="space-y-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <div className="text-lg font-bold text-gray-900">
                {selectedStaff.name}
              </div>
              <div className="mt-1 text-sm text-gray-500">
                {selectedStaff.email}
              </div>
              <div className="mt-1 text-sm text-gray-500">
                {selectedStaff.phone}
              </div>
              <div className="mt-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyle(
                    selectedStaff.status
                  )}`}
                >
                  {selectedStaff.status}
                </span>
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold text-gray-900">
                계정 권한
              </h4>
              <p className="rounded-lg border border-gray-200 p-3 text-sm text-gray-600">
                CS 담당자 권한
                <br />
                예약 관리 및 기사 배정 가능
                <br />
                환불 승인 및 정산 관리 불가
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold text-gray-900">
                관리 메모
              </h4>
              <p className="rounded-lg border border-gray-200 p-3 text-sm text-gray-600">
                {selectedStaff.memo || "등록된 메모가 없습니다."}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-between">
              <button
                onClick={() => handleToggleStatus(selectedStaff)}
                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                {selectedStaff.status === "정지"
                  ? "계정 활성화"
                  : "계정 정지"}
              </button>

              <button
                onClick={() => setSelectedStaff(null)}
                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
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
  description,
  color = "gray",
}: {
  title: string;
  value: string | number;
  description: string;
  color?: "gray" | "green" | "amber";
}) {
  const colors = {
    gray: "text-gray-900",
    green: "text-emerald-600",
    amber: "text-amber-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`mt-2 text-2xl font-bold ${colors[color]}`}>{value}</p>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xl text-gray-400 hover:bg-gray-100"
            aria-label="닫기"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
}
