import InterestScenes from "@/components/InterestScenes";

export const metadata = {
  title: "관심 분야",
  description: "디지털 포렌식, Android 앱 분석, 리버싱, 웹 보안, 퍼징을 소개하는 다섯 장면.",
};

export default function Interests() {
  return (
    <main id="main" className="shell portfolio-page">
      <h1>관심 분야</h1>
      <InterestScenes />
    </main>
  );
}
