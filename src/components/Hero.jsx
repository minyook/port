import { ArrowRight, GraduationCap, Mail, MapPin, Trophy } from './LucideIcons';
import { Github } from './BrandIcons';

export default function Hero() {
  return (
    <section className="section hero" id="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-affiliation"><GraduationCap size={17} /> 동의대학교 · 영상딥러닝 연구실</div>
          <h1 className="hero-title">임민욱 <span>Min-yook Lim</span></h1>
          <p className="hero-role">Computer Vision & AI Researcher</p>
          <p className="hero-desc">
            동의대학교 컴퓨터소프트웨어공학과 권순각 교수님의 영상딥러닝 연구실 소속 석사과정 연구원으로, 컴퓨터 비전을 기반으로
            3차원 공간 이해와 로봇 행동 지능에 연구 관심을 확장하고 있습니다.
            <strong> VLA와 3D Gaussian Splatting</strong>을 중심으로 연구 방향을 구체화하고 있습니다.
          </p>
          <div className="hero-interests" aria-label="연구 관심 분야">
            <span>VLA</span><span>3D Gaussian Splatting</span><span>Computer Vision</span><span>Spatial AI</span>
          </div>
          <div className="hero-btns">
            <a className="btn btn-primary" href="#research">대표 연구 보기 <ArrowRight size={17} /></a>
            <a className="btn btn-outline" href="https://github.com/minyook" target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>
            <a className="btn btn-outline" href="mailto:limminyuk0815@gmail.com"><Mail size={18} /> Email</a>
          </div>
          <a className="hero-achievement" href="#research-awards">
            <Trophy size={17} />
            <span><strong>2026 우수논문상 2회 수상</strong> · 학술 실적 확인</span>
            <ArrowRight size={15} />
          </a>
        </div>
        <figure className="hero-portrait">
          <div className="hero-portrait-image">
            <img src={import.meta.env.BASE_URL + 'document/profile.jpg'} alt="임민욱 프로필 사진" width="413" height="531" />
          </div>
          <figcaption>
            <div><strong>임민욱</strong><span>M.S. Student</span></div>
            <span className="hero-location"><MapPin size={14} /> Busan, KR</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
