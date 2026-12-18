import { BrainCircuit, GraduationCap, ScanEye, Users, Trophy } from './LucideIcons';


export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">RESEARCH INTERESTS</span>
          <h2 className="section-title">연구 관심 분야</h2>
          <p className="section-intro">석사과정에서 시각적 공간 이해와 로봇 행동을 연결하는 연구를 탐구할 계획입니다.</p>
        </div>
        <div className="interest-grid">
          <article className="interest-card">
            <span className="interest-icon"><BrainCircuit size={26} /></span>
            <p className="interest-label">EMBODIED AI</p>
            <h3>Vision-Language-Action (VLA)</h3>
            <p>시각과 언어 정보를 바탕으로 물리적 환경을 이해하고 로봇의 행동을 생성하는 모델을 연구하고자 합니다.</p>
            <ul className="skill-tags"><li>VLA</li><li>Multimodal AI</li><li>Robot Learning</li></ul>
          </article>
          <article className="interest-card">
            <span className="interest-icon"><ScanEye size={26} /></span>
            <p className="interest-label">SPATIAL INTELLIGENCE</p>
            <h3>3D Gaussian Splatting (3DGS)</h3>
            <p>실제 환경의 시각적 정보를 3차원으로 재구성하고, 장면을 효율적으로 표현하며 이해하는 기술을 탐구할 계획입니다.</p>
            <ul className="skill-tags"><li>3D Reconstruction</li><li>Gaussian Splatting</li><li>Scene Representation</li></ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">EXPERIENCE & HONORS</span>
          <h2 className="section-title">학력 및 활동 이력</h2>
        </div>
        <div className="about-history-grid">
          
          {/* Column 1: Education & Research */}
          <div className="history-col">
            <h3 className="history-col-title">
              <GraduationCap size={20} /> Education & Research
            </h3>
            <div className="history-list">
              <div className="history-item">
                <div className="history-date">2026.09 ~ 2028.02</div>
                <div className="history-name">동의대학교 대학원 석사과정</div>
                <div className="history-desc">컴퓨터소프트웨어공학과 영상딥러닝 연구실 (지도교수 권순각) · VLA 및 3DGS 중심 연구 방향 구체화</div>
              </div>
              <div className="history-item">
                <div className="history-date">2024.07 ~ 2026.08</div>
                <div className="history-name">동의대학교 영상딥러닝 연구실 학부 연구생</div>
                <div className="history-desc">컴퓨터 비전 및 UWB 등 이종 센서 데이터 융합(Sensor Fusion) 기술 연구 수행</div>
              </div>
              <div className="history-item">
                <div className="history-date">2021.03 ~ 2026.08</div>
                <div className="history-name">동의대학교 컴퓨터소프트웨어공학과 학부</div>
                <div className="history-desc">컴퓨터소프트웨어공학과 학사 졸업</div>
              </div>
              <div className="history-item">
                <div className="history-date">2018.03 ~ 2021.02</div>
                <div className="history-name">여수고등학교</div>
                <div className="history-desc">고등학교 졸업</div>
              </div>
            </div>
          </div>

          {/* Column 2: Experience & Activities */}
          <div className="history-col">
            <h3 className="history-col-title">
              <Users size={20} /> Experience & Activities
            </h3>
            <div className="history-list">
              <div className="history-item">
                <div className="history-date">2026.03 ~ 2026.06</div>
                <div className="history-name">GDGoC DEU 활동</div>
                <div className="history-desc">Google Developer Groups on Campus 멤버로 참여하여 개발 기술 교류 진행</div>
              </div>
              <div className="history-item">
                <div className="history-date">2026.05.29</div>
                <div className="history-name">2026년도 춘계학술대회 참여</div>
                <div className="history-desc">컴퓨터 비전 및 딥러닝 관련 학술 연구 성과 발표 및 교류 진행</div>
              </div>
              <div className="history-item">
                <div className="history-date">2023.07 ~ 2025.12</div>
                <div className="history-name">부산 연합 IT 동아리 PROJECT 운영진</div>
                <div className="history-desc">프로젝트 기획 및 조율, 기술 세미나 진행, 개발 파트 멘토링 담당</div>
              </div>
              <div className="history-item">
                <div className="history-date">2024.04 ~ 2024.08</div>
                <div className="history-name">GDSC DEU 3기 활동</div>
                <div className="history-desc">Google Developer Student Clubs 멤버로 참여하여 개발 기술 스택 교류</div>
              </div>
            </div>
          </div>

          {/* Column 3: Awards & Honors */}
          <div className="history-col">
            <h3 className="history-col-title">
              <Trophy size={20} /> Awards & Honors
            </h3>
            <div className="history-list">
              <div className="history-item">
                <div className="history-date">2026.12.17</div>
                <a href="#research-bb21" className="history-name research-history-link">BB21 Plus 7단계 4차년도 학술대회 우수논문상</a>
                <div className="history-desc">온디바이스 LLM 기반 문서참조 질의응답 시스템 · 부산테크노파크</div>
              </div>
              <div className="history-item">
                <div className="history-date">2026.11.27</div>
                <a href="#research-ksiis" className="history-name research-history-link">한국산업정보학회 추계학술대회 우수논문상</a>
                <div className="history-desc">온디바이스 sLLM을 활용한 문서 참조 질의응답 시스템</div>
              </div>
              <div className="history-item">
                <div className="history-date">2026.07.08</div>
                <div className="history-name">부산 SW 품질캠프 테스팅 대회 참여</div>
                <div className="history-desc">2026년도 소프트웨어 품질 검증 및 테스트 시나리오 설계 대회 참여</div>
              </div>
              <div className="history-item">
                <div className="history-date">2026.04.25</div>
                <div className="history-name">Build with AI x GDG Busan 2026 - AI 해커톤</div>
                <div className="history-desc">전체 참여 55팀 중 Top 10 선정 (AI 기반 서비스 부문)</div>
              </div>
              <div className="history-item">
                <div className="history-date">2026.02</div>
                <div className="history-name">피싱스캠 예방 서비스 개발 경진대회 참여</div>
                <div className="history-desc">보이스피싱 및 스캠 사기 방지를 위한 지능형 서비스 모델 개발 및 출품</div>
              </div>
              <div className="history-item">
                <div className="history-date">2025.07.01 ~ 2025.07.10</div>
                <div className="history-name">동의 AI SW 융합 해커톤 대회 우수상 🎖️</div>
                <div className="history-desc">AI 기반 실시간 응급실 병상 공유 및 병원 추천 서비스 개발</div>
              </div>
              <div className="history-item">
                <div className="history-date">2025.07.01</div>
                <div className="history-name">부산 SW 품질캠프 테스팅 대회 참여</div>
                <div className="history-desc">2025년도 소프트웨어 기능성 검증 및 품질 평가 테스팅 수행</div>
              </div>
              <div className="history-item">
                <div className="history-date">2024.11 ~ 2024.12</div>
                <div className="history-name">부산 공유대학 해커톤 최우수상 🏆</div>
                <div className="history-desc">대화형 AI 모델을 적용한 지능형 키보드/키오스크 모바일 앱 개발</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
