import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, FileText, MapPin, Trophy, X } from './LucideIcons';
import './Research.css';

const evidencePath = (conference, file) =>
  `${import.meta.env.BASE_URL}document/research/${conference}/${file}`;

const conferences = [
  {
    id: 'bb21',
    name: '2026 BB21 Plus 학술대회',
    date: '2026.12.17',
    dateTime: '2026-12-17',
    title: '온디바이스 LLM 기반 문서참조 질의응답 시스템',
    presenter: '임민욱 · 동의대학교 스마트교통사업단',
    venue: '웨스틴조선 · Session A, 5번째 발표 (자료집 89쪽)',
    award: '우수논문상 · (재)부산테크노파크원장',
    slides: 'presentation.pptx',
    cover: [3, 6],
    photos: [
      ['presentation-01.webp', 'RAG 처리 흐름 발표'],
      ['presentation-02.webp', '시스템 구성 발표'],
      ['presentation-03.webp', '연구 배경 및 관련 연구 발표'],
      ['presentation-04.webp', '온디바이스 LLM 연구 발표'],
      ['presentation-05.webp', '발표 현장'],
      ['presentation-06.webp', '학술대회 발표장'],
      ['award-01.webp', '우수논문상 수상'],
      ['award-02.webp', '수상자 기념사진'],
      ['award-03.webp', '지산학협력성과공유회 단체 수상 사진'],
      ['event-01.webp', 'Session A 발표자 순서 및 자료집 목차'],
      ['event-02.webp', '학술대회 참가 기념사진'],
      ['event-03.webp', '학술대회 행사장 기념사진'],
      ['event-04.webp', '학술대회 발표장 기념사진'],
      ['event-05.webp', '2026 BB21 Plus 학술대회 포스터'],
    ],
  },
  {
    id: 'ksiis',
    name: '2026 한국산업정보학회 추계학술대회',
    date: '2026.11.27',
    dateTime: '2026-11-27',
    title: '온디바이스 sLLM을 활용한 문서 참조 질의응답 시스템',
    presenter: '임민욱 · 권순각 (동의대학교)',
    award: '우수논문상 · (사)한국산업정보학회',
    cover: [1, 3],
    photos: [
      ['presentation-01.webp', '추계학술대회 연구 발표'],
      ['presentation-02.webp', '질의응답 시스템 발표'],
      ['presentation-03.webp', '학술 발표 현장'],
      ['award-01.webp', '우수논문상 수상'],
    ],
  },
];

const results = [
  { value: '2.83초', label: '응답 완료시간 중앙값', detail: '20문항 × 3회, 총 60회' },
  { value: '18 / 19', label: '정답 근거 페이지 포함', detail: '문서 내 19문항 중 3회 모두 충족' },
  { value: '17 / 19', label: '근거 페이지와 필수문구 충족', detail: '문서 내 19문항 중 3회 모두 충족' },
];

const researchStack = [
  { role: '검색', technologies: 'EmbeddingGemma 300M (Q4 ONNX) · ONNX Runtime · RRF' },
  { role: '답변 생성', technologies: 'EXAONE 4.0 1.2B (Q4_K_M GGUF)' },
  { role: '로컬 데이터', technologies: 'ObjectBox · JSON 벡터 색인 · PDF 자산' },
  { role: '실행 환경', technologies: 'Android · 검색 CPU / 생성 NPU' },
];

function ConferenceCard({ conference, onOpenGallery, onOpenCertificate }) {
  return (
    <article className="research-card reveal-up" id={`research-${conference.id}`}>
      <div className="research-card-photos">
        {conference.cover.map((index) => {
          const [file, caption] = conference.photos[index];
          return (
            <button
              type="button"
              key={file}
              className="research-photo-button"
              onClick={() => onOpenGallery(conference, index)}
              aria-label={`${conference.name} ${caption} 크게 보기`}
            >
              <img src={evidencePath(conference.id, file)} alt={caption} loading="lazy" />
            </button>
          );
        })}
      </div>
      <div className="research-card-body">
        <div className="research-card-meta">
          <time dateTime={conference.dateTime}><Calendar size={14} /> {conference.date}</time>
          <span className="research-award"><Trophy size={15} /> 우수논문상</span>
        </div>
        <h3>{conference.name}</h3>
        <p className="research-paper-title">{conference.title}</p>
        <p className="research-presentation-meta">{conference.presenter}</p>
        {conference.venue && (
          <p className="research-presentation-meta"><MapPin size={14} /> {conference.venue}</p>
        )}
        <p className="research-presentation-meta">{conference.award}</p>

        <div className="research-card-actions">
          <button type="button" className="research-gallery-button" onClick={() => onOpenGallery(conference, 0)}>
            현장 사진 {conference.photos.length}장 <ArrowRight size={15} />
          </button>
          <button type="button" onClick={() => onOpenCertificate(conference)}>
            <FileText size={16} /> 상장 보기
          </button>
          {conference.slides && (
            <a href={evidencePath(conference.id, conference.slides)} download="BB21-Plus-발표자료.pptx">
              <FileText size={16} /> 발표자료 PPTX
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function EvidenceDialog({ conference, initialIndex, isCertificate, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef(null);
  const [file, caption] = isCertificate
    ? ['certificate.png', `${conference.name} 우수논문상 상장`]
    : conference.photos[index];
  const total = conference.photos.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.body.classList.add('modal-open');

    return () => {
      dialog.close();
      document.body.classList.remove('modal-open');
    };
  }, []);

  const move = (direction) => setIndex((current) => (current + direction + total) % total);

  return (
    <dialog
      ref={dialogRef}
      className={`research-gallery-dialog${isCertificate ? ' research-certificate-dialog' : ''}`}
      aria-label={`${conference.name} ${isCertificate ? '상장' : '사진 갤러리'}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (!isCertificate && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="research-gallery-inner">
        <div className="research-gallery-header">
          <h3>{conference.name}{isCertificate && ' · 우수논문상'}</h3>
          <button type="button" className="research-gallery-icon" onClick={onClose} aria-label={isCertificate ? '상장 닫기' : '사진 닫기'}><X size={22} /></button>
        </div>
        <figure className="research-gallery-figure">
          <img src={evidencePath(conference.id, file)} alt={caption} />
          {!isCertificate && <figcaption aria-live="polite">{caption} <span>{index + 1} / {total}</span></figcaption>}
        </figure>
        <div className="research-gallery-controls">
          {isCertificate ? (
            <a href={evidencePath(conference.id, 'certificate.pdf')} download={`${conference.name}-우수논문상.pdf`}>
              <FileText size={16} /> PDF 다운로드
            </a>
          ) : (
            <>
              <button type="button" onClick={() => move(-1)}><ArrowRight size={18} className="research-arrow-back" /> 이전 사진</button>
              <button type="button" onClick={() => move(1)}>다음 사진 <ArrowRight size={18} /></button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Research() {
  const [evidence, setEvidence] = useState(null);

  return (
    <section className="section research" id="research">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">SELECTED RESEARCH</span>
          <h2 className="section-title">대표 연구</h2>
        </div>
        <article className="research-summary">
          <div className="featured-research-layout">
            <figure className="research-app-visual">
              <div className="research-app-screens">
                <div>
                  <img src={evidencePath('bb21', 'app-answer.webp')} alt="온디바이스 앱에서 스마트교차로 질문에 답변하고 참조 문서를 표시한 실제 화면" width="738" height="1600" loading="lazy" />
                  <span>질의응답</span>
                </div>
                <div>
                  <img src={evidencePath('bb21', 'app-source.webp')} alt="답변의 근거인 PDF 원문 페이지를 오프라인으로 확인하는 실제 화면" width="738" height="1600" loading="lazy" />
                  <span>PDF 원문 확인</span>
                </div>
              </div>
              <figcaption>BB21 Plus 발표자료 · 실제 Android 앱 화면</figcaption>
            </figure>
            <div className="research-summary-intro">
              <span className="research-summary-label">2026 · ON-DEVICE AI</span>
              <h3>온디바이스 LLM 기반<br className="desktop-break" /> 문서참조 질의응답 시스템</h3>
              <p>Android 단말에서 인터넷 연결 없이 문서 기반 질문에 응답하고, 답변의 근거를 PDF 원문 페이지로 직접 연결하는 RAG 시스템을 구현했습니다.</p>
              <div className="research-feature-tags"><span>On-device RAG</span><span>Android</span><span>LLM Inference</span></div>
              <div className="research-results-heading">
                <h4>모바일 실측 결과</h4>
                <span>Galaxy S24 Ultra · 2026.12.07</span>
              </div>
              <div className="research-results">
                {results.map((result) => (
                  <div className="research-result" key={result.label}>
                    <strong>{result.value}</strong>
                    <h5>{result.label}</h5>
                    <p>{result.detail}</p>
                  </div>
                ))}
              </div>
              <div className="research-feature-actions">
                <a className="btn btn-primary" href={evidencePath('bb21', 'presentation.pptx')} download="BB21-Plus-발표자료.pptx"><FileText size={16} /> 발표자료</a>
                <a className="btn btn-outline" href="#research-awards"><Trophy size={16} /> 학술대회·수상 이력</a>
              </div>
            </div>
          </div>
          <details className="research-detail">
            <summary>연구 방법 및 구현 기술 스택 <ArrowRight size={16} /></summary>
            <div className="research-detail-content">
              <dl className="research-stack" aria-label="연구 구현 기술 스택">
                {researchStack.map(({ role, technologies }) => (
                  <div key={role}><dt>{role}</dt><dd>{technologies}</dd></div>
                ))}
              </dl>
              <div className="research-methods">
                <div>
                  <h4>문서 검색</h4>
                  <p>768차원 의미 벡터 검색과 키워드 검색의 순위를 RRF로 결합합니다. 복합 질의는 항목별로 근거 구절을 선택합니다.</p>
                </div>
                <div>
                  <h4>근거 기반 생성 및 검증</h4>
                  <p>공개 양자화 모델로 답변을 생성하고 수치·조건·누락을 규칙 기반으로 검사합니다. 필요 시 원문 발췌로 보완합니다.</p>
                </div>
                <div>
                  <h4>PDF 원문 연결</h4>
                  <p>문서 ID와 페이지를 통해 출처를 표시합니다. 네트워크를 차단한 환경에서 5개 사례 모두 원문 연결을 확인했습니다.</p>
                </div>
              </div>
            </div>
          </details>
          <p className="research-limitations">개발 질의 중심의 단일 기기 평가(검색 CPU / 생성 NPU) 결과입니다. 검색 실패와 복합 조건 누락이 각각 1문항에서 발생했으며, 새로운 질의집합과 CPU/NPU 비교 평가를 후속 연구로 계획했습니다.</p>
        </article>

        <div className="research-awards-heading" id="research-awards">
          <h3>학술 발표 및 수상 실적</h3>
          <p>학술대회 2회 우수논문상 · 상장 및 발표 증빙</p>
        </div>
        <div className="research-grid">
          {conferences.map((conference) => (
            <ConferenceCard
              key={conference.id}
              conference={conference}
              onOpenGallery={(selected, index) => setEvidence({ conference: selected, index, isCertificate: false })}
              onOpenCertificate={(selected) => setEvidence({ conference: selected, index: 0, isCertificate: true })}
            />
          ))}
        </div>
      </div>

      {evidence && <EvidenceDialog conference={evidence.conference} initialIndex={evidence.index} isCertificate={evidence.isCertificate} onClose={() => setEvidence(null)} />}
    </section>
  );
}
