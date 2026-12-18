import { ArrowRight, BrainCircuit, Cpu, Globe, ScanEye } from './LucideIcons';

const skillGroups = [
  {
    title: 'Computer Vision & Deep Learning',
    icon: ScanEye,
    technologies: ['Python', 'PyTorch', 'OpenCV', 'Semantic Segmentation', 'Object Detection', 'C++'],
    experience: '영상딥러닝 연구실에서 컴퓨터 비전과 딥러닝 기반 인지 기술 연구를 수행했습니다.',
    links: [{ label: '연구 이력', href: '#experience' }],
  },
  {
    title: 'LLM & On-device AI',
    icon: BrainCircuit,
    technologies: ['RAG', 'ONNX Runtime', 'EmbeddingGemma', 'EXAONE', 'Hybrid Search / RRF', 'LLM Fine-Tuning', 'Prompt Engineering'],
    experience: '온디바이스 문서 질의응답 시스템을 구현했으며, Overnight.AI에서 대화형 챗봇과 LLM 파인튜닝을 담당했습니다.',
    links: [
      { label: '온디바이스 RAG 연구', href: '#research-bb21' },
      { label: 'Overnight.AI 프로젝트', href: '#project-4' },
    ],
  },
  {
    title: 'Mobile & Sensor Systems',
    icon: Cpu,
    technologies: ['Kotlin', 'Android SDK', 'XML', 'Firebase', 'ObjectBox', 'Location API', 'UWB', 'Sensor Fusion'],
    experience: 'AI 키오스크와 응급실 공유 앱 개발, 모바일 환경의 로컬 문서 저장 및 UWB 이종 센서 융합 연구에 활용했습니다.',
    links: [
      { label: 'AI 키오스크', href: '#project-2' },
      { label: '응급실 공유 앱', href: '#project-3' },
      { label: '센서 융합 연구 이력', href: '#experience' },
    ],
  },
  {
    title: 'Web & Collaboration',
    icon: Globe,
    technologies: ['JavaScript', 'React', 'Vite', 'Git', 'GitHub', 'Notion'],
    experience: '스터디 신청 웹 플랫폼 개발과 프로젝트 협업, 웹사이트 구성 및 버전 관리에 활용했습니다.',
    links: [{ label: '스터디 신청 웹 플랫폼', href: '#project-1' }],
  },
];

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">TECHNICAL SKILLS</span>
          <h2 className="section-title">연구 및 개발 기술 스택</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, technologies, experience, links }) => (
            <article className="skills-category reveal-up" key={title}>
              <h3><Icon size={20} /> {title}</h3>
              <ul className="skill-tags" aria-label={`${title} 기술 목록`}>
                {technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <p className="skill-experience">{experience}</p>
              <div className="skill-evidence-links">
                {links.map((link) => (
                  <a key={link.label} href={link.href}>{link.label} <ArrowRight size={14} /></a>
                ))}
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
