(function () {
  const MODULES = [
    {
      id: "story",
      tab: { ko: "01 · 스토리텔링 & 리터러시", en: "01 · Storytelling & Literacy" },
      age: { ko: "TARGET · 5–8세 (유치부 – 초등 저학년)", en: "TARGET · Ages 5–8 (Kindergarten – Early Elementary)" },
      title: {
        ko: "그림책 서사와 시각적 질문으로 여는 영어 사고력",
        en: "Visual Picture-Book Storytelling & Critical Questioning"
      },
      desc: {
        ko: "단순 암기가 아닌 그림책 속 장면과 인물의 감정을 함께 관찰하고 이야기 나누며 어휘와 문장 구조를 자연스럽게 습득합니다. 일러스트레이션 전공자의 시각적 스토리텔링 기법으로 아이들의 상상력과 발화 의지를 끌어냅니다.",
        en: "Moving beyond rote memorization, students explore character emotions, visual clues, and narrative flow—building natural sentence patterns and expressive confidence."
      },
      outcomesHeading: { ko: "주요 교실 활동", en: "Key Classroom Activities" },
      items: {
        ko: [
          "표지·삽화 관찰을 통한 예측 질문(Predicting) 및 핵심 어휘 도입",
          "등장인물 감정 역할극(Role-Play)과 반복 구문 챈트",
          "이야기 결말을 나만의 그림과 짧은 영어 문장으로 재구성하기"
        ],
        en: [
          "Picture-walk prediction prompts and contextual vocabulary introduction",
          "Expressive character role-play and rhythmic sentence-pattern chants",
          "Drawing and presenting personalized story endings during Show & Tell"
        ]
      }
    },
    {
      id: "art",
      tab: { ko: "02 · 아트 & 크래프트 융합 영어", en: "02 · Art & Craft Integrated ESL" },
      age: { ko: "TARGET · 5–10세 창의 융합 클래스", en: "TARGET · Ages 5–10 Art-Integrated Immersion" },
      title: {
        ko: "손으로 그리고 만들며 체화하는 살아있는 영어",
        en: "Learning English Through Hands-On Drawing, Color & Craft"
      },
      desc: {
        ko: "Ringling College of Art and Design(B.F.A.) 전공 역량을 살려 색채, 형태, 계절, 세계 문화 테마를 미술 활동과 결합합니다. 가위질·드로잉·조형 과정을 영어로 소통하며 오감으로 언어를 기억하게 합니다.",
        en: "Drawing on a B.F.A. in Illustration, lessons merge color theory, seasonal crafts, and cultural themes with active English instruction so language is experienced tangibly."
      },
      outcomesHeading: { ko: "주요 교실 활동", en: "Key Classroom Activities" },
      items: {
        ko: [
          "재료 요청·색상 혼합·모양 묘사를 실생활 영어 문장으로 주고받기",
          "계절·명절·문화 테마 크래프트 및 교실 갤러리 전시 발표",
          "소근육 발달과 창의적 자기표현을 동시에 돕는 연령별 교구 설계"
        ],
        en: [
          "Authentic classroom dialogue requesting tools, mixing colors, and describing shapes",
          "Seasonal and cultural craft projects culminating in mini classroom gallery walks",
          "Custom-designed visual worksheets tailored to fine-motor developmental stages"
        ]
      }
    },
    {
      id: "speaking",
      tab: { ko: "03 · 파닉스 & 스피킹 루틴", en: "03 · Phonics & Speaking Routine" },
      age: { ko: "TARGET · 5–7세 영어유치부 코어 수업", en: "TARGET · Ages 5–7 Core Homeroom Program" },
      title: {
        ko: "매일의 즐거운 루틴으로 완성하는 음가 감각과 말하기 자신감",
        en: "Daily Rhythmic Routines for Phonics Mastery & Full-Sentence Speaking"
      },
      desc: {
        ko: "유닛 진도에 맞춘 체계적인 파닉스·리딩 지도와 게임·노래·스피킹 액티비티를 균형 있게 배치합니다. 아이가 단답형을 넘어 완전한 문장으로 자신의 생각을 말할 수 있도록 세심하게 코칭합니다.",
        en: "Structured unit pacing paired with phonics games, songs, and guided speaking prompts that scaffold learners from single words into confident full sentences."
      },
      outcomesHeading: { ko: "주요 교실 활동", en: "Key Classroom Activities" },
      items: {
        ko: [
          "음가(Phonics) 카드 게임과 보드게임을 통한 즐거운 디코딩 훈련",
          "수업 시작 인사 서클(Greeting Time)과 마무리 유닛 송 루틴",
          "개별 발화 기회를 고르게 보장하는 소그룹·대그룹 스피킹 운영"
        ],
        en: [
          "Interactive phonics decoding games and tactile sound-blending drills",
          "Structured opening greeting circles and closing unit-song transitions",
          "Balanced turn-taking across both small-group centers and big-group lessons"
        ]
      }
    },
    {
      id: "edtech",
      tab: { ko: "04 · 에듀테크 & 사회성 지도", en: "04 · Interactive EdTech & SEL" },
      age: { ko: "TARGET · 스마트 클래스 & 담임 생활 지도", en: "TARGET · Smart-Classroom & Homeroom Care" },
      title: {
        ko: "디지털 인터랙티브 학습과 바른 교실 습관의 조화",
        en: "Guided Tablet/Smart-Board Learning & Social-Emotional Growth"
      },
      desc: {
        ko: "태블릿 및 인터랙티브 영어 프로그램(Wings 등)을 적극 활용하되, 화면 잠금(Attention cue)과 위생·예절 규칙을 명확히 지도하여 몰입도 높고 건강한 디지털 학습 환경을 유지합니다.",
        en: "Integrating interactive tablet programs and audiovisual media alongside clear attention cues, device hygiene habits, and warm social-emotional guidance."
      },
      outcomesHeading: { ko: "주요 교실 활동", en: "Key Classroom Activities" },
      items: {
        ko: [
          "태블릿 터치·발음 액티비티를 통한 시청각 몰입 및 즉각적 피드백",
          "기기 사용 전후 손 소독·정리 정돈 등 책임감 있는 교실 습관 형성",
          "친구 배려하기, 줄 서기, 감사 표현하기 등 연령별 사회성(SEL) 코칭"
        ],
        en: [
          "Interactive touch-and-speak tablet lessons inspiring curiosity in technology",
          "Consistent classroom hygiene, device care, and smooth transition routines",
          "Age-appropriate socialization, empathy, and positive classroom manners"
        ]
      }
    }
  ];

  const I18N = {
    ko: {
      brandSub: "ENGLISH EDUCATOR PORTFOLIO",
      navHome: "← 메인 홈",
      navPhilosophy: "교육 철학",
      navCurriculum: "수업 모듈",
      navClassroom: "담임·학부모 소통",
      navExperience: "경력 & 학력",
      navContact: "문의",
      navJewelrySwitch: "주얼리 포트폴리오 →",
      heroEyebrow: "BILINGUAL ENGLISH EDUCATOR · US & KOREA",
      heroTitle: "아이의 자존감과 호기심을 깨우는<br /><em>아트 융합 이중언어 영어 교실</em>",
      heroDesc:
        "미국 예술대학(Ringling College of Art and Design, B.F.A.) 졸업 및 다년간의 미국 현지 거주·교육 경험을 바탕으로, 유아·초등 학습자가 영어를 두려움 없는 자기표현의 언어로 받아들이도록 이끄는 영어교사 현지선(Lena Hyun)입니다.",
      ctaCurriculum: "수업 모듈 살펴보기",
      ctaContact: "채용·인터뷰 문의",
      snapshotBadge: "EDUCATOR PROFILE",
      snapshotRole: "Kindergarten & Early Elementary English Homeroom / Art-Integrated ESL Teacher",
      factLangLabel: "사용 언어",
      factLangVal: "영어 · 한국어 완벽 구사 (Bilingual EN / KR)",
      factAgesLabel: "주력 연령 및 과정",
      factAgesVal: "5–7세 영어유치부 담임 · 초등 저학년 스피킹 & 리터러시",
      factEduLabel: "학위 배경",
      factEduVal: "Ringling College of Art and Design (B.F.A. Illustration)",
      factRegionsLabel: "교육 현장 경험",
      factRegionsVal: "경기도 용인 (Atelier Kids School) · 미국 펜실베이니아 (YS Academy)",
      philEyebrow: "TEACHING PHILOSOPHY",
      philTitle: "교실을 이끄는 세 가지 교육 원칙",
      philNote: "첫 유치부 수업을 시작한 날부터 지켜온 세 가지 약속—개별 성장, 자존감, 그리고 시대에 맞는 흥미로운 배움입니다.",
      pillar1Title: "학습 성향에 맞춘 개별 잠재력 극대화",
      pillar1Desc:
        "시각·청각·신체 활동 등 아이마다 다른 배움의 속도와 감각을 세심하게 관찰하여 수업 방식을 유연하게 조율합니다. 5–7세 발달 단계에 맞춘 단계별 성취 경험을 통해 스스로 해내는 힘을 길러줍니다.",
      pillar2Title: "자존감을 세우는 포용적·긍정적 상호작용",
      pillar2Desc:
        "실수를 두려워하지 않고 영어로 생각을 말할 수 있는 따뜻하고 활기찬 교실 문화를 만듭니다. 모든 아이가 존중받는 환경 속에서 바른 사회성과 긍정적인 또래 관계를 형성하도록 돕습니다.",
      pillar3Title: "아트·스토리텔링과 에듀테크의 균형",
      pillar3Desc:
        "일러스트레이션 전공자의 강점을 살린 드로잉·크래프트·스토리북 수업과 인터랙티브 태블릿·스마트 미디어 학습을 조화롭게 결합하여 아이들의 집중력과 호기심을 자연스럽게 끌어올립니다.",
      currEyebrow: "CLASSROOM MODULES",
      currTitle: "연령·영역별 수업 설계 모듈",
      currNote: "탭을 선택해 실제 교실에서 운영하는 영역별 수업 구성과 활동 목표를 확인해 보세요.",
      careEyebrow: "HOMEROOM & PARENT PARTNERSHIP",
      careTitle: "담임 교사로서의 세심한 돌봄과 소통",
      careLead:
        "원어민 수준의 영어 지도력과 한국 학부모님과의 깊이 있는 모국어 상담이 모두 가능한 이중언어 담임 교사로서, 가정과 원을 든든하게 연결합니다.",
      care1Title: "체계적인 학업·발달 리포트 및 학부모 상담",
      care1Desc:
        "아이의 언어 성취도뿐 아니라 정서·신체 컨디션, 교우 관계를 세심히 기록하고 학부모님께 전문적이고 따뜻한 피드백을 제공합니다.",
      care2Title: "안전하고 위생적인 일과 루틴 관리",
      care2Desc:
        "등·하원 및 교실 이동, 태블릿 기기 위생 관리, 바른 식습관과 예절 지도까지 유아 안전을 최우선으로 둔 안정적인 일과를 운영합니다.",
      care3Title: "동료 교사진과의 유연한 팀워크",
      care3Desc:
        "원내 원어민 교사 및 한국인 교사진 사이의 원활한 가교 역할을 수행하며, 행사·시각 교구 제작 등 창의적 협업을 주도합니다.",
      routineHeading: "일일 영어 담임 수업 흐름 (예시)",
      r1Title: "Morning Circle & Song",
      r1Desc: "감정·날씨 표현 인사와 유닛 송으로 활기차게 영어 귀 열기",
      r2Title: "Storybook & Phonics Focus",
      r2Desc: "시각 자료와 질문 기반 스토리 리딩, 핵심 음가·문장 패턴 연습",
      r3Title: "Art Craft & Interactive Tablet",
      r3Desc: "드로잉·만들기 활동 또는 태블릿 터치 액티비티로 배운 어휘 체화",
      r4Title: "Show & Tell / Daily Reflection",
      r4Desc: "자신의 작품을 영어로 짧게 발표하며 성취감과 자신감 강화",
      expHeading: "교육 및 주요 경력",
      cvAtelier:
        "5–7세 원아 대상 학습 성향별 영어 교육 프로그램 기획·운영, 신체·사회성 발달에 맞춘 교실 환경 조성 및 정기 학부모 상담·리포트 작성.",
      cvYs:
        "스토리텔링·게임·드로잉을 활용한 아동 지적 자극 및 연령별 사회성·긍정적 생활 습관 지도, 안전하고 쾌적한 학습 환경 유지.",
      cvKorean: "읽기·쓰기·말하기 통합 언어 수업 진행 및 놀이·공예·옛이야기 기반 문화 체험 액티비티 기획.",
      cvDesign:
        "뉴욕 디자인 스튜디오 수석·시니어 디자이너 및 프리랜서 시각 디자이너 활동 — 교실 내 시각 교구·아트 커리큘럼의 탄탄한 실무 기반.",
      eduHeading: "학력 (미국 학위)",
      eduRingling: "B.F.A. in Illustration · Minor in Photography",
      eduMccc: "A.A.S. in Radiography (GPA 3.67)",
      skillsHeading: "핵심 교육 역량",
      sk1: "이중언어 수업·상담 (EN/KR)",
      sk2: "영어유치부 담임 운영",
      sk3: "스토리텔링 & 파닉스",
      sk4: "아트·크래프트 융합 수업",
      sk5: "학부모 발달·학업 리포트",
      sk6: "태블릿 에듀테크 활용",
      sk7: "시각 교구 직접 디자인",
      contactEyebrow: "TEACHING INQUIRIES & INTERVIEWS",
      contactTitle: "영어 교육기관 채용 및 수업 문의",
      contactDesc: "영어유치부 담임, 아트 융합 영어 수업, 초등 스피킹·스토리텔링 클래스 관련 인터뷰 및 문의를 환영합니다.",
      copyEmailBtn: "이메일 복사",
      copiedNotice: "이메일 주소(hayanee82@gmail.com)가 복사되었습니다.",
      footerHub: "메인 허브",
      footerJewelry: "주얼리 포트폴리오",
      backToTop: "맨 위로 ↑"
    },
    en: {
      brandSub: "ENGLISH EDUCATOR PORTFOLIO",
      navHome: "← Main Hub",
      navPhilosophy: "Philosophy",
      navCurriculum: "Lesson Modules",
      navClassroom: "Homeroom & Parents",
      navExperience: "Experience & CV",
      navContact: "Contact",
      navJewelrySwitch: "Jewelry Portfolio →",
      heroEyebrow: "BILINGUAL ENGLISH EDUCATOR · US & KOREA",
      heroTitle: "Nurturing Self-Worth &amp; Curiosity:<br /><em>Art-Integrated Bilingual English Classroom</em>",
      heroDesc:
        "English educator Lena Hyun combines a U.S. B.F.A. from Ringling College of Art and Design, years of life and teaching experience in the United States, and warm Kindergarten Homeroom leadership in Korea to help young learners embrace English joyfully.",
      ctaCurriculum: "Explore Lesson Modules",
      ctaContact: "Interview & Hiring Inquiry",
      snapshotBadge: "EDUCATOR PROFILE",
      snapshotRole: "Kindergarten & Early Elementary English Homeroom / Art-Integrated ESL Teacher",
      factLangLabel: "Languages",
      factLangVal: "Fluent in English & Korean (Bilingual Instruction & Parent Care)",
      factAgesLabel: "Core Age Groups",
      factAgesVal: "Ages 5–7 Kindergarten Homeroom · Elementary Speaking & Literacy",
      factEduLabel: "Academic Degree",
      factEduVal: "Ringling College of Art and Design (B.F.A. Illustration, Minor Photography)",
      factRegionsLabel: "Classroom Regions",
      factRegionsVal: "Yongin-si, Gyeonggi-do (Atelier Kids) · Pennsylvania, USA (YS Academy)",
      philEyebrow: "TEACHING PHILOSOPHY",
      philTitle: "Three Core Commitments in Every Classroom",
      philNote: "Grounded in maximizing individual growth, instilling self-worth, and inspiring curiosity through art and technology.",
      pillar1Title: "Maximizing Individual Student Potential",
      pillar1Desc:
        "Adapting lesson pacing and delivery to diverse visual, auditory, and kinesthetic learning styles so every 5-to-7-year-old experiences meaningful daily progress.",
      pillar2Title: "Inclusive Energy & Student Self-Worth",
      pillar2Desc:
        "Creating an encouraging, interactive classroom full of positive energy where children feel safe to experiment, speak up, and build healthy peer relationships.",
      pillar3Title: "Art, Storytelling & EdTech Integration",
      pillar3Desc:
        "Uniting fine-art drawing, crafts, and picture-book storytelling with modern interactive tablet programs to keep young minds engaged and curious.",
      currEyebrow: "CLASSROOM MODULES",
      currTitle: "Signature Curriculum & Lesson Modules",
      currNote: "Select a module tab below to inspect how daily lessons and learning outcomes are structured.",
      careEyebrow: "HOMEROOM & PARENT PARTNERSHIP",
      careTitle: "Attentive Homeroom Care & Parent Communication",
      careLead:
        "Fluent in both English and Korean, Lena bridges immersive English classroom instruction with clear, empathetic communication for parents and fellow staff.",
      care1Title: "Detailed Progress Reports & Parent Counseling",
      care1Desc:
        "Proactively communicating with parents regarding students' academic progress, social-emotional well-being, and physical conditions with thoughtful guidance.",
      care2Title: "Safe, Sanitary & Structured Daily Routines",
      care2Desc:
        "Maintaining a pleasant, sanitary, and well-paced classroom—from smooth transitions and device hygiene to positive manners and student safety.",
      care3Title: "Collaborative Team Player Across Faculty",
      care3Desc:
        "Supporting fellow Korean and international teachers seamlessly while contributing strong visual design skills for school events and custom learning materials.",
      routineHeading: "Sample Daily Homeroom Lesson Flow",
      r1Title: "Morning Circle & Unit Song",
      r1Desc: "Greeting check-in, weather/feelings talk, and energetic unit song warm-up",
      r2Title: "Storybook & Phonics Focus",
      r2Desc: "Visual read-aloud with guided questions, phonics decoding, and target sentence patterns",
      r3Title: "Art Craft & Interactive Tablet",
      r3Desc: "Hands-on drawing/craft creation or guided interactive tablet practice",
      r4Title: "Show & Tell / Daily Reflection",
      r4Desc: "Presenting student work in English to reinforce pride, vocabulary, and speaking confidence",
      expHeading: "Teaching & Professional Experience",
      cvAtelier:
        "Developed and implemented differentiated English programs for ages 5–7; fostered social and physical development; delivered thorough academic progress reports and parent consultations.",
      cvYs:
        "Guided age-appropriate socialization and positive manners; intellectually stimulated children through stories, games, and drawing in a safe, sanitary environment.",
      cvKorean: "Taught reading, writing, and speaking alongside cultural play, crafts, and storytelling activities.",
      cvDesign:
        "Led creative teams in New York design studios and freelance visual design—bringing professional illustration and visual media expertise into classroom curriculum.",
      eduHeading: "Education",
      eduRingling: "B.F.A. in Illustration · Minor in Photography",
      eduMccc: "A.A.S. in Radiography (GPA 3.67)",
      skillsHeading: "Core Educator Strengths",
      sk1: "Bilingual ESL (EN/KR)",
      sk2: "Kindergarten Homeroom",
      sk3: "Storytelling & Phonics",
      sk4: "Art & Craft Curriculum",
      sk5: "Parent Progress Reports",
      sk6: "Interactive Tablet EdTech",
      sk7: "Custom Visual Aid Design",
      contactEyebrow: "TEACHING INQUIRIES & INTERVIEWS",
      contactTitle: "School Hiring, Homeroom & Program Inquiries",
      contactDesc: "Available for Kindergarten English Homeroom positions, art-integrated ESL programs, and elementary speaking classes.",
      copyEmailBtn: "Copy Email",
      copiedNotice: "Copied hayanee82@gmail.com to clipboard.",
      footerHub: "Main Hub",
      footerJewelry: "Jewelry Portfolio",
      backToTop: "Back to top ↑"
    }
  };

  let lang = "ko";
  let activeModuleId = MODULES[0].id;

  const moduleTabsEl = document.getElementById("moduleTabs");
  const modulePanelEl = document.getElementById("modulePanel");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  function renderModules() {
    moduleTabsEl.innerHTML = "";
    MODULES.forEach((mod) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      const isSelected = mod.id === activeModuleId;
      btn.className = "module-tab" + (isSelected ? " is-active" : "");
      btn.setAttribute("aria-selected", String(isSelected));
      btn.textContent = mod.tab[lang];
      btn.addEventListener("click", () => {
        activeModuleId = mod.id;
        renderModules();
      });
      moduleTabsEl.appendChild(btn);
    });

    const current = MODULES.find((m) => m.id === activeModuleId) || MODULES[0];
    modulePanelEl.innerHTML = `
      <div>
        <span class="module-tag">${current.age[lang]}</span>
        <h3>${current.title[lang]}</h3>
        <p>${current.desc[lang]}</p>
      </div>
      <div class="module-outcomes">
        <h4>${current.outcomesHeading[lang]}</h4>
        <ul>
          ${current.items[lang].map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  function renderAll() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (I18N[lang][key]) node.innerHTML = I18N[lang][key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    renderModules();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      renderAll();
    });
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("hayanee82@gmail.com");
      copyFeedback.textContent = I18N[lang].copiedNotice;
    } catch {
      copyFeedback.textContent = "hayanee82@gmail.com";
    }
  });

  menuToggle.addEventListener("click", () => {
    const isHidden = mobileMenu.hidden;
    mobileMenu.hidden = !isHidden;
    menuToggle.setAttribute("aria-expanded", String(isHidden));
  });

  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
  renderAll();
})();
