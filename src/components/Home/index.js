import React from "react";
import "./index.css";
import Header from "../Header";

const HomePage = () => {
  return (
    <div className="home-page">
      <header className="home-page-header">
        <Header />
      </header>

      <main className="home-page-content">
        <aside className="home-page-sidebar">
          <div className="home-page-title">
            <span>julia</span>
            <span className="last-name">weppler</span>
          </div>

          <img
            src={`${process.env.PUBLIC_URL}/selfie.jpeg`}
            alt="Julia Weppler"
            className="profile-picture"
          />

          <nav className="social-links">
            <a
              href="https://github.com/julia-weppler-1"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              github
            </a>

            <a
              href="https://www.linkedin.com/in/julia-weppler-022561277"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              linkedin
            </a>
          </nav>
        </aside>

        <section className="home-page-main">
          <p>
            Hello! My name is Julia Weppler, and I am a masters student at
            Northeastern University studying Computer Science with a focus in
            HCI and Data Visualization. Before Northeastern, I completed my
            Bachelors of Science at Boston College in Computer Science with a
            Minor in Environmental Studies, where I worked on coastal
            resilience, sustainable cities, and marine conservation alongside
            machine learning and visualization coursework.
          </p>
          <br></br>
          <p>
            My current research focuses on visualization literacy and visualization designed for
            different audiences and expertise levels. I am also interested in data communication and 
            information visualization for applications in environmental science, policy, and human-AI interaction. 
            My goal is to bridge the gap between scientific data and evidence-informed action by enabling decision-makers to act
            on complex analyses with appropriately calibrated trust.  
          </p>
          <div className="about-details">
            <div className="detail-block">
              <h4>skills</h4>
              <ul className="detail-list">
                <li>Python, JavaScript, SQL, Java</li>
                <li>React, D3.js, Plotly Dash, Django</li>
                <li>PyTorch, scikit-learn, pandas, GeoPandas</li>
                <li>ArcGIS, Azure SQL, MongoDB, Git</li>
              </ul>
            </div>

            <div className="detail-block">
              <h4>awards</h4>
              <ul className="detail-list">
                <li>
                  Khoury Research Apprenticeship <span>Northeastern, 2026</span>
                </li>
                <li>
                  Standout Summer Intern <span>Optum, 2023</span>
                </li>
                <li>
                  1st & 3rd in Botany{" "}
                  <span>
                    Jersey Shore & Delaware Valley Science Fairs, 2019
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
