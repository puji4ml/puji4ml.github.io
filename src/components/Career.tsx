import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Agentic Code Writer</h4>
                <h5>Mercor · Remote</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributing to software engineering evaluation workflows built on
              open-source GitHub issues and pull requests—analyzing codebases,
              scoping structured task specifications, and baselining agentic coding
              systems to improve how LLMs navigate code and solve real problems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Hammond Power Solutions · Guelph</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              Led an end-to-end SharePoint cloud migration for 3+ departments
              (150+ users) and redesigned 12+ legacy InfoPath forms into modern
              Power Apps with Power Automate, cutting manual data entry by 65%.
              Delivered solo on 3-week Agile/DevOps sprints, earning CIO
              commendation for rapid skill acquisition.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>Tata Consultancy Services · India</h5>
              </div>
              <h3>2021–23</h3>
            </div>
            <p>
              Managed QA for 22M+ telecom end-users with 250+ end-to-end test
              cases, migrated 30+ Java modules to Scala/MySQL (42% efficiency
              gain), built a Python OCR ETL pipeline for contract indexing, and
              shipped a text-classification model that cut manual incident triage
              across 3 QA teams.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>M.Eng / B.Eng</h4>
                <h5>Concordia · MSU</h5>
              </div>
              <h3>2017–25</h3>
            </div>
            <p>
              Master of Engineering in Electrical & Computer Engineering, Concordia
              University, Montreal (2024–2025). Bachelor of Engineering in
              Electronics, MSU, Gujarat (2017–2021).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
