import React from "react";
import { Link } from "react-router-dom";
import '../assets/styles/ProjectDetail.scss';
import examCover from '../assets/images/exam-portal-cover.jpg';
import shotGenerate from '../assets/images/exam-portal-generate.jpg';
import shotPicker from '../assets/images/exam-portal-picker.jpg';
import shotExaminer from '../assets/images/exam-portal-examiner-copy.jpg';
import shotImport from '../assets/images/exam-portal-import.jpg';
import shotPapers from '../assets/images/exam-portal-papers.jpg';

const screens = [
  { src: shotGenerate, alt: "Generate a paper screen", caption: "Generate: the repeat check runs against the Student IDs who will sit the paper, explains any question it had to reuse, and lets a teacher open each question in full." },
  { src: shotPicker, alt: "Question picker", caption: "Question picker: every question of that type, with how many of these students have seen it. Questions already in the paper are greyed out." },
  { src: shotExaminer, alt: "Examiner's Copy, all pages", caption: "Examiner's Copy: the paper in the usual exam layout, with the cover filled in and the answers highlighted. The PDF matches this preview page for page." },
  { src: shotImport, alt: "Add a past paper screen", caption: "Add a past paper: the app reads the Word files part by part, takes the answers from the Examiner's Copy, and flags what it can't add instead of guessing." },
  { src: shotPapers, alt: "Papers and attendance screen", caption: "Papers: download the Candidate and Examiner's Copies, and record which Student IDs sat each paper." },
];

function ExamPortal() {
  return (
    <div className="project-detail-container">
      <Link to="/" className="back-button">← Back to Portfolio</Link>

      <div className="project-detail-content">
        <div className="cover-image">
          <img src={examCover} alt="Exam Portal, Generate a paper screen" />
        </div>

        <div className="project-info">
          <h1>Exam Portal | Internal Tool for Building Exam Papers</h1>
          <p className="date">Nov 2026 · inlingua School of Languages</p>

          <div className="description">
            <h2>Project Overview</h2>
            <p>
              The Exam Portal is an internal web app that teachers use to build Reading exam papers from a question bank.
              A teacher picks a template, the app draws the questions, and it produces the Candidate's and Examiner's Copies as PDF and Word files
              in the usual exam layout. It also records which Student IDs sat each paper, so the next paper avoids questions those students have already seen.
            </p>
          </div>

          <div className="description">
            <h2>The Problem</h2>
            <p>
              Reading papers were put together by hand from past papers in Word. Nothing kept track of which questions a student had already seen,
              so a student sitting another paper could meet the same questions again. The app also had to fit how the school already works:
              no new accounts or servers, files kept in the company's own Microsoft 365, and no learner names stored anywhere.
            </p>
          </div>

          <div className="description">
            <h2>My Role</h2>
            <p>
              I owned the product from brief to release. I wrote the brief and the PRD, turned teachers' needs into user stories and prioritised
              requirements, built the app with AI coding tools (Claude), tested each release in a separate staging folder before it went live,
              and wrote the handover guide and the rollout messages to teachers.
            </p>
          </div>

          <div className="key-features">
            <h2>Key Decisions</h2>
            <ul>
              <li><b>Student IDs only.</b> The app refuses anything that looks like a name or an email, so attendance can be recorded without storing personal data.</li>
              <li><b>Plain files in a shared OneDrive folder.</b> Nothing to install and no outside service: teachers open it in Edge or Chrome.</li>
              <li><b>One editor at a time.</b> A lock gives everyone else a read-only view, every save checks that nobody else saved first, and the last 30 versions are kept as backups that can be restored from the app.</li>
              <li><b>PDF for printing, Word for editing.</b> Word recalculates page breaks on each laptop, so the PDF is the copy that always matches the preview and the page count on the cover.</li>
              <li><b>Flag, never guess.</b> When the app reads a past paper, anything it isn't sure of is shown to the teacher to fix rather than added silently.</li>
            </ul>
          </div>

          <div className="key-features">
            <h2>What I Built</h2>
            <ul>
              <li>Templates for the standard Reading paper, plus custom templates teachers can make and reuse</li>
              <li>A repeat check that picks questions none of the chosen students has seen, or the one seen by the fewest and longest ago</li>
              <li>Swap, pin and pick controls for every question, with a full preview before saving</li>
              <li>Candidate's and Examiner's Copies as PDF and Word, with the cover, numbering and answer shading filled in</li>
              <li>Attendance by Student ID, including for the original papers the question bank was built from</li>
              <li>Adding past papers from their Word files, so the bank can grow to other languages and levels</li>
              <li>Safe saving: the editing lock, revision checks, backups with undo, and warnings for OneDrive conflict copies</li>
            </ul>
          </div>

          <div className="screens">
            <h2>Screens</h2>
            <p className="screens-note">Shown with invented demo questions, names and Student IDs. No real exam content or learner data.</p>
            {screens.map(s => (
              <figure key={s.alt}>
                <a href={s.src} target="_blank" rel="noreferrer"><img src={s.src} alt={s.alt} loading="lazy" /></a>
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="description">
            <h2>Outcome</h2>
            <p>
              Three releases went live on 27 Nov 2026: the paper builder, adding past papers to the bank, and a move to a shared company account
              so the app no longer depends on one person's OneDrive. The first paper built in the app was made for a Malay B1 exam in December 2026.
            </p>
          </div>

          <div className="skills">
            <h2>Skills & Tools</h2>
            <p>Product Ownership, PRD Writing, User Stories, Requirements Prioritisation, Release Planning, Testing, Data Privacy (PDPA), UX Writing, AI Coding Tools (Claude), JavaScript, HTML/CSS, Microsoft 365 / OneDrive</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamPortal;
