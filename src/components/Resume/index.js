import React from "react";
import "./index.css";

const Resume = () => {
  return (
    <div>
      <div className="section-header">
        res<span>ume</span>
      </div>
      <div className="resume-container">
        <div className="download-button">
          <a
            href={`${process.env.PUBLIC_URL}/Julia_Weppler_CV.pdf`}
            download="Julia_Weppler_CV.pdf"
          >
            Download CV (PDF)
          </a>
        </div>
        <div className="pdf-viewer">
          <embed
            src={`${process.env.PUBLIC_URL}/Julia_Weppler_CV.pdf`}
            type="application/pdf"
            width="100%"
            height="100%"
          />
        </div>
      </div>
    </div>
  );
};

export default Resume;
