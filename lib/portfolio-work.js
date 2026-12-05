import { allProjects } from "./projects.js";

const media = (file, alt, position) => ({ src: `/images/portfolio/work/${file}.webp`, alt, position });

export const workCases = [
  {
    slug: "defcon-bbbq", date: "2026-08-09", category: "국제 CTF", name: "DEF CON 34 CTF",
    achievement: "본선 종합 팀 7위",
    short: "BBBQ 가상 머신의 명령어와 실행 흐름을 분석하고, 제한된 크기와 연산 비용 안에서 바이트코드를 최적화했습니다.",
    role: "Jinddabi’s 팀 · BBBQ King of the Hill 종목의 VM 리버싱과 바이트코드 최적화 실험",
    result: "예선에서 팀 6위로 본선에 진출했고, 본선 최종 종합 점수판에서 팀 7위를 기록했습니다.",
    approach: ["문제 버전이 바뀔 때마다 VM의 명령 의미와 실행 결과를 다시 확인했습니다.", "후보별 파일 크기·동적 명령 수·메모리 사용량을 비교해 최적화 방향을 조정했습니다."],
    image: { ...media("defcon-scoreboard", "DEF CON 34 CTF 본선 종합 순위표에 표시된 Jinddabi’s 팀 7위"), contain: true },
    imageCredit: "본선 종합 점수판 · 참가 회고 수록",
    evidence: {
      title: "같은 입력에서 비교한 팀의 로컬 실험",
      rows: [
        ["파일 크기", "279,616 → 273,684바이트"],
        ["점수 (낮을수록 좋음)", "234.488 → 234.247"],
        ["출력과 큐 점유 피크", "해당 비교에서 동일"],
      ],
      note: "참가 회고에 기록한 로컬 시드 1개 비교입니다. 팀의 본선 종합 7위는 전체 대회 결과입니다.",
    },
    judgment: "큐 회전 구간을 짧은 반복문으로 바꿨을 때 검증 입력 3개에서 모두 실패했습니다. 이후에는 같은 입력에서 출력과 점수를 함께 대조하면서 동작을 확인할 수 있는 변경부터 비교했습니다.",
    sources: [
      ["본선 참가 회고와 점수판", "https://iljae627.github.io/posts/defcon-34-finals-bbbq-koth-review/"],
      ["공식 예선 순위표", "https://bbbctf.com/scoreboard"],
    ],
  },
  {
    slug: "knights-frontier", date: "2026-10-31", category: "교육 프로그램", name: "나이츠 프론티어 2기",
    achievement: "우수 수료 · 별 개수 2위",
    short: "HSPACE의 7개월 보안 교육을 마치며 별 55개를 획득하고, 위협 탐지·침해사고 대응 분야 우수 수료자로 선정됐습니다.",
    role: "개인 미션 수행 · 위협 탐지, 침해사고 대응, Android 앱 분석",
    result: "별 개수 기준 2위로 마쳤고, 우수 수료자 5명 중 한 명으로 선정됐습니다. 개인 분석 리포트와 활동 회고를 공개했습니다.",
    approach: ["로그와 앱 실행 흔적을 비교하고, 보고서에 관찰 결과와 판단 근거를 남겼습니다."],
    image: media("knights-certificate", "HSPACE 나이츠 프론티어 2기 우수 수료증과 수료 기념품", "center 48%"),
    imageCredit: "HSPACE 우수 수료증 · 개인 회고 수록",
    sources: [
      ["수료 회고", "https://iljae627.github.io/posts/knights-frontier-2-retrospective/"],
      ["우수수료 분석 리포트 PDF", "https://iljae627.github.io/assets/files/knights-frontier-2-report.pdf"],
    ],
  },
  {
    slug: "collector", date: "2026-08-24", category: "팀 개발", name: "TrustGate",
    achievement: "npm 공급망 검증 · 공개 소스",
    short: "npm 릴리스가 어느 저장소·커밋·빌드에서 만들어졌는지 검증하는 도구에서 Sigstore·Rekor 수집기를 개발했습니다.",
    role: "Rootkeepers 팀 · Sigstore/Rekor 수집기(Track C) 개발과 후속 공동 작업",
    result: "빌드 provenance와 서명자 신원, 투명성 로그의 근거를 팀의 릴리스 검증 도구에 연결했습니다.",
    approach: ["npm에 딸린 여러 서명 자료에서 빌드 provenance를 골라 저장소·커밋·워크플로 정보를 추출했습니다.", "수집한 자료를 다른 팀원이 맡은 npm·GitHub 자료와 함께 비교할 수 있도록 정리했습니다."],
    imageCredit: "공개 저장소 내용을 바탕으로 정리한 검증 구조",
    evidence: {
      title: "빌드 출처를 비교할 수 있는 형태로 정리",
      rows: [
        ["입력 사례", "vite@5.2.0의 npm 서명 증명 응답"],
        ["빌드 출처 필드", "repository · commit · workflow_path"],
        ["통합 출력 형식", "srp.track-c.v1 · 빌드 출처, 서명자, Rekor 기록과 대조 결과"],
      ],
      note: "담당 모듈 개발 일지의 공개 테스트 사례와 출력 형식을 요약했습니다.",
    },
    judgment: "빌드 출처를 담은 증명과 다른 서명 자료를 구분했습니다. 수집 결과를 다른 팀원이 만든 npm·GitHub 수집 결과와 대조할 수 있도록 공통 형식에 맞췄습니다.",
    sources: [
      ["팀 GitHub 저장소", "https://github.com/Rootkeepers/TrustGate"],
      ["담당 수집기 코드", "https://github.com/Rootkeepers/TrustGate/tree/main/src/rootkeepers/collectors/sigstore"],
      ["수집기 구현 PR", "https://github.com/Rootkeepers/TrustGate/pull/5"],
      ["공개 테스트 코드", "https://github.com/Rootkeepers/TrustGate/tree/main/tests/sigstore"],
      ["수집기 개발 일지", "https://github.com/Rootkeepers/TrustGate/blob/main/src/rootkeepers/collectors/sigstore/README.md"],
    ],
  },
  {
    slug: "cce-2026", date: "2026-09-17", category: "국내 보안 대회", name: "CCE 2026",
    achievement: "본선 팀 18위",
    short: "코엑스 본선에서 15분 단위로 바뀌는 Live Fire 과제를 분석하고 팀의 실시간 대응에 기여했습니다.",
    role: "살려주CCE요 팀 · Live Fire 문제 분석과 시간 제한 내 대응",
    result: "팀이 본선 18위로 마쳤습니다. 참가 회고에 따르면 팀은 Live Fire 부문에서 가장 높은 점수를 기록했습니다.",
    image: media("cce-dashboard", "CCE 2026 본선에서 사용한 살려주CCE요 팀 대시보드", "left center"),
    imageCredit: "CCE 본선 팀 대시보드 · 기술 블로그 자료",
    sources: [
      ["본선 참가 회고", "https://iljae627.github.io/posts/cce2026/"],
      ["대회 주최 측 안내", "https://cybersummit.kr/en/cce/overview"],
    ],
  },
  {
    slug: "sunheart-popup", date: "2026-12-03", category: "팀 개발", name: "선하트 팝업 동선 시뮬레이터",
    achievement: "브라우저 데모 공개",
    short: "방문객이 등록대에서 대기 구역과 입장 게이트를 거쳐 매대·카운터까지 이동하는 팝업 현장을 웹으로 구현했습니다.",
    role: "SecureCommerce 팀 프로젝트 · 독립형 현장 시뮬레이터와 쇼핑몰 입장 연동 개발",
    result: "팝업 평면도를 브라우저에서 키보드나 터치로 둘러볼 수 있습니다. 실제 대기표가 연결되면 쇼핑몰 서버의 승인 상태를 확인해 입장을 안내합니다.",
    approach: ["시뮬레이터와 쇼핑몰을 별도 사이트로 구성하고, 입장 자격은 쇼핑몰 서버에서 확인하도록 연결했습니다."],
    image: { ...media("popup-venue", "선하트 팝업 브라우저 데모의 등록대·대기 구역·입장 게이트와 매대"), contain: true },
    imageCredit: "공개 브라우저 데모 화면",
    sources: [
      ["시뮬레이터 열기", "https://iljae627.github.io/sunheart-popup-venue/"],
      ["시뮬레이터 소스", "https://github.com/iljae627/sunheart-popup-venue"],
      ["쇼핑몰 팀 저장소", "https://github.com/kwondo0/IMPLEMENTATION"],
    ],
  },
  {
    slug: "distribution-server", date: "2026-11-30", category: "개인 개발", name: "DS / 3DS 배포 서버",
    achievement: "4세대 DS 실기 수령 확인",
    short: "서비스가 종료된 레거시 게임의 배포 흐름을 분석하고, Python 서버와 4세대 배포 파일 변환기를 만들었습니다.",
    role: "개인 프로젝트 · 배포 프로토콜 분석, 서버와 게임별 변환 도구 개발",
    result: "4세대 DS에서 배포 수령을 확인했습니다. 5세대는 변환·서버 테스트를 진행했고, 6세대는 파일 다운로드 경로까지 살펴봤습니다. 6세대 게임 메뉴 수령은 미확인 상태입니다.",
    image: { src: "/images/portfolio/mystery-gift-flow.png", alt: "DNS·인증·게임 선물 배포 서버 사이의 통신 흐름도", contain: true },
    imageCredit: "프로젝트의 출발점이 된 manatails 분석 그림",
    sources: [
      ["공개 서버 소스", "https://github.com/iljae627/DS-3DS_-private_distribution_server"],
      ["HSPACE 발표 회고", "https://iljae627.github.io/posts/Joint-Reinforcement-Exercise/"],
      ["통신 흐름 그림 원문", "https://manatails.net/blog/2016/03/hacking-pokemon-6th-gen-mystery-gift-server/"],
    ],
  },
  {
    slug: "android-security", date: "2026-10-06", category: "보안 분석", name: "Android 앱 분석",
    achievement: "HexTree Android Track 14/14",
    short: "JADX와 Frida로 앱 코드와 실행 동작을 비교하고, 앱 저장소와 컴포넌트의 신뢰 경계를 분석했습니다.",
    role: "개인 학습 · 교육용 앱의 정적·동적 분석 및 기술 기록",
    result: "HexTree Android Track 14개 과정, MASTG Hacking Playground와 Allsafe 실습 결과를 글로 공개했습니다.",
    image: { src: "/images/portfolio/hextree-android.png", alt: "HexTree Android Track 14개 과정 완료 화면", position: "center top" },
    imageCredit: "HexTree 실습 완료 화면 · 기술 블로그 수록",
    sources: [
      ["HexTree 분석 기록", "https://iljae627.github.io/posts/hextree-android-track/"],
      ["Allsafe 분석 기록", "https://iljae627.github.io/posts/allsafe-android-writeup/"],
    ],
  },
  {
    slug: "jbuctf-2026", date: "2026-09-20", category: "국내 보안 대회", name: "JBU-CTF 2026",
    achievement: "장려상 · 팀 수상",
    short: "3인 팀으로 참가해 여러 분야의 문제를 함께 다루고, 대회 이후 문제별 분석 접근과 배운 점을 정리했습니다.",
    role: "형진과 재재이야 팀 · 대회 참가 및 풀이 회고 작성",
    result: "팀이 장려상을 받았고, 팀에서 다룬 18개 문제의 접근과 결과를 회고에 남겼습니다.",
    sources: [
      ["수상 및 참가 회고", "https://iljae627.github.io/posts/jbuctf2026/"],
      ["HSPACE 대회 안내", "https://hspace.io/club/events"],
    ],
  },
  {
    slug: "digital-forensics", date: "2026-09-14", category: "보안 분석", name: "Digital Forensic Challenge 2026",
    achievement: "MinIO·메모리·이벤트 로그 분석",
    short: "MinIO 감사 로그에서 백업 다운로드와 삭제의 흐름을 재구성한 챌린지 분석입니다.",
    role: "팀과 로그 구조를 해석하고, MinIO 감사 로그의 필터링 기준과 분석 결과를 공개 글로 정리했습니다.",
    result: "성공한 외부 요청을 선별하고, 같은 접근 키와 출발지 IP로 관련 이벤트를 다시 묶었습니다.",
    imageCredit: "DFC 2차 챌린지 공개 분석 기록에서 요약",
    approach: ["응답 상태와 API 종류를 기준으로 객체 접근·삭제 요청을 골랐습니다.", "접근 키, 출발지 IP, 클라이언트 정보를 비교해 관련 이벤트의 순서를 확인했습니다."],
    evidence: {
      title: "MinIO 감사 로그에서 확인한 요청 순서",
      ordered: true,
      rows: [
        ["백업 다운로드", "데이터베이스 백업 객체 조회"],
        ["원본 백업 삭제", "같은 백업 객체에 대한 삭제 요청"],
        ["추가 삭제 요청", "감사 로그 파티션과 etcd 스냅샷 관련 요청"],
      ],
      note: "공개 분석 글에 정리한 순서입니다. 접근 기록에서 확인한 범위와 행위자의 의도에 대한 해석을 구분했습니다.",
    },
    judgment: "성공한 응답으로 확인한 객체 접근·삭제와 이후 감사 로그 삭제 시도를 나눠 기록했습니다. 요청 로그만으로 행위자의 의도를 확정할 수 없으므로, 복구 방해나 추적 회피는 가능한 해석으로 다뤘습니다.",
    sources: [
      ["클라우드 스토리지 분석", "https://iljae627.github.io/posts/dfc-2-2026/"],
      ["이벤트 로그·메모리 분석", "https://iljae627.github.io/posts/DFC2026/"],
    ],
  },
  {
    slug: "tjctf-2026", date: "2026-05-18", category: "국제 CTF", name: "TJCTF 2026",
    achievement: "947팀 중 팀 1위",
    short: "Jinddabi’s의 일원으로 참가하고, 팀이 해결한 포렌식 문제의 접근법을 대회 후 다시 따라가며 기록했습니다.",
    role: "Jinddabi’s 팀 · 대회 참가 및 포렌식 문제 복기",
    result: "팀이 참가 팀 947개 중 1위를 기록했습니다. 개인 회고에는 관찰하고 복기한 포렌식 분석 흐름을 정리했습니다.",
    image: { ...media("tjctf-scoreboard", "TJCTF 2026 순위표에서 1위로 표시된 Jinddabi’s 팀"), contain: true },
    imageCredit: "CTFtime 순위표 · 개인 회고 수록",
    sources: [
      ["대회 순위표", "https://ctftime.org/event/3195"],
      ["개인 참가 회고", "https://iljae627.github.io/posts/tjctf-1st/"],
    ],
  },
];

const workBySlug = new Map(workCases.map(project => [project.slug, project]));

export const featuredWork = ["defcon-bbbq", "digital-forensics", "collector"].map(slug => workBySlug.get(slug));
export const additionalWork = workCases.filter(project => !featuredWork.includes(project))
  .sort((first, second) => second.date.localeCompare(first.date));
export const homeHighlights = [
  { project: workBySlug.get("defcon-bbbq"), href: "/work/defcon-bbbq", contribution: "BBBQ 가상 머신 리버싱·최적화 실험" },
  { project: workBySlug.get("digital-forensics"), href: "/work/digital-forensics", contribution: "MinIO 감사 로그로 사건 흐름 재구성", label: "디지털 포렌식 챌린지" },
  { project: workBySlug.get("knights-frontier"), href: workBySlug.get("knights-frontier").sources[1][1], contribution: "개인 분석 리포트 PDF" },
];

export const selectedWriting = [
  { title: "MinIO 감사 로그로 백업 접근·삭제 흐름 재구성", href: workBySlug.get("digital-forensics").sources[0][1] },
  { title: "BBBQ 가상 머신 분석과 최적화 실험", href: workBySlug.get("defcon-bbbq").sources[0][1] },
  { title: "나이츠 프론티어 개인 분석 리포트 (PDF)", href: workBySlug.get("knights-frontier").sources[1][1] },
];

export const workSlugs = [...new Set([...workCases, ...allProjects].map(project => project.slug))];
