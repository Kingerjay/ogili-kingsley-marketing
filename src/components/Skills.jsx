const skills = [
    "Cold Email Outreach",
    "B2B Lead Generation",
    "Email Deliverability (SPF, DKIM, DMARC)",
    "Email Copywriting",
    "Segmentation & Personalization",
    "Campaign Analytics",
    "HubSpot",
    "Mailchimp",
    "Instantly.ai",
    "GMass",
  ];
  
  const Skills = () => {
    return (
      <section className="bg-white py-18 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Skills & Tools
          </h2>
  
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default Skills;
  