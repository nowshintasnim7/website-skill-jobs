'use client';

import React, { useState } from 'react';

const seminars = [
  {
    id: 'sem-1',
    title: 'AI & The Future of Career Growth',
    speaker: 'Dr. Jennifer Vance',
    role: 'AI Research Director at TechCorp',
    date: 'June 25, 2026',
    time: '3:00 PM - 5:00 PM',
    desc: 'Discover how generative AI is shifting job roles and learn the exact tools you need to master to remain competitive.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&h=400&q=80',
    tag: 'Technology'
  },
  {
    id: 'sem-2',
    title: 'Resume & LinkedIn Makeover Live',
    speaker: 'Sarah Jenkins',
    role: 'Global Talent Acquisition Lead',
    date: 'July 02, 2026',
    time: '4:00 PM - 6:00 PM',
    desc: 'A live audit and interactive workshop showing you how to bypass ATS filters and catch recruiters\' attention.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&h=400&q=80',
    tag: 'Career Hack'
  },
  {
    id: 'sem-3',
    title: 'Mastering the Tech Interview',
    speaker: 'Alex Rivera',
    role: 'Senior Staff Engineer at NextGen Systems',
    date: 'July 15, 2026',
    time: '2:00 PM - 4:30 PM',
    desc: 'Step-by-step breakdown of coding interviews, system design challenges, and how to communicate your solutions.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=400&q=80',
    tag: 'Coding'
  }
];

export default function SeminarSection({ onOpenAuth }) {
  const [registered, setRegistered] = useState({});

  const handleRegister = (id) => {
    setRegistered((prev) => ({ ...prev, [id]: true }));
    onOpenAuth();
  };

  return (
    <section id="seminar" className="seminar-section grid-overlay">
      <style jsx>{`
        .seminar-section {
          padding: 100px 20px;
          background: var(--gradient-linear-2);
          position: relative;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 60px;
          position: relative;
          z-index: 10;
        }

        .section-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .section-badge {
          align-self: center;
          background: rgba(124, 58, 237, 0.08);
          color: var(--color-blue-violet-1);
          border: 1px solid rgba(124, 58, 237, 0.2);
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .section-title {
          font-family: var(--font-plus-jakarta-sans);
          font-size: 38px;
          font-weight: 900;
          color: var(--color-dark-gray-1);
        }

        .seminars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .seminar-card {
          background: #ffffff;
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
        }

        .seminar-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
          border-color: rgba(124, 58, 237, 0.2);
        }

        .image-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .seminar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .seminar-card:hover .seminar-img {
          transform: scale(1.05);
        }

        .badge-overlay {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(4px);
          color: #ffffff;
          padding: 6px 12px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          flex-grow: 1;
        }

        .seminar-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--color-slate-gray-1);
          font-weight: 600;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .meta-item i {
          color: var(--color-blue-violet-1);
        }

        .seminar-title {
          font-family: var(--font-plus-jakarta-sans);
          font-size: 20px;
          font-weight: 800;
          color: var(--color-dark-gray-1);
          line-height: 1.4;
        }

        .speaker-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          border-left: 3px solid var(--color-blue-violet-1);
          padding-left: 12px;
          margin: 4px 0;
        }

        .speaker-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--color-dark-slate-gray);
        }

        .speaker-role {
          font-size: 12px;
          color: var(--color-slate-gray-1);
        }

        .seminar-desc {
          font-size: 14px;
          color: var(--color-slate-gray-1);
          line-height: 1.6;
        }

        .register-btn {
          margin-top: auto;
          background: #0f172a;
          color: #ffffff;
          padding: 12px 20px;
          border-radius: var(--border-radius-md);
          font-weight: 700;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .register-btn:hover {
          background: var(--color-blue-violet-1);
          box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
        }

        .registered-btn {
          background: var(--color-light-sea-green);
          color: #ffffff;
        }

        @media (max-width: 992px) {
          .seminars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .seminars-grid {
            grid-template-columns: 1fr;
          }
          .section-title {
            font-size: 30px;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-badge">Career Seminars</span>
          <h2 className="section-title">Upgrade Your Industry Knowledge</h2>
        </div>

        <div className="seminars-grid">
          {seminars.map((seminar) => (
            <div key={seminar.id} className="seminar-card">
              <div className="image-container">
                <img src={seminar.image} alt={seminar.title} className="seminar-img" />
                <span className="badge-overlay">{seminar.tag}</span>
              </div>
              <div className="card-content">
                <div className="seminar-meta">
                  <div className="meta-item">
                    <i className="fa-regular fa-calendar"></i>
                    <span>{seminar.date}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fa-regular fa-clock"></i>
                    <span>{seminar.time}</span>
                  </div>
                </div>
                <h3 className="seminar-title">{seminar.title}</h3>
                <div className="speaker-info">
                  <span className="speaker-name">{seminar.speaker}</span>
                  <span className="speaker-role">{seminar.role}</span>
                </div>
                <p className="seminar-desc">{seminar.desc}</p>
                <button
                  className={`register-btn ${registered[seminar.id] ? 'registered-btn' : ''}`}
                  onClick={() => handleRegister(seminar.id)}
                >
                  {registered[seminar.id] ? (
                    <>
                      <i className="fa-solid fa-circle-check"></i> Registered
                    </>
                  ) : (
                    <>
                      Register For Free <i className="fa-solid fa-arrow-right"></i>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
