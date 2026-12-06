
"use client";

import { useMemo, useState } from "react";

type ReviewType = "후기" | "민원";

type ReviewStatus =
  | "접수"
  | "확인 중"
  | "처리 중"
  | "답변 완료"
  | "종결";

type Review = {
  id: string;
  bookingId: string;
  customer: string;
  phone: string;
  region: string;
  type: ReviewType;
  rating: number | null;
  title: string;
  content: string;
  status: ReviewStatus;
  createdAt: string;
  managerMemo: string;
  reply: string;
  isPublic: boolean;
};

const initialReviews: Review[] = [
  {
    id: "RV-20261206-001",
    bookingId: "BK-20261201-001",
    customer: "김민수",
    phone: "010-1234-5678",
    region: "서구",
    type: "후기",
    rating: 5,
    title: "깨끗하게 청소해 주셨어요.",
    content: "기사님이 친절하고 에어컨도 깨끗하게 청소해 주셨습니다. 다음에도 이용하겠습니다.",
    status: "접수",
    createdAt: "2026-12-06 09:20",
    managerMemo: "",
    reply: "",
    isPublic: true,
  },
  {
    id: "RV-20261206-002",
    bookingId: "BK-20261202-003",
    customer: "이서연",
    phone: "010-2345-6789",
    region: "유성구",
    type: "민원",
    rating: null,
    title: "예약 시간 지연",
    content: "약속한 시간보다 1시간 늦게 도착했습니다. 사전에 연락도 없어서 불편했습니다.",
    status: "확인 중",
    createdAt: "2026-12-06 10:15",
    managerMemo: "담당 기사에게 지연 사유 확인 요청.",
    reply: "",
    isPublic: false,
  },
  {
    id: "RV-20261206-003",
    bookingId: "BK-20261203-002",
    customer: "박지훈",
    phone: "010-3456-7890",
    region: "중구",
    type: "후기",
    rating: 3,
    title: "청소는 괜찮았지만 아쉬웠어요.",
    content: "청소 결과는 괜찮았지만 작업 시간이 예상보다 길었습니다.",
    status: "처리 중",
    createdAt: "2026-12-06 11:30",
    managerMemo: "고객에게 작업 소요 시간 안내 완료.",
    reply: "",
    isPublic: true,
  },
  {
    id: "RV-20261206-004",
    bookingId: "BK-20261204-001",
    customer: "최유진",
    phone: "010-4567-8901",
    region: "동구",
    type: "민원",
    rating: null,
    title: "청소 후 냄새 발생",
    content: "청소 이후에도 에어컨에서 냄새가 발생한다고 합니다. 재점검을 요청했습니다.",
    status: "처리 중",
    createdAt: "2026-12-06 13:40",
    managerMemo: "기사에게 재방문 가능 여부 확인 중.",
    reply: "",
    isPublic: false,
  },
  {
    id: "RV-20261206-005",
    bookingId: "BK-20261205-002",
    customer: "정하늘",
    phone: "010-5678-9012",
    region: "대덕구",
    type: "후기",
    rating: 4,
    title: "전반적으로 만족합니다.",
    content: "예약부터 청소까지 전반적으로 만족스러웠습니다.",
    status: "답변 완료",
    createdAt: "2026-12-06 14:10",
    managerMemo: "",
    reply: "바람길케어를 이용해 주셔서 감사합니다. 다음에도 만족스러운 서비스를 제공하겠습니다.",
    isPublic: true,
  },
];

const statusStyles: Record<ReviewStatus, string> = {
  접수: "bg-blue-50 text-blue-700",
  "확인 중": "bg-orange-50 text-orange-700",
  "처리 중": "bg-purple-50 text-purple-700",
  "답변 완료": "bg-green-50 text-green-700",
  종결: "bg-gray-100 text-gray-600",
};

const statuses: ReviewStatus[] = [
  "접수",
  "확인 중",
  "처리 중",
  "답변 완료",
  "종결",
];

export default function CSReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");

  const [selectedReview, setSelectedReview] =
    useState<Review | null>(null);

  const [managerMemo, setManagerMemo] = useState("");
  const [reply, setReply] = useState("");

  const counts = useMemo(() => ({
    total: reviews.length,
    complaints: reviews.filter((r) => r.type === "민원").length,
    reviews: reviews.filter((r) => r.type === "후기").length,
    processing: reviews.filter(
      (r) =>
        r.status === "접수" ||
        r.status === "확인 중" ||
        r.status === "처리 중"
    ).length,
    completed: reviews.filter(
      (r) =>
        r.status === "답변 완료" ||
        r.status === "종결"
    ).length,
  }), [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        review.id.toLowerCase().includes(keyword) ||
        review.bookingId.toLowerCase().includes(keyword) ||
        review.customer.toLowerCase().includes(keyword) ||
        review.phone.includes(keyword) ||
        review.title.toLowerCase().includes(keyword);

      const matchesType =
        typeFilter === "전체" || review.type === typeFilter;

      const matchesStatus =
        statusFilter === "전체" || review.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [reviews, search, typeFilter, statusFilter]);

  function openDetail(review: Review) {
    setSelectedReview(review);
    setManagerMemo(review.managerMemo);
    setReply(review.reply);
  }

  function updateReview(patch: Partial<Review>) {
    if (!selectedReview) return;

    const updated = {
      ...selectedReview,
      ...patch,
    };

    setReviews((prev) =>
      prev.map((review) =>
        review.id === selectedReview.id ? updated : review
      )
    );

    setSelectedReview(updated);
  }

  function saveManagerMemo() {
    updateReview({ managerMemo });
    alert("처리 메모를 저장했습니다.");
  }

  function saveReply() {
    if (!reply.trim()) {
      alert("답변 내용을 입력해 주세요.");
      return;
    }

    updateReview({
      reply,
      status: "답변 완료",
    });

    alert("답변을 저장했습니다. 실제 고객 발송은 연결되지 않았습니다.");
  }

  function togglePublic() {
    if (!selectedReview) return;

    updateReview({
      isPublic: !selectedReview.isPublic,
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* 제목 */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          민원 및 후기 관리
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          고객 의견을 확인하고 민원 처리 및 후기 답변을 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard title="전체 접수" value={counts.total} />
        <StatCard title="민원" value={counts.complaints} color="red" />
        <StatCard title="일반 후기" value={counts.reviews} color="blue" />
        <StatCard title="처리 중" value={counts.processing} color="orange" />
        <StatCard title="처리 완료" value={counts.completed} color="green" />
      </div>

      {/* 검색 및 필터 */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              고객 의견 검색
            </label>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="고객명, 전화번호, 예약번호, 제목"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              유형
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="전체">전체 유형</option>
              <option value="후기">일반 후기</option>
              <option value="민원">민원</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              처리 상태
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

      {/* 목록 */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h3 className="font-bold text-gray-900">
            고객 의견 목록
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredReviews.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">접수번호</th>
                <th className="px-5 py-3 font-medium">고객</th>
                <th className="px-5 py-3 font-medium">유형</th>
                <th className="px-5 py-3 font-medium">제목</th>
                <th className="px-5 py-3 font-medium">별점</th>
                <th className="px-5 py-3 font-medium">접수일</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 text-right font-medium">관리</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-gray-700">
                    {review.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900">
                      {review.customer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.region}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        review.type === "민원"
                          ? "bg-red-50 text-red-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {review.type}
                    </span>
                  </td>

                  <td className="max-w-xs truncate px-5 py-4 text-gray-700">
                    {review.title}
                  </td>

                  <td className="px-5 py-4 text-orange-500">
                    {review.rating === null
                      ? "-"
                      : `★ ${review.rating}.0`}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {review.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[review.status]}`}
                    >
                      {review.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openDetail(review)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                    >
                      상세보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReviews.length === 0 && (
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

      {/* 상세 모달 */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  고객 의견 상세정보
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedReview.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedReview(null)}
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

                <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                  <DetailItem label="고객명" value={selectedReview.customer} />
                  <DetailItem label="연락처" value={selectedReview.phone} />
                  <DetailItem label="지역" value={selectedReview.region} />
                  <DetailItem label="예약번호" value={selectedReview.bookingId} />
                </div>
              </div>

              {/* 고객 의견 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 의견
                </h4>

                <div className="rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        selectedReview.type === "민원"
                          ? "bg-red-50 text-red-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {selectedReview.type}
                    </span>

                    <span className="text-sm text-orange-500">
                      {selectedReview.rating === null
                        ? "별점 없음"
                        : `★ ${selectedReview.rating}.0`}
                    </span>
                  </div>

                  <h5 className="mt-4 font-bold text-gray-900">
                    {selectedReview.title}
                  </h5>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                    {selectedReview.content}
                  </p>

                  <p className="mt-4 text-xs text-gray-400">
                    접수일: {selectedReview.createdAt}
                  </p>
                </div>
              </div>

              {/* 처리 메모 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  내부 처리 메모
                </h4>

                <textarea
                  value={managerMemo}
                  onChange={(e) => setManagerMemo(e.target.value)}
                  rows={4}
                  placeholder="기사 확인 내용, 고객 통화 내용 및 처리 결과를 기록하세요."
                  className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
                />

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={saveManagerMemo}
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
                  >
                    처리 메모 저장
                  </button>
                </div>
              </div>

              {/* 고객 답변 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  고객 답변
                </h4>

                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  rows={4}
                  placeholder="고객에게 전달할 답변을 작성하세요."
                  className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
                />

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={saveReply}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    답변 저장
                  </button>
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  현재는 답변 내용만 화면에 저장됩니다. 실제 고객 발송 기능은 연결되지 않았습니다.
                </p>
              </div>

              {/* 상태 */}
              <div>
                <h4 className="mb-3 font-bold text-gray-900">
                  처리 상태
                </h4>

                <select
                  value={selectedReview.status}
                  onChange={(e) =>
                    updateReview({
                      status: e.target.value as ReviewStatus,
                    })
                  }
                  className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* 공개 설정 */}
              {selectedReview.type === "후기" && (
                <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      홈페이지 후기 공개
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      고객 후기를 홈페이지에 노출할지 설정합니다.
                    </p>
                  </div>

                  <button
                    onClick={togglePublic}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                      selectedReview.isPublic
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {selectedReview.isPublic ? "공개 중" : "비공개"}
                  </button>
                </div>
              )}
            </div>

            <div className="flex justify-end border-t border-gray-200 px-6 py-4">
              <button
                onClick={() => setSelectedReview(null)}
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
    red: "text-red-600",
    blue: "text-blue-600",
    orange: "text-orange-600",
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
