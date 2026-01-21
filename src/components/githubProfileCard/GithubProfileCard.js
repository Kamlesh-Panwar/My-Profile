import React from "react";
import "./GithubProfileCard.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import { contactInfo } from "../../portfolio";
import emoji from "react-easy-emoji";
import { Fade } from "react-reveal";
import LocationImg from "./location.png";

export default function GithubProfileCard({ prof }) {
  console.log(prof);
  if (prof.hireable === true) {
    prof.hireable = "Yes";
  } else {
    prof.hireable = "No";
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="contact">
        <h1 className="prof-title">Contact Me ☎️</h1>
        <div className="row">
          <div className="main-content-profile">
            <div className="blog-header">
              <p className="subTitle blog-subtitle">{contactInfo.subtitle}</p>
            </div>
            <h2 className="bio-text">{emoji(String(prof.bio))}</h2>
            <span className="bio-text">I’m always open to discussing new opportunities, consulting work, or long-term collaborations.<br/>
                                    If you’re looking for a reliable full-stack engineer to build scalable and maintainable systems, let’s talk.</span><br/> <br/> 
            <span className="bio-text">"Senior Full Stack Developer | Angular & ASP.NET Core Delivering secure, scalable, and high-
                                    <br/> performance web applications with clean architecture."</span>
            <div class="avlbty">
            <h4 className="bio-text text">Availability</h4>

            <img src={require("./location.png")} alt="Location" className="bio-icon" height="25px"
                 style={{ marginRight: "12px" , paddingBottom:"2px", paddingTop:"5px"}} />
            <span className="bio-text">Location: India <br />
                     🌍 Open to: Remote | Contract | Full-Time Opportunities </span><br />

            <img src={require("./call.png")} alt="Location" className="bio-icon" height="25px"
               style={{ marginRight: "12px", paddingTop:"1px"}} />
            <span className="bio-text bio">Contact No.: +91 9589859769</span>
            </div>
            <SocialMedia />
          </div>
          <div className="image-content-profile">
            <img
              src={require("./KP_Image.png")}
              alt={prof.name}
              className="profile-image"
            />
          </div>
        </div>
      </div>
    </Fade>
  );
}
