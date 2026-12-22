/*
 * ─────────────────────────────────────────────────────────────
 *  Portfolio content — edit this file only.
 *  Every text field is either a plain string (same in both languages)
 *  or { en: "...", ko: "..." }.
 * ─────────────────────────────────────────────────────────────
 */
window.CONTENT = {
  /* ── Profile ─────────────────────────────────────────────── */
  profile: {
    name: { en: "Seonghan Kim", ko: "김성한" },
    // ▼ Put your photo at this path (portrait ~4:5, e.g. 800×1000). Until then, initials are shown.
    photo: "images/profile.jpg",
    initials: "SK",
    kicker: { en: "AI Researcher", ko: "AI 연구자" },
    education: {
      school: { en: "Sangmyung University", ko: "상명대학교" },
      degree: { en: "B.S. candidate", ko: "학사 졸업 예정" },
      graduation: "2027.02",
      logo: "images/smu-logo.png", // e.g. "2027.02" — leave empty to hide
      majors: [
        { name: { en: "Electronic Engineering", ko: "융합전자공학전공" }, note: { en: "1st major", ko: "1전공" } },
        { name: { en: "Human-Centered AI Engineering", ko: "휴먼AI공학전공" }, note: { en: "2nd major", ko: "2전공" } },
      ],
    },
    // Each item is one paragraph (homepage About section only)
    about: [
      {
        en: "I first encountered coding after entering the Department of Electronic Engineering. Watching a few lines of text I had written come alive as a working program was captivating, and embedded systems, where that appeal shows most clearly, naturally became my first career path. As my interest expanded to AI, I began working as an undergraduate researcher at a professor's suggestion, and there I met bio AI.",
        ko: "전자공학과에 진학해 처음 코딩을 접했습니다. 직접 쓴 몇 줄의 텍스트가 하나의 프로그램이 되어 움직이는 것이 무척 매력적이었고, 그 매력이 가장 잘 드러나는 임베디드 분야를 자연스럽게 첫 진로로 삼았습니다. AI에도 관심을 넓혀 가던 중 교수님의 제안으로 학부연구생 생활을 시작했고, 그곳에서 바이오 AI를 만났습니다.",
      },
      {
        en: "It was new and exciting that I, who had learned to code by building a calculator, could now predict biological and chemical phenomena, and that the results could even affect human lives. In the Kp project, which predicts how drugs distribute into tissues, I learned an unfamiliar field and broadened my research by communicating with external collaborators. Then, in Bifusion, I combined the AI knowledge I had built with medical and biological knowledge, and became deeply absorbed in working with human data and seeing the results with my own eyes.",
        ko: "계산기를 만들며 코딩을 배우던 제가 이제는 생물과 화학의 현상을 예측하고, 그 결과가 사람의 생명에까지 영향을 미칠 수 있다는 점이 새롭고 흥미로웠습니다. 약물이 조직에 분포하는 정도를 예측하는 Kp 연구에서는 낯선 분야를 익히고 외부 연구진과 소통하며 연구의 폭을 넓혔습니다. 이어 Bifusion에서는 그동안 쌓은 AI 지식을 의료·바이오 지식과 결합했고, 사람의 데이터를 다루며 결과를 눈으로 확인하는 과정에 깊이 몰입했습니다.",
      },
      {
        en: "Through these experiences, I also realized that research dealing with life demands as much seriousness and responsibility as curiosity. Under in-depth guidance, I want to rigorously validate my ideas with better data and study effective model architectures and how data shapes model behavior. Ultimately, my goal is to become a scientist whose models contribute to the advancement of life and humanity.",
        ko: "이런 경험을 거치며, 생명을 다루는 연구에는 흥미만큼 진지함과 책임감이 필요하다는 것도 느꼈습니다. 그래서 깊이 있는 지도 아래, 더 좋은 데이터로 제 아이디어를 엄밀하게 검증하고, 효과적인 모델 구조와 데이터가 모델에 미치는 영향을 깊이 연구하고자 합니다. 나아가 제가 만든 모델이 생명과 인류의 발전에 기여하는 과학자가 되는 것이 목표입니다.",
      },
    ],
    // CV Summary sentence (cv.html), kept separate from the homepage About text
    cvSummary: "Undergraduate researcher who came to bio and medical AI from electronic engineering and a love of building things in code. I enjoy learning unfamiliar fields and connecting them with AI, and I care about validating ideas rigorously, since results in this field can affect human lives. I aim to study effective model architectures and how data shapes model behavior.",
    location: { en: "Seoul, Korea", ko: "대한민국 서울" },
    links: {
      email: "lucidus814@gmail.com",
      github: "https://github.com/Pluswick",
      cv: "cv.pdf", // generated from cv.html (see README)
    },
  },

  /* ── Publications ────────────────────────────────────────── */
  publications: [
    {
      title: "Dissecting Tissue-Context Effects in Graph Neural Networks for Rat Kp Prediction: Additive Shifts, Fusion Position, and Extrapolation",
      // "*" marks equal contribution; your own name is highlighted automatically in the CV
      authors: ["Seonghan Kim*", "Hyunseo Cho*", "Hyeoncheol Jeong*", "Moonkyu Jeong", "Kyongcheol Ko", "Kyeongryoon Lee", "Daesik Jeong"],
      position: 1, equal: true,
      kind: "journal",
      venue: "Journal of Chemical Information and Modeling (ACS)",
      cvVenue: "Journal of Chemical Information and Modeling (JCIM)",
      index: "SCIE", quartile: "Q1",
      thumb: "images/pub-kp-toc.png",
      dataset: "https://doi.org/10.5281/zenodo.22671239", // Zenodo (all versions)
      domains: ["bio"],
      status: "review",
      year: "2026",
    },
    {
      title: "The choice of species representation in multi-species aquatic acute-toxicity prediction is constrained by data availability rather than by predictive accuracy",
      authors: ["Seonghan Kim", "Kyungmin Jeon", "Hyunseo Cho", "Seongyun Park", "Daesik Jeong"],
      position: 1,
      kind: "journal",
      venue: "Journal of Cheminformatics (Springer Nature)",
      cvVenue: "Journal of Cheminformatics (JCheminf)",
      index: "SCIE", quartile: "Q1",
      thumb: "images/pub-aqua.png",
      results: {
        en: "Species information lowered RMSE by 0.07–0.20 log10 units in every dataset, backbone, and split, but choosing among informative representations did not reliably improve accuracy further (9 of 12 comparisons with one-hot identity fell within re-run noise).",
        ko: "종 정보를 추가하면 모든 데이터셋·모델·분할에서 RMSE가 0.07–0.20 log10 단위 낮아졌지만, 종 정보를 담은 표현들 사이의 선택은 성능을 일관되게 더 높이지 못함(one-hot 대비 12개 비교 중 9개가 재실행 노이즈 이내)",
      },
      link: "https://www.researchsquare.com/article/rs-10915713/v1",
      linkLabel: { en: "Preprint", ko: "프리프린트" },
      dataset: "https://doi.org/10.5281/zenodo.22245340", // Zenodo (all versions)
      domains: ["bio"],
      status: "review",
      year: "2026",
    },
    {
      title: {
        en: "Implementation and Processing-Time Analysis of an NPU-Based Real-Time Iris Recognition System",
        ko: "NPU 기반 실시간 홍채 인식 시스템 구현 및 처리 시간 분석",
      },
      authors: ["Huijae Bae*", "Eunsu Yun*", "Dongwon Lee", "SeonKyun Park", "SeongHan Kim", "JongWeon Kim", "DaeSik Jung"],
      position: 5,
      kind: "conference",
      venue: { en: "IEIE Summer Conference 2025", ko: "2025 대한전자공학회 하계학술대회" },
      cvVenue: "Proceedings of the Institute of Electronics and Information Engineers (IEIE) Summer Conference, pp. 2201–2205, 2025 (in Korean)",
      link: "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12331894",
      linkLabel: "DBpia",
      domains: ["vision", "embedded"],
      thumb: "images/pub-iris.png",
      status: "published",
      year: "2025",
    },
  ],

  /* ── Datasets (CV) ───────────────────────────────────────── */
  // Creators, title and year as recorded on Zenodo; DOI is the all-versions (concept) DOI
  datasets: [
    {
      creators: ["Kim, Seonghan", "Cho, Hyunseo", "Jeong, Hyeon-Cheol", "Jeong, Moonkyu", "Ko, Kyong-Cheol", "Lee, Kyeong-Ryoon", "Jeong, Daesik"],
      cvCreators: ["Kim, Seonghan", "et al."], // shortened in the CV only to keep it on two pages
      title: "RatKpContext Benchmark (RKpC Benchmark): A Curated Rat Tissue-to-Plasma Partition Coefficient Dataset with Aggregate Evaluation Outputs and Reproducibility Metadata for Tissue-Context-Aware Kp Prediction",
      repository: "Zenodo",
      doi: "10.5281/zenodo.22671239",
      year: "2026",
    },
    {
      creators: ["Kim, Seonghan"],
      title: "ECOTOX-external set and species coverage table for a study of species representation in aquatic acute-toxicity prediction",
      repository: "Zenodo",
      doi: "10.5281/zenodo.22245340",
      year: "2026",
    },
  ],

  /* ── Research grants ─────────────────────────────────────── */
  grants: [
    {
      title: {
        en: "Global CORE-AX: Securing Core Copyright Technologies and Fostering Convergence Talent through Joint Research",
        ko: "글로벌 CORE-AX 공동연구를 통한 저작권 원천기술 확보 및 선도형 융합인재 양성",
      },
      org: {
        en: "Ministry of Culture, Sports and Tourism — Copyright Workforce Development Program",
        ko: "문화체육관광부 저작권 인력양성 사업",
      },
      period: "2026.08 – 2026.12",
    },
    {
      title: { en: "Excellent Young Researcher (Seed Research) grant", ko: "우수신진연구 (씨앗연구)" },
      org: { en: "National Research Foundation of Korea (NRF)", ko: "한국연구재단" },
      period: "2025.09 – 2026.08",
    },
  ],

  /* ── Projects ────────────────────────────────────────────────
   * domains: "bio" | "vision" | "embedded"  (one or more)
   * type:    "industry" | "team"
   * image:   optional, e.g. "images/kp.png"
   * link:    optional URL (demo, repo, paper)
   */
  projects: [
    {
      title: { en: "Skin Image Labeling Tool", ko: "피부 촬영 이미지 라벨링 프로그램 개발" },
      org: { en: "Lameditech", ko: "라메디텍" },
      period: "2026.10 – 2026.12",
      image: "images/lameditech.jpg",
      imageAlt: { en: "Forehead ROI cropping rules compared on skin images", ko: "피부 이미지에서 이마 ROI crop 규칙 비교" },
      domains: ["vision"], type: "industry",
      desc: {
        en: "Labeling program for building skin-condition (e.g., wrinkle) datasets: face detection and mesh-map generation with MediaPipe, with ROI-cropping rules designed on top of the mesh.",
        ko: "피부 상태(주름 등) 판단용 데이터 확보를 위한 라벨링 프로그램. MediaPipe로 안면 인식 및 메쉬맵 생성, 이를 바탕으로 ROI crop rule 설계",
      },
      tech: ["MediaPipe", "Face Mesh", "ROI Design"],
    },
    {
      title: { en: "Mouse Filler Volume Change Measurement & Prediction", ko: "Mouse filler 부피 변화 측정 및 예측" },
      org: { en: "Gachon University, College of Korean Medicine", ko: "가천대학교 한의과대학" },
      period: "2026.05 – 2026.06",
      image: "images/gachon-filler.jpg",
      imageAlt: { en: "Mouse captured on a checkerboard for 3D reconstruction", ko: "3D 복원을 위해 체커보드 위에서 촬영한 마우스" },
      domains: ["vision"], type: "industry", lead: true,
      role: {
        en: "Owned all Instant-NGP work and the extraction of filler-injection regions (volume measurement excluded).",
        ko: "Instant-NGP 관련 작업 전담 및 필러 주입 부위 추출 (부피 측정 제외)",
      },
      desc: {
        en: "Reconstructed 3D scenes from 2D videos with Instant-NGP and extracted the filler-injection regions.",
        ko: "Instant-NGP로 2D 동영상을 3D 렌더링, 필러 주입 부위 추출",
      },
      tech: ["Instant-NGP", "3D Reconstruction"],
    },
    {
      title: { en: "Aging & Skin-Trouble Progression Prediction App", ko: "노화 및 트러블 악화 예측 어플리케이션 개발" },
      org: "Amway Global",
      period: "2026.04 – 2026.06",
      image: "images/amway.jpg",
      imageAlt: { en: "Predicted facial changes by skin attribute", ko: "피부 항목별 얼굴 변화 예측 결과" },
      domains: ["vision"], type: "industry", lead: true,
      role: {
        en: "Made the key decisions across planning and development, and served as the primary point of contact with Amway.",
        ko: "기획·개발 전 과정의 의사결정을 주도하고, Amway와의 BtoB 소통 창구를 담당",
      },
      tech: [],
      outcome: { en: "Journal paper on aging prediction in preparation", ko: "노화 예측 관련 저널 논문 준비 중" },
    },
    {
      title: "Bifusion",
      org: { en: "Capstone Project", ko: "캡스톤 디자인" },
      period: "2026.03 – 2026.11",
      link: "https://github.com/NodataNolife",
      linkLabel: "GitHub",
      image: "images/bifusion.png",
      imageAlt: { en: "Bifusion Research Hub interface", ko: "Bifusion Research Hub 화면" },
      domains: ["vision"], type: "team",
      role: {
        en: "Team lead; concept design; owned all AI components including the augmentation and few-shot models.",
        ko: "팀장, 컨셉 기획, 증강 모델·few-shot 모델 등 AI 전반 담당",
      },
      desc: {
        en: "Designed a Normal/Anomaly classifier trainer that fine-tunes the denoising U-Net of the medical diffusion model Medfusion on user data and combines the generated images with the few-shot model ProtoNet.",
        ko: "의료 특화 확산모델 Medfusion의 Denoising U-Net을 사용자 데이터로 파인튜닝하고, 생성 영상을 few-shot 모델 ProtoNet과 결합한 Normal/Anomaly 분류 학습기 설계",
      },
      tech: ["Medfusion", "Diffusion", "ProtoNet", "Few-shot"],
    },
    {
      title: { en: "Cammand", ko: "캐맨드 (Cammand)" },
      org: { en: "Capstone Project", ko: "캡스톤 디자인" },
      period: "2026.03 – 2026.09",
      image: "images/cammand.jpg",
      imageAlt: { en: "Controlling home devices with hand gestures", ko: "손 제스처로 기기를 제어하는 모습" },
      domains: ["vision"], type: "team",
      role: {
        en: "Planned the overall project and designed the gesture computation algorithm.",
        ko: "전체 프로젝트 기획, 제스처 계산 알고리즘 설계",
      },
      desc: {
        en: "MediaPipe-based gesture classification combined with an arithmetic gesture-recognition method.",
        ko: "MediaPipe 기반 제스처 분류와 산술적(arithmetic) 방식의 제스처 인식",
      },
      tech: ["MediaPipe", "Gesture Recognition"],
    },
    {
      title: { en: "NPU Algorithm for Toxicity Prediction", ko: "독성 평가 결과 예측을 위한 NPU 알고리즘 개발" },
      org: { en: "Korea Research Institute of Bioscience and Biotechnology (KRIBB)", ko: "한국생명공학연구원" },
      period: "2025.10 – 2025.12",
      image: "images/npu-toxicity.png",
      imageAlt: { en: "Rewriting operators into an NPU-supported set", ko: "NPU 지원 연산자로의 변환 과정" },
      domains: ["bio", "embedded"], type: "industry", lead: true,
      role: { en: "Led every stage except data-related work.", ko: "데이터 관련 작업을 제외한 전 과정 수행" },
      desc: {
        en: "Selected the operators best suited to the Kneron KL630 NPU and built an MLP from those operators alone to predict molecular toxicity.",
        ko: "KL630 NPU에 최적인 연산자를 선별하고 해당 연산자만으로 MLP를 구성해 분자 독성 예측 프로그램 개발",
      },
      tech: ["Kneron KL630", "Kneron SDK", "MLP", "Docker"],
      outcome: {
        en: "Follow-up first-author manuscript on aquatic toxicity (J. Cheminformatics, under review)",
        ko: "후속 연구로 수생독성 논문 (Journal of Cheminformatics, 심사 중)",
      },
    },
    {
      title: { en: "Tissue-specific Kp Prediction Model", ko: "조직별 Kp값 예측모델 개발" },
      org: { en: "Preclinical Center (KPEC), Korea Research Institute of Bioscience and Biotechnology (KRIBB)", ko: "한국생명공학연구원(KRIBB) 전임상센터(KPEC)" },
      period: "2025.05 – 2025.10",
      image: "images/kp.png",
      imageAlt: { en: "Study design: inputs, context fusion position, and evaluation", ko: "연구 설계: 입력, 조직 정보 결합 위치, 평가 체계" },
      domains: ["bio"], type: "industry", lead: true,
      role: {
        en: "Owned model and experiment design, development, and analysis on KRIBB data; co-authors handled data preprocessing and collection, and paper figures and tables.",
        ko: "생명연 제공 데이터로 모델·실험 설계부터 개발·분석까지 전담 (데이터 전처리·외부 데이터 수집, 논문 figure·table 제작은 공동저자 담당)",
      },
      desc: {
        en: "Developed a Chemprop-based GNN for predicting tissue-to-plasma partition coefficients (Kp) and built a Streamlit demo page.",
        ko: "Chemprop 기반 GNN Kp 예측 모델 개발, Streamlit 데모 페이지 개발",
      },
      tech: ["Chemprop", "GNN", "Streamlit"],
      outcome: { en: "Co-first-author manuscript under review at JCIM", ko: "Kp 논문 (JCIM, 심사 중, 공동 1저자)" },
    },
    {
      title: { en: "DoorBox — Crime-prevention Smart Doorbell", ko: "DoorBox — 범죄예방 도어벨" },
      org: { en: "Team Project", ko: "팀 프로젝트" },
      period: "2025.03 – 2025.07",
      image: "images/doorbox.png",
      imageAlt: { en: "Real-time on-device inference results", ko: "온디바이스 실시간 추론 결과" },
      domains: ["embedded"], type: "team",
      role: {
        en: "Team lead and main programmer; quantization and NPU optimization.",
        ko: "팀장, 메인 프로그래머, 양자화 및 NPU 최적화",
      },
      desc: {
        en: "Built a face-analysis pipeline: YOLOv5s face detection quantized with the Kneron SDK (Docker) and deployed on the KL630 NPU for real-time detection and coordinate transmission; emotion (alert / non-alert, EfficientNet-B0) and gender and age-group classifiers (MobileNetV3-Small distilled from RegNetY-1.6GF) ran on the CPU.",
        ko: "얼굴 분석 파이프라인 구축: YOLOv5s 얼굴 검출 모델을 Kneron SDK(Docker 환경)로 양자화해 KL630 NPU에 탑재, 실시간 얼굴 검출 및 좌표 전송. 감정 분류(경계/비경계, EfficientNet-B0)와 RegNetY-1.6GF teacher에서 MobileNetV3-Small로 지식 증류한 성별·연령대 분류는 CPU에서 수행",
      },
      tech: ["Kneron KL630", "YOLOv5s", "EfficientNet-B0", "MobileNetV3-Small", "Knowledge Distillation", "Quantization", "Docker"],
      results: {
        en: "Face detection mAP@0.5 0.861 (YOLOv5s fine-tuned on CelebA); validation accuracy of 98.42% for gender and 69.10% for age group with lightweight student models trained by knowledge distillation.",
        ko: "얼굴 검출 mAP@0.5 0.861(YOLOv5s, CelebA 파인튜닝), 지식 증류로 학습한 경량 모델의 검증 정확도 성별 98.42%, 연령대 69.10%",
      },
    },
    {
      title: { en: "NPU-based Real-time Iris Recognition System", ko: "NPU 기반 실시간 홍채 인식 시스템 개발" },
      org: "Hyundai MIB International",
      period: "2024.05 – 2024.08",
      image: "images/iris.png",
      imageAlt: { en: "Iris image before and after eyelash removal", ko: "속눈썹 제거 전후 홍채 이미지" },
      domains: ["embedded", "vision"], type: "industry",
      desc: {
        en: "Improved iris segmentation by applying a Gaussian filter for eyelash removal, and ported the Python pipeline to C.",
        ko: "홍채 segmentation의 속눈썹 제거에 가우시안 필터를 적용해 성능 향상, Python 코드를 C로 포팅",
      },
      tech: ["NPU", "Iris Segmentation", "Python → C"],
      results: {
        en: "Segmentation IoU 0.94–0.97 and mAP50 0.99 for iris, pupil, and eyelid; the segmentation stage (incl. pre/post-processing) took 47.4 ms per image on the NPU (about 21 FPS), roughly 7× faster than Jetson Nano with TensorRT (330.7 ms).",
        ko: "홍채·동공·눈꺼풀 분할 IoU 0.94–0.97, mAP50 0.99. 분할 단계(전처리·추론·후처리)가 NPU에서 이미지당 47.4ms(약 21 FPS)로, TensorRT를 적용한 Jetson Nano(330.7ms)보다 약 7배 빠름",
      },
      outcome: { en: "IEIE Summer Conference paper (co-author)", ko: "대한전자공학회 하계학술대회 논문 (공동저자)" },
    },
  ],

  /* ── Experience (timeline) ───────────────────────────────── */
  experience: [
    {
      title: { en: "Undergraduate Researcher", ko: "학부연구생" },
      org: { en: "Dept. of Computer Science, Sangmyung University", ko: "상명대학교 컴퓨터과학과" },
      period: "2025.03 – 2026.12",
    },
    {
      title: { en: "Intern", ko: "인턴" },
      org: "InSiliCox",
      period: "2025.07 – 2025.08",
      desc: {
        en: "Led frontend development of OMNIDRUG, a drug-discovery platform; assisted with docking and molecular dynamics while learning them.",
        ko: "신약개발 플랫폼 OMNIDRUG 프론트엔드 개발 총괄, docking·molecular dynamics를 학습하며 보조",
      },
    },
    {
      title: { en: "Undergraduate Researcher", ko: "학부연구생" },
      org: { en: "OpenLab, Dept. of Emotion Engineering, Sangmyung University", ko: "상명대학교 감성공학과 OpenLab" },
      period: "2024.06 – 2024.12",
    },
  ],

  /* ── Small info cards (awards, leadership, etc.) ─────────── */
  extras: [
    {
      icon: "award",
      title: { en: "Awards", ko: "수상" },
      items: [
        { en: "Human AI Studio Festival 2026 — Top Excellence Award (Graduation Exhibition)", ko: "Human AI Studio Festival 2026 최우수상 (졸업전시회)" },
      ],
    },
    {
      icon: "users",
      title: { en: "Activities", ko: "교내외활동" },
      items: [
        { en: "Presenter for Sangmyung University, 4th AI Digital Bio Virtual Cell Strategy Workshop (2026.11)", ko: "제4회 AI 디지털바이오 가상세포 전략 워크숍 발표, 상명대학교 참여진 대표 (2026.11)" },
        { en: "Student Council President, Intelligent IoT Convergence / Electronic Engineering (2025)", ko: "지능-IoT융합전공/융합전자공학전공 학생회장 (2025)" },
        { en: "Student Council Vice President (2024.09 – 2024.12)", ko: "부학회장 (2024.09 – 2024.12)" },
        { en: "Hackathon Instructor, Sangmyung Univ. Affiliated Girls' High School (2024.08)", ko: "상명대부속여고 해커톤 교육강사 (2024.08)" },
        { en: "INIRO — Programming Club (2021 – 2025)", ko: "이니로 — 프로그래밍 동아리 (2021 – 2025)" },
      ],
    },
    {
      icon: "globe",
      title: { en: "Languages", ko: "어학" },
      items: [
        { en: "TOEIC Listening & Reading 890 (2026.12)", ko: "토익 L&R 890점 (2026.12)" },
        { en: "TOEIC Speaking IH (150), valid until 2028.07", ko: "토익 스피킹 IH (150점), 유효기간 ~2028.07" },
      ],
    },
    {
      icon: "shield",
      title: { en: "Military Service", ko: "병역" },
      items: [
        { en: "Republic of Korea Army, 3rd Infantry Division — Sergeant, honorably discharged", ko: "육군 제3보병사단 병장 만기전역" },
      ],
    },
  ],

  footer: { updated: { en: "Last updated Dec 2026", ko: "최종 수정 2026.12" } },
};
