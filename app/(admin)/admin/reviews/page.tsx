
"use client";

import { useMemo, useState } from "react";

type ReviewStatus = "공개" | "숨김";

type Review = {
  id: string;
  bookingId: string;
  customer: string;
  technician: string;
  region: string;
  rating: number;
  content: string;
  createdAt: string;
  status: ReviewStatus;
  reply: string;
};

const initialReviews: Review[] = [
  {
    id: "RV-00128",
    bookingId: "BC-00128",
    customer: "김철수",
    technician: "김기사",
    region: "대전 서구",
    rating: 5,
    content:
      "에어컨 냄새가 없어지고 깨끗하게 청소해 주셨습니다. 친절하게 설명해 주셔서 좋았습니다.",
    createdAt: "2026-12-06",
    status: "공개",
    reply: "",
  },
  {
    id: "RV-00127",
    bookingId: "BC-00127",
    customer: "이영희",
    technician: "박기사",
    region: "대전 유성구",
    rating: 4,
    content:
      "전체적으로 만족합니다. 작업도 꼼꼼하게 해주시고 시간도 잘 지켜주셨습니다.",
    createdAt: "2026-12-05",
    status: "공개",
    reply: "소중한 리뷰 감사합니다. 다음에도 만족스러운 서비스를 제공하겠습니다.",
  },
  {
    id: "RV-00126",
    bookingId: "BC-00126",
    customer: "박민수",
    technician: "이기사",
    region: "대전 중구",
    rating: 2,
    content:
      "예약 시간보다 늦게 도착했고 사전에 안내가 부족했습니다.",
    createdAt: "2026-12-05",
    status: "공개",
    reply: "",
  },
  {
    id: "RV-00125",
    bookingId: "BC-00125",
    customer: "최서연",
    technician: "최기사",
    region: "대전 동구",
    rating: 5,
    content:
      "시스템에어컨 청소를 맡겼는데 작업 전후 사진까지 보내주셔서 믿음이 갔습니다.",
    createdAt: "2026-12-04",
    status: "공개",
    reply: "",
  },
  {
    id: "RV-00124",
    bookingId: "BC-00124",
    customer: "정민지",
    technician: "김기사",
    region: "대전 서구",
    rating: 1,
    content:
      "서비스에 불만이 있어 고객센터에 문의했습니다.",
    createdAt: "2026-12-03",
    status: "숨김",
    reply: "",
  },
];

const formatRating = (rating: number) => rating.toFixed(1);

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [keyword, setKeyword] = useState("");
  const [ratingFilter, setRatingFilter] = useState("전체");
  const [statusFilter, setStatusFilter] = useState("전체");
  const [replyFilter, setReplyFilter] = useState("전체");
  const [selected, setSelected] = useState<Review | null>(null);
  const [replyText, setReplyText] = useState("");

  const visibleReviews = reviews.filter(
    (review) => review.status === "공개"
  );

  const averageRating =
    visibleReviews.length > 0
      ? visibleReviews.reduce(
          (sum, review) => sum + review.rating,
          0
        ) / visibleReviews.length
      : 0;

  const pendingReplyCount = visibleReviews.filter(
    (review) => !review.reply.trim()
  ).length;

  const hiddenCount = reviews.filter(
    (review) => review.status === "숨김"
  ).length;

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesKeyword =
        `${review.id} ${review.bookingId} ${review.customer} ${review.technician} ${review.region} ${review.content}`
          .toLowerCase()
          .includes(keyword.toLowerCase());

      const matchesRating =
        ratingFilter === "전체" ||
        review.rating === Number(ratingFilter);

      const matchesStatus =
        statusFilter === "전체" ||
        review.status === statusFilter;

      const matchesReply =
        replyFilter === "전체" ||
        (replyFilter === "답변 완료" && !!review.reply.trim()) ||
        (replyFilter === "답변 대기" && !review.reply.trim());

      return (
        matchesKeyword &&
        matchesRating &&
        matchesStatus &&
        matchesReply
      );
    });
  }, [reviews, keyword, ratingFilter, statusFilter, replyFilter]);

  const toggleStatus = (id: string) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id
          ? {
              ...review,
              status: review.status === "공개" ? "숨김" : "공개",
            }
          : review
      )
    );

    setSelected((previous) =>
      previous?.id === id
        ? {
            ...previous,
            status: previous.status === "공개" ? "숨김" : "공개",
          }
        : previous
    );
  };

  const openDetail = (review: Review) => {
    setSelected(review);
    setReplyText(review.reply);
  };

  const saveReply = () => {
    if (!selected) return;

    if (!replyText.trim()) {
      alert("답변 내용을 입력해주세요.");
      return;
    }

    setReviews((previous) =>
      previous.map((review) =>
        review.id === selected.id
          ? { ...review, reply: replyText.trim() }
          : review
      )
    );

    setSelected((previous) =>
      previous
        ? { ...previous, reply: replyText.trim() }
        : previous
    );

    alert("관리자 답변을 저장했습니다.");
  };

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          리뷰 관리
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          고객 리뷰와 협력 기사 서비스 품질을 관리합니다.
        </p>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "전체 리뷰",
            value: `${reviews.length}건`,
            color: "text-gray-900",
          },
          {
            label: "평균 평점",
            value: formatRating(averageRating),
            color: "text-amber-600",
          },
          {
            label: "답변 대기",
            value: `${pendingReplyCount}건`,
            color: "text-blue-600",
          },
          {
            label: "숨김 리뷰",
            value: `${hiddenCount}건`,
            color: "text-red-600",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className={`mt-2 text-2xl font-bold ${item.color}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* 검색 및 필터 */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="고객명, 기사명, 예약번호, 리뷰 검색"
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 별점</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating}점
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 공개 상태</option>
            <option value="공개">공개</option>
            <option value="숨김">숨김</option>
          </select>

          <select
            value={replyFilter}
            onChange={(e) => setReplyFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            <option value="전체">전체 답변 상태</option>
            <option value="답변 대기">답변 대기</option>
            <option value="답변 완료">답변 완료</option>
          </select>
        </div>
      </div>

      {/* 리뷰 목록 */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            고객 리뷰 목록
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            검색 결과 {filteredReviews.length}건
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">리뷰번호</th>
                <th className="px-5 py-3 font-medium">고객</th>
                <th className="px-5 py-3 font-medium">담당 기사</th>
                <th className="px-5 py-3 font-medium">지역</th>
                <th className="px-5 py-3 font-medium">평점</th>
                <th className="px-5 py-3 font-medium">리뷰 내용</th>
                <th className="px-5 py-3 font-medium">작성일</th>
                <th className="px-5 py-3 font-medium">답변</th>
                <th className="px-5 py-3 font-medium">상태</th>
                <th className="px-5 py-3 font-medium">상세</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-blue-600">
                    {review.id}
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-900">
                    {review.customer}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {review.technician}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {review.region}
                  </td>

                  <td className="px-5 py-4">
                    <span className="font-semibold text-amber-600">
                      ★ {review.rating}.0
                    </span>
                  </td>

                  <td className="max-w-64 truncate px-5 py-4 text-gray-600">
                    {review.content}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {review.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={
                        review.reply.trim()
                          ? "text-green-600"
                          : "text-amber-600"
                      }
                    >
                      {review.reply.trim()
                        ? "답변 완료"
                        : "답변 대기"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        review.status === "공개"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {review.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => openDetail(review)}
                      className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium hover:bg-gray-50"
                    >
                      상세 보기
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReviews.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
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

      {/* 리뷰 상세 모달 */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                리뷰 상세 정보
              </h2>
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
                <p className="text-xs text-gray-500">리뷰번호 / 예약번호</p>
                <p className="mt-1 font-semibold">
                  {selected.id} / {selected.bookingId}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 / 담당 기사</p>
                <p className="mt-1 font-semibold">
                  {selected.customer} / {selected.technician}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">서비스 지역</p>
                <p className="mt-1 font-semibold">{selected.region}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">고객 평점</p>
                <p className="mt-1 text-xl font-bold text-amber-500">
                  {"★".repeat(selected.rating)}
                  {"☆".repeat(5 - selected.rating)}
                  <span className="ml-2 text-base">
                    {selected.rating}.0
                  </span>
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">리뷰 내용</p>
                <div className="mt-2 rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                  {selected.content}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-500">
                  관리자 답변
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  placeholder="고객에게 전달할 답변을 입력하세요."
                  className="mt-2 w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={saveReply}
                  className="mt-2 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  답변 저장
                </button>
              </div>

              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                리뷰 숨김은 공개 화면에서 노출하지 않도록 하는 기능입니다.
                실제 서비스에서는 숨김 사유와 관리자 조치 이력을 기록하고,
                정당한 비판이라는 이유만으로 리뷰를 숨기지 않도록 해야 합니다.
              </div>

              <button
                type="button"
                onClick={() => toggleStatus(selected.id)}
                className={`w-full rounded-lg py-3 text-sm font-semibold ${
                  selected.status === "공개"
                    ? "bg-red-50 text-red-700 hover:bg-red-100"
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {selected.status === "공개"
                  ? "리뷰 숨김 처리"
                  : "리뷰 다시 공개"}
              </button>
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
        현재는 테스트용 가상 데이터입니다. 실제 리뷰 등록, 답변 저장,
        공개 상태 변경은 데이터베이스 연동 후 적용됩니다.
      </p>
    </div>
  );
}
