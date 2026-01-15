import { useState } from "react";
import html2pdf from "html2pdf.js";

import Header from "./components/header";
import { PersonalDetails, UserInfo } from "./components/personal";
import { UserEduinfo, EducationInfo } from "./components/education";
import CustomEducation from "./components/custom";

function downloadPDF() {
  const element = document.getElementById("cv-preview");

  const options = {
    margin: 0.5,
    filename: "my-cv.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf().set(options).from(element).save();
}

function App() {
  const [user, setUser] = useState({
    firstName: "Fahad",
    lastName: "Hasan",
    email: "fahadcode1@proton.me",
    phoneNumber: "(555) 555-5555",
    address: "23 Rimu Street Te Aro, Wellington 6011 New Zealand",
    occupation: "Junior Developer",
    linkedin: "https://linkedin.com/username",
    aboutMe:
      "Highly motivated and results-oriented Web Developer with 4 years of experience..."
  });

  const [userEdu, setUserEdu] = useState({
    college: "Lakeside Institute of Technology",
    degree: "Bachelor of Science in Cybersecurity",
    datefrom: "12-03-2021",
    dateTo: "16-02-2024",
    city: "Rochester, Minnesota",
    disc: "Cybersecurity program description..."
  });

  const [customEducation, setcustomEducation] = useState([]);
  const [showCustomEdu, setShowCustomEdu] = useState(false);

  const emptyUser = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    occupation: "",
    linkedin: "",
    aboutMe: ""
  };

  const emptyUseredu = {
    college: "",
    degree: "",
    datefrom: "",
    dateTo: "",
    city: "",
    disc: ""
  };

  const handleClearAll = () => {
    setUser(emptyUser);
    setUserEdu(emptyUseredu);
    setcustomEducation([]);
  };
return (
  <div>
    <Header />

    <div id="main-container">
      {/* Sidebar */}
      <div id="sideBar">
        <div id="clear-btns">
          <button type="button" onClick={handleClearAll}>
            Clear All Data
          </button>

          <button type="button" onClick={downloadPDF}>
            Download PDF
          </button>
        </div>

        {/* Personal Details */}
        <div id="personalDetails">
          <div className="personal-info-css">
            <PersonalDetails user={user} setter={setUser} />
          </div>
        </div>

        {/* Custom Education */}
        <div id="custom-edu-box">
          <button
            type="button"
            onClick={() => setShowCustomEdu(true)}
            style={{ marginBottom: "10px" }}
          >
            Add Custom Education
          </button>

          <div className="customEdu-css">
            {showCustomEdu && (
              <CustomEducation
                customEducation={customEducation}
                setcustomEducation={setcustomEducation}
                onClose={() => setShowCustomEdu(false)}
              />
            )}
          </div>
        </div>

        {/* Default Education */}
        <div id="educationQualificationDetails">
          <div className="education-details-css">
            <EducationInfo userEdu={userEdu} setter={setUserEdu} />
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="main-content" id="cv-preview">
        <UserInfo user={user} />
        <UserEduinfo userEdu={userEdu} />

        {/* Custom education preview */}
        {customEducation.map((edu, index) => (
          <div key={index} style={{ marginTop: "10px" }}>
            <h3>
              <strong>College / University: {edu.college}</strong>
            </h3>
            <h4>
              <strong>Degree:</strong> {edu.degree}
            </h4>
            <p>
              <strong>
                From {edu.datefrom} to {edu.dateTo}
              </strong>
            </p>
            <p>
              <strong>City: {edu.city}</strong>
            </p>
            <p>
              <strong>Description: {edu.disc}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}

export default App;
