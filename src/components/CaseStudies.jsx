import { Link } from "react-router-dom";

const caseStudies = [
  {
    slug: "domain-sales-cold-email",
    title: "Domain Sales via Cold Email",
    type: "Real Project",
    goal: "Sell premium geo-domains via cold email",
  },
  {
    slug: "saas-onboarding",
    title: "SaaS User Onboarding Campaign",
    type: "Concept Project",
    goal: "Improve trial-to-paid conversion",
  },
  {
    slug: "b2b-agency-leads",
    title: "B2B Agency Lead Generation",
    type: "Concept Project",
    goal: "Book discovery calls via cold outreach",
  },
];

const CaseStudies = () => {
  return (
    <section
      id="case-studies"
      className="bg-gray-100 py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Case Studies
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <div
              key={study.slug}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <span
                className={`inline-block mb-4 text-xs font-semibold px-3 py-1 rounded-full ${
                  study.type === "Real Project"
                    ? "bg-green-100 text-green-700"
                    : "bg-indigo-100 text-indigo-700"
                }`}
              >
                {study.type}
              </span>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {study.title}
              </h3>

              <p className="text-sm text-gray-600 mb-6">
                <span className="font-medium text-gray-800">Goal:</span>{" "}
                {study.goal}
              </p>

              <Link
                to={`/case-studies/${study.slug}`}
                className="text-blue-600 font-medium text-sm hover:underline"
              >
                View Case Study →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
