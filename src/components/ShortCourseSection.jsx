'use client';

import React, { useState } from 'react';

const courses = [
  {
    id: 'course-1',
    category: 'Development',
    title: 'Full Stack JavaScript Development',
    duration: '8 Weeks',
    lessons: '32 Lectures',
    students: '1,240 enrolled',
    rating: 4.9,
    reviews: 184,
    price: '$120',
    originalPrice: '$240',
    skills: ['Next.js', 'Node.js', 'MongoDB', 'REST APIs'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    id: 'course-2',
    category: 'Design',
    title: 'UI/UX Design Masterclass',
    duration: '6 Weeks',
    lessons: '24 Lectures',
    students: '980 enrolled',
    rating: 4.8,
    reviews: 142,
    price: '$99',
    originalPrice: '$199',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Research'],
    image: 'https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=600&h=400&q=80'
  },
  {
    id: 'course-3',
    category: 'Marketing',
    title: 'Digital Marketing & Growth Hacking',
    duration: '6 Weeks',
    lessons: '20 Lectures',
    students: '1,450 enrolled',
    rating: 4.9,
    reviews: 210,
    price: '$89',
    originalPrice: '$179',
    skills: ['SEO', 'Google Ads', 'Copywriting', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&h=400&q=80'
  }
];

export default function ShortCourseSection({ onOpenAuth }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Development', 'Design', 'Marketing'];

  const filteredCourses = activeCategory === 'All' 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <section id="short-course" className="course-section grid-overlay">
      <style jsx>{`
        .course-section {
          padding: 100px 20px;
          background: #ffffff;
          position: relative;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 50px;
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
          background: rgba(37, 99, 235, 0.08);
          color: var(--color-royal-blue-2);
          border: 1px solid rgba(37, 99, 235, 0.2);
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

        .filter-tabs {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .filter-btn {
          background: var(--color-white-smoke);
          color: var(--color-dark-slate-gray-1);
          padding: 10px 24px;
          border-radius: 9999px;
          font-weight: 700;
          font-size: 14px;
          transition: all 0.25s;
        }

        .filter-btn:hover {
          background: rgba(37, 99, 235, 0.08);
          color: var(--color-royal-blue-2);
        }

        .filter-btn.active {
          background: var(--color-royal-blue-2);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(59, 130, 246, 0.3);
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .course-card {
          background: #ffffff;
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
        }

        .course-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
          border-color: rgba(37, 99, 235, 0.2);
        }

        .image-container {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .course-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .course-card:hover .course-img {
          transform: scale(1.05);
        }

        .category-overlay {
          position: absolute;
          top: 16px;
          left: 16px;
          background: var(--color-royal-blue-2);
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

        .course-info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: var(--color-slate-gray-1);
          font-weight: 600;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .info-item i {
          color: var(--color-royal-blue-2);
        }

        .course-title {
          font-family: var(--font-plus-jakarta-sans);
          font-size: 20px;
          font-weight: 800;
          color: var(--color-dark-gray-1);
          line-height: 1.4;
          min-height: 56px;
        }

        .rating-block {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }

        .stars {
          color: #fbbf24;
          display: flex;
          gap: 2px;
        }

        .rating-val {
          font-weight: 700;
          color: var(--color-dark-gray-1);
        }

        .reviews-count {
          color: var(--color-slate-gray-1);
        }

        .skills-tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 4px 0;
        }

        .skill-tag {
          font-size: 11px;
          background: var(--color-white-smoke);
          color: var(--color-dark-slate-gray);
          padding: 4px 10px;
          border-radius: 6px;
          font-weight: 600;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 18px;
          border-top: 1px solid rgba(226, 232, 240, 0.6);
        }

        .price-block {
          display: flex;
          flex-direction: column;
        }

        .current-price {
          font-size: 22px;
          font-weight: 900;
          color: var(--color-royal-blue-2);
          line-height: 1;
        }

        .original-price {
          font-size: 13px;
          color: var(--color-slate-gray-1);
          text-decoration: line-through;
          line-height: 1.4;
        }

        .enroll-btn {
          background: #0f172a;
          color: #ffffff;
          padding: 10px 18px;
          border-radius: var(--border-radius-md);
          font-weight: 700;
          font-size: 13px;
          transition: all 0.2s;
        }

        .enroll-btn:hover {
          background: var(--color-royal-blue-2);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
        }

        @media (max-width: 992px) {
          .courses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
          .filter-tabs {
            flex-wrap: wrap;
          }
          .section-title {
            font-size: 30px;
          }
        }
      `}</style>

      <div className="container">
        <div className="section-header">
          <span className="section-badge">Short Courses</span>
          <h2 className="section-title">Boost Your Employability Fast</h2>
        </div>

        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="image-container">
                <img src={course.image} alt={course.title} className="course-img" />
                <span className="category-overlay">{course.category}</span>
              </div>
              <div className="card-content">
                <div className="course-info-row">
                  <div className="info-item">
                    <i className="fa-regular fa-clock"></i>
                    <span>{course.duration}</span>
                  </div>
                  <div className="info-item">
                    <i className="fa-solid fa-book-open"></i>
                    <span>{course.lessons}</span>
                  </div>
                </div>

                <h3 className="course-title">{course.title}</h3>

                <div className="rating-block">
                  <div className="stars">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <span className="rating-val">{course.rating}</span>
                  <span className="reviews-count">({course.reviews})</span>
                </div>

                <div className="skills-tag-row">
                  {course.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <div className="card-footer">
                  <div className="price-block">
                    <span className="current-price">{course.price}</span>
                    <span className="original-price">{course.originalPrice}</span>
                  </div>
                  <button className="enroll-btn" onClick={onOpenAuth}>
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
