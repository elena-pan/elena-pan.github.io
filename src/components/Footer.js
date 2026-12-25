import React from "react";
import githubLogo from "../images/github-logo.png";
import linkedinLogo from "../images/linkedin-logo.png";
import resumeIcon from "../images/resume-icon.png";

function Footer() {

  return (
      <div>
      <footer className="page-footer" style={{backgroundColor:"#00897b"}}>
        <div className="container center" style={{padding:"24px"}}>
          <b>Elena Pan</b>
          <div>____</div>
          <div style={{marginTop: "24px"}}>
            <a href="https://github.com/elena-pan" style={{marginRight: "15px"}}>
              <img src={githubLogo} alt="GitHub" height="24px"/>
            </a>
            <a href="https://www.linkedin.com/in/elena-pan/" style={{marginRight: "15px"}}>
              <img src={linkedinLogo} alt="LinkedIn" height="24px"/>
            </a>
            <a href="https://elena-pan.github.io/resume.pdf" style={{marginRight: "4px"}}>
              <img src={resumeIcon} alt="Resume" height="24px"/>
            </a>
          </div>
        </div>
        <div className="footer-copyright"></div>
      </footer>
      </div>
  );
}

export default Footer;