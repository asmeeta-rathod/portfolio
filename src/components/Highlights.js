import React from "react";

const Highlights = () => {
  //   const items = [
  //     "3+ years React Native experience",
  //     "4+ production mobile apps delivered",
  //     "25–40% performance improvements",
  //     "95%+ crash-free app stability",
  //     "App Store & Play Store releases",
  //   ];

  const items = [
    "Data Analyst at DHL Supply Chain (Jan 2026 – present)",
    "Moved DHL order recording from paper to Excel, cutting the task from about 2 hours to about 5 minutes",
    "11 recurring operational reports delivered to senior leadership and managers at Builders Academy Australia",
    "SQL, Power BI, Power Query, DAX and Advanced Excel",
    "Data validation, reconciliation and quality checks",
    "Master of Information Systems, CQUniversity",
    "Full work rights in Australia",
  ];

  return (
    <section id="highlights" className="highlights">
      {items.map((item, i) => (
        <div key={i} className="highlight-card">
          ✔ {item}
        </div>
      ))}
    </section>
  );
};

export default Highlights;
