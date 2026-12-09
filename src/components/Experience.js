import React from "react";

const Experience = () => {
  //   const data = [
  //     {
  //       role: "Independent Mobile Developer (React Native)",
  //       company: "Self-employed",
  //       location: "Melbourne, VIC",
  //       duration: "Nov 2025 – Present",
  //       details: [
  //         "Building and maintaining React Native applications using TypeScript and Expo",
  //         "Implemented authentication flows and REST API integrations",
  //         "Developed reusable UI components for scalable architecture",
  //         "Optimised app performance improving load time and responsiveness",
  //         "Followed Git workflows, code reviews, and release best practices",
  //       ],
  //     },
  //     {
  //       role: "Console Operator (Part Time)",
  //       company: "BP",
  //       location: "Truganina, VIC",
  //       duration: "Feb 2024 – Feb 2026",
  //       details: [
  //         "Provided customer service in a high-volume retail environment",
  //         "Handled POS transactions and maintained cash accuracy",
  //         "Ensured safety procedures and monitored site operations",
  //         "Balanced work with postgraduate studies and career development",
  //       ],
  //     },
  //     {
  //       role: "Mobile Application Developer",
  //       company: "Builders Academy Australia",
  //       location: "Melbourne, VIC",
  //       duration: "Mar 2025 – Nov 2025",
  //       details: [
  //         "Delivered production React Native features across iOS & Android platforms",
  //         "Improved app stability achieving ~95%+ crash-free sessions",
  //         "Managed TestFlight and Google Play Store release cycles",
  //         "Integrated REST APIs and Firebase for real-time functionality",
  //         "Collaborated with backend, design, and product teams",
  //         "Optimised performance through component refactoring and testing improvements",
  //       ],
  //     },
  //     {
  //       role: "React Native Developer",
  //       company: "WebMob Technologies",
  //       location: "Gujarat, India",
  //       duration: "Jul 2021 – Sep 2023",
  //       details: [
  //         "Built and deployed 2+ production mobile applications",
  //         "Improved performance by 25–40% through optimisation techniques",
  //         "Implemented Redux for scalable state management",
  //         "Integrated Firebase services including Auth, and notifications",
  //         "Worked closely with backend and design teams for feature delivery",
  //         "Delivered responsive UI using reusable components and layouts",
  //       ],
  //     },
  //     {
  //       role: "Software Developer Intern",
  //       company: "WebMob Technologies",
  //       location: "Gujarat, India",
  //       duration: "Jan 2021 – Jun 2021",
  //       details: [
  //         "Supported development team in building and testing mobile applications using React Native",
  //         "Learned modern mobile development workflows including Git version control and collaborative development",
  //         "Assisted with API integration and data flow management within mobile applications",
  //         "Participated in internal code reviews and development discussions",
  //         "Gained practical experience working in a professional Agile development environment",
  //       ],
  //     },
  //   ];

  const data = [
    {
      role: "Data Analyst",
      company: "DHL Supply Chain",
      location: "Melbourne, VIC",
      duration: "Jan 2026 – Present",
      details: [
        "Moved order recording from paper to a structured Excel file, cutting the task from about 2 hours to about 5 minutes.",
        "Build and maintain 3 Power BI reports, refreshed daily, that track operational KPIs such as order accuracy, dispatch performance and inventory levels, giving team leaders and managers one up-to-date view for day-to-day decisions.",
        "Reconcile reports of around 500 records each across multiple systems using SQL and Power Query, typically finding about 5 missing records, duplicates or discrepancies per report and working with data owners to correct them at source.",
        "Create DAX measures for percentages, performance comparisons and period-over-period trends, reducing manual Excel calculations and giving stakeholders clearer, faster visibility of performance.",
        "Analyze historical and current data to find trends and anomalies, and present findings to stakeholders with recommendations for process improvements.",
      ],
    },
    {
      role: "Junior Business and Data Analyst",
      company: "Builders Academy Australia",
      location: "Melbourne, VIC",
      duration: "Mar 2025 – Nov 2025",
      details: [
        "Produced 11 recurring operational reports using SQL, Excel and Pivot Tables (5 daily, 3 weekly every Monday and 3 monthly at the start of each month), covering registrations, enrollments, orientations, transfers and re-engagement activity.",
        "Delivered reports and insights to senior leadership, managers and teams across the organization, including the data and admissions teams.",
        "Validated and cleansed business data, checking for errors, duplicates and inconsistencies to keep reports accurate and reliable.",
        "Gathered reporting requirements from stakeholders, documented reporting processes and contributed to more consistent reporting workflows.",
      ],
    },
    {
      role: "Console Operator (Part Time)",
      company: "BP",
      location: "Truganina, VIC",
      duration: "Feb 2024 – Feb 2026",
      details: [
        "Processed transactions, cash handling and shift reporting accurately in a high-volume retail environment.",
        "Maintained attention to detail and service quality while balancing work with postgraduate studies.",
      ],
    },
    {
      role: "React Native Developer",
      company: "WebMob Technologies",
      location: "Gujarat, India",
      duration: "Jan 2021 – Sep 2023",
      details: [
        "Built and maintained cross-platform iOS and Android apps in React Native, integrating REST APIs and backend systems for data exchange.",
        "Translated business requirements into technical solutions and resolved defects through testing, debugging and production support in an Agile team.",
        "Improved app performance through optimization and testing.",
      ],
    },

    {
      role: "Software Developer Intern",
      company: "WebMob Technologies",
      location: "Gujarat, India",
      duration: "Jan 2021 – Jun 2021",
      details: [
        "Assisted with application development, testing, debugging and API integration, using Git and supporting Agile processes and documentation.",
      ],
    },
  ];

  return (
    <section id="experience">
      <h2 className="title">Experience</h2>

      {data.map((exp, i) => (
        <div key={i} className="exp-card">
          <h3>{exp.role}</h3>
          <p>
            <strong>{exp.company}</strong> | {exp.location}
          </p>
          <span>{exp.duration}</span>

          <div className="exp-points">
            {exp.details.map((d, j) => (
              <div key={j} className="exp-point">
                {d}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Experience;
