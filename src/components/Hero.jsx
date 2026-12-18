import { useState, useEffect } from 'react';
import { ArrowRight } from './LucideIcons';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: `${import.meta.env.BASE_URL}document/profile.jpg`,
      alt: '임민욱 프로필 사진',
      portrait: true
    },
    {
      id: 2,
      image: `${import.meta.env.BASE_URL}document/research/bb21/award-01.webp`,
      alt: 'BB21 Plus 학술대회 우수논문상 수상'
    },
    {
      id: 3,
      image: `${import.meta.env.BASE_URL}document/research/bb21/presentation-04.webp`,
      alt: 'BB21 Plus 학술대회 연구 발표'
    }
  ];

  // Auto-play slider every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="section hero" id="hero" style={{ height: 'auto', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 0 80px 0' }}>
      <div className="container hero-container">
        
        {/* Left Column: Title and details */}
        <div className="hero-content">
          <span className="hero-subtitle reveal-up">
            Computer Vision Engineer
          </span>
          <h1 className="hero-title reveal-up" style={{ transitionDelay: '0.1s' }}>
            임민욱 <span style={{ fontWeight: '300' }}>포트폴리오</span><br />
            <span style={{ color: 'var(--primary)' }}>영상 비전</span> 엔지니어
          </h1>
          <p className="hero-desc reveal-up" style={{ transitionDelay: '0.2s' }}>
            동의대학교 컴퓨터소프트웨어공학과 영상 딥러닝 연구실 석사과정생으로, 자율주행의 핵심인 시맨틱 세그먼테이션(Semantic Segmentation) 등 최신 컴퓨터 비전 기술을 깊이 있게 연구하고 있습니다.
          </p>
          <div className="hero-btns reveal-up" style={{ transitionDelay: '0.3s', display: 'flex', gap: '16px' }}>
            <MagneticButton href="#projects" className="btn btn-primary">
              <span>PROJECTS</span>
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#contact" className="btn btn-outline">
              <span>CONTACT ME</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: React Slider Showcase */}
        <div className="hero-visual-slider reveal-right" style={{ transitionDelay: '0.2s' }}>
          <div className="hero-slider-wrapper">
            <div className="hero-slider">
              <div 
                className="hero-slides" 
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {slides.map((slide) => (
                  <div className={`hero-slide${slide.portrait ? ' hero-slide--portrait' : ''}`} key={slide.id}>
                    <img 
                      src={slide.image} 
                      alt={slide.alt} 
                    />
                  </div>
                ))}
              </div>
              
              {/* Dot Indicators */}
              <div className="hero-slider-dots">
                {slides.map((slide, index) => (
                  <button
                    key={index}
                    className={`hero-dot ${activeSlide === index ? 'active' : ''}`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`${slide.alt} 보기`}
                    aria-pressed={activeSlide === index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
