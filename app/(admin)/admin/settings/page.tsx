
"use client";

import { useState } from "react";

type Region = {
  name: string;
  enabled: boolean;
};

type NotificationSettings = {
  newBooking: boolean;
  refundRequest: boolean;
  newReview: boolean;
  assignment: boolean;
  settlement: boolean;
};

export default function SettingsPage() {
  // 기본 정보
  const [companyName, setCompanyName] = useState("바람길케어");
  const [businessNumber, setBusinessNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // 정산 비율
  const [technicianRate, setTechnicianRate] = useState(80);
  const platformRate = 100 - technicianRate;

  // 서비스 지역
  const [regions, setRegions] = useState<Region[]>([
    { name: "대전 동구", enabled: true },
    { name: "대전 중구", enabled: true },
    { name: "대전 서구", enabled: true },
    { name: "대전 유성구", enabled: true },
    { name: "대전 대덕구", enabled: true },
    { name: "세종특별자치시", enabled: false },
    { name: "충청남도", enabled: false },
    { name: "충청북도", enabled: false },
  ]);

  // 예약 설정
  const [autoAssignment, setAutoAssignment] = useState(false);
  const [allowCustomerCancel, setAllowCustomerCancel] = useState(true);
  const [requireQuoteApproval, setRequireQuoteApproval] = useState(true);

  // 알림 설정
  const [notifications, setNotifications] =
    useState<NotificationSettings>({
      newBooking: true,
      refundRequest: true,
      newReview: true,
      assignment: true,
      settlement: true,
    });

  const [activeTab, setActiveTab] = useState("basic");

  const tabs = [
    { id: "basic", label: "기본 정보" },
    { id: "settlement", label: "정산 설정" },
    { id: "regions", label: "서비스 지역" },
    { id: "booking", label: "예약 설정" },
    { id: "notifications", label: "알림 설정" },
  ];

  const toggleRegion = (name: string) => {
    setRegions((previous) =>
      previous.map((region) =>
        region.name === name
          ? { ...region, enabled: !region.enabled }
          : region
      )
    );
  };

  const toggleNotification = (
    key: keyof NotificationSettings
  ) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handleSave = () => {
    if (!companyName.trim()) {
      alert("회사명을 입력해주세요.");
      return;
    }

    if (technicianRate < 0 || technicianRate > 100) {
      alert("기사 정산 비율을 확인해주세요.");
      return;
    }

    alert(
      "현재 설정은 화면에서만 변경됩니다. 실제 저장 기능은 데이터베이스 연동 후 사용할 수 있습니다."
    );
  };

  return (
    <div className="space-y-6">
      {/* 제목 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          관리자 설정
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          바람길케어 플랫폼의 운영 정책과 기본 정보를 관리합니다.
        </p>
      </div>

      {/* 탭 */}
      <div className="overflow-x-auto border-b border-gray-200">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-1 pb-3 text-sm font-medium ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 기본 정보 */}
      {activeTab === "basic" && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900">
              플랫폼 기본 정보
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              회사 및 고객센터 정보를 관리합니다.
            </p>
          </div>

          <div className="max-w-2xl space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">
                회사명
              </label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                사업자등록번호
              </label>
              <input
                value={businessNumber}
                onChange={(e) => setBusinessNumber(e.target.value)}
                placeholder="예: 000-00-00000"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                고객센터 연락처
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="고객 문의 전화번호"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                고객센터 이메일
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="help@example.com"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </section>
      )}

      {/* 정산 설정 */}
      {activeTab === "settlement" && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900">
              정산 및 수수료 설정
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              고객 결제금액 중 기사와 플랫폼의 배분 비율을 설정합니다.
            </p>
          </div>

          <div className="max-w-xl space-y-6">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium">
                  협력 기사 배분 비율
                </label>
                <span className="text-xl font-bold text-green-600">
                  {technicianRate}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={technicianRate}
                onChange={(e) =>
                  setTechnicianRate(Number(e.target.value))
                }
                className="w-full accent-green-600"
              />

              <div className="mt-2 flex justify-between text-xs text-gray-400">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 p-5">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">
                  협력 기사
                </span>
                <span className="font-bold text-green-700">
                  {technicianRate}%
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-sm text-gray-600">
                  바람길케어
                </span>
                <span className="font-bold text-blue-700">
                  {platformRate}%
                </span>
              </div>

              <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="bg-green-500 transition-all"
                  style={{ width: `${technicianRate}%` }}
                />
                <div
                  className="bg-blue-500 transition-all"
                  style={{ width: `${platformRate}%` }}
                />
              </div>
            </div>

            <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">
                배분 금액 계산 예시
              </p>
              <p className="mt-2 text-sm text-blue-800">
                고객 결제금액이 100,000원이라면
              </p>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>기사 지급액</span>
                  <strong>
                    {(100000 * technicianRate / 100).toLocaleString()}원
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>플랫폼 배분액</span>
                  <strong>
                    {(100000 * platformRate / 100).toLocaleString()}원
                  </strong>
                </div>
              </div>
            </div>

            <p className="text-xs leading-5 text-gray-400">
              실제 운영에서는 정산 확정 전 해당 비율을 변경하지 못하도록
              권한을 제한하고, 변경 이력을 보관해야 합니다.
              이미 확정된 정산에는 변경된 비율을 소급 적용하지 않는 구조를 권장합니다.
            </p>
          </div>
        </section>
      )}

      {/* 서비스 지역 */}
      {activeTab === "regions" && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900">
              서비스 운영 지역
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              고객 예약을 접수할 지역을 설정합니다.
            </p>
          </div>

          <div className="max-w-2xl divide-y divide-gray-100">
            {regions.map((region) => (
              <div
                key={region.name}
                className="flex items-center justify-between py-4"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {region.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {region.enabled
                      ? "예약 접수 가능"
                      : "예약 접수 중지"}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={region.enabled}
                  onClick={() => toggleRegion(region.name)}
                  className={`relative h-6 w-11 rounded-full transition ${
                    region.enabled ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      region.enabled ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-gray-400">
            지역을 활성화해도 해당 지역의 협력 기사 확보 및 서비스 가능 여부를
            별도로 확인해야 합니다.
          </p>
        </section>
      )}

      {/* 예약 설정 */}
      {activeTab === "booking" && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900">
              예약 운영 정책
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              예약 접수 및 기사 배정 관련 운영 기준입니다.
            </p>
          </div>

          <div className="max-w-2xl divide-y divide-gray-100">
            {[
              {
                key: "autoAssignment" as const,
                title: "자동 기사 배정",
                description:
                  "예약 접수 후 조건에 맞는 기사를 자동으로 배정합니다.",
                value: autoAssignment,
                setValue: setAutoAssignment,
              },
              {
                key: "allowCustomerCancel" as const,
                title: "고객 취소 요청 허용",
                description:
                  "고객이 웹사이트에서 예약 취소를 요청할 수 있습니다.",
                value: allowCustomerCancel,
                setValue: setAllowCustomerCancel,
              },
              {
                key: "requireQuoteApproval" as const,
                title: "최종 견적 고객 동의 필수",
                description:
                  "고객이 최종 작업 금액과 작업 범위를 확인하고 동의해야 결제할 수 있습니다.",
                value: requireQuoteApproval,
                setValue: setRequireQuoteApproval,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-5"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={item.value}
                  onClick={() => item.setValue(!item.value)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    item.value ? "bg-blue-600" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      item.value ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 알림 설정 */}
      {activeTab === "notifications" && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="font-semibold text-gray-900">
              관리자 알림 설정
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              관리자에게 전달할 주요 운영 알림을 설정합니다.
            </p>
          </div>

          <div className="max-w-2xl divide-y divide-gray-100">
            {[
              {
                key: "newBooking" as const,
                title: "신규 예약 접수",
                description: "새로운 고객 예약이 접수되었을 때",
              },
              {
                key: "refundRequest" as const,
                title: "환불 요청",
                description: "고객이 환불을 요청했을 때",
              },
              {
                key: "newReview" as const,
                title: "신규 고객 리뷰",
                description: "고객이 새로운 리뷰를 작성했을 때",
              },
              {
                key: "assignment" as const,
                title: "기사 배정",
                description: "기사 배정 및 배정 실패가 발생했을 때",
              },
              {
                key: "settlement" as const,
                title: "기사 정산",
                description: "기사 정산 요청 및 지급 관련 이벤트가 발생했을 때",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-5"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={notifications[item.key]}
                  onClick={() => toggleNotification(item.key)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    notifications[item.key]
                      ? "bg-blue-600"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications[item.key] ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 저장 */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          설정 저장
        </button>
      </div>

      <p className="text-xs text-gray-400">
        현재 설정은 브라우저 메모리에서만 유지됩니다.
        새로고침하면 초기값으로 돌아가며 실제 저장 및 알림 발송은
        서버 기능을 연결한 후 사용할 수 있습니다.
      </p>
    </div>
  );
}
