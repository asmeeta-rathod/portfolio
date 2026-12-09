import React from "react";
import profile from "../assets/profile.jpeg";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <img src={profile} alt="Asmeeta" className="hero-img" />
      <h1>Asmeeta Mistri</h1>
      {/* <h2>Mobile Application Developer | 3+ Years Experience</h2>
      <p>Melbourne, Australia</p>
      <p>
        Building scalable iOS & Android apps with focus on performance,
        reliability, and clean architecture.
      </p> */}
      <h2>Business & Data Analyst</h2>
      <p>Based in Melbourne, Australia</p>
      <br></br>
      <p>
        I'm a Data Analyst at DHL Supply Chain with 18+ months of experience in
        operational reporting, and a Master of Information Systems graduate. I
        use SQL, Power BI and Excel to turn raw data into dashboards and reports
        that teams use to make decisions and improve their processes.
      </p>
    </section>
  );
};

export default Hero;
