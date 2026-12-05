import PortfolioEntry from "@/components/PortfolioEntry";
import InterestScenes from "@/components/InterestScenes";
import styles from "../entry.module.css";

export const metadata = {
  title: "관심 분야",
  description: "디지털 포렌식, Android 앱 분석, 리버스 엔지니어링 세 분야의 장면과 관련 분석 글.",
};

export default function Interests() {
  return (
    <PortfolioEntry view="interests">
      <div className={styles.detailIntro}><h1>관심 분야</h1></div>
      <div className={styles.endSpace}><InterestScenes /></div>
    </PortfolioEntry>
  );
}
