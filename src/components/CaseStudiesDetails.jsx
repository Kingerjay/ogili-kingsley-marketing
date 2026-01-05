import { useParams } from "react-router-dom";

const caseStudyData = {
  "domain-sales-cold-email": {
    title: "Selling Premium Domains via Cold Email (2020–Present)",
    label: "Real Multi-Campaign Experience",
    description:
      "A repeatable cold email system used to sell premium domain names directly to business owners across multiple industries. Campaigns focused on relevance, trust-based copy, and strong deliverability practices, resulting in consistent replies and over $50,000 in cumulative revenue.",

    audience: [
      "Startup founders",
      "Small business owners",
      "Property managers",
      "Agencies & digital brands",
      "Location-based businesses",
    ],

    tools: [
      "Gmail SMTP",
      "Mailchimp",
      "Instantly.ai",
      "GMass",
      "Google Maps",
      "Hunter.io",
      "Snov.io",
      "ContactOut",
    ],

    strategy: [
      "Manual & tool-assisted lead sourcing",
      "Highly relevant prospect targeting",
      "Plain-text and lightweight HTML emails",
      "Soft CTA (conversation-first)",
      "Limited follow-ups (1–2 max)",
      "Ethical cold email & opt-out compliance",
    ],

    metrics: [
      "Average open rate: 35–55%",
      "Reply rate: 8–15%",
      "High-intent positive replies",
      "$50,000+ cumulative revenue generated",
    ],

    proof: [
      {
        image: "/domain-sold-1.png",
        caption: "Domain sale completed via Afternic",
      },
      {
        image: "/domain-sold-2.png",
        caption: "Domain sale completed via Afternic",
      },
      {
        image: "/domain-sold-3.png",
        caption: "Payment received after Domain sale on Dan",
      },
      {
        image: "/domain-sold-4.png",
        caption: "Domain sale completed via Afternic",
      },
      {
        image: "/domain-sold-5.png",
        caption: "Domain transfer via Afternic",
      },
      {
        image: "/domain-sold-6.png",
        caption: "Domain transfer via Afternic",
      },
    ],

    response: [
      {img:"/response-1.jpg"},
      {img:"/response-2.jpg"},
      {img:"/response-3.jpg"},
      {img:"/response-4.jpg"},
      {img:"/response-5.jpg"},
      {img:"/response-6.jpg"},
      {img:"/response-7.jpg"},
      {img:"/response-8.jpg"},
      {img:"/response-9.jpg"},
    ],
  },

  /* ---------------- SAAS ONBOARDING (CONCEPT) ---------------- */

  "saas-onboarding": {
    title: "FlowDesk – SaaS User Onboarding Campaign",
    label: "Concept Project",
    description:
      "Concept onboarding email sequence designed to improve user activation and trial-to-paid conversion for a fictional B2B SaaS product.",

    audience: ["New SaaS trial users", "Startup teams", "Small businesses"],

    tools: ["HubSpot", "Email automation", "HTML email"],

    strategy: [
      "Welcome & expectation setting",
      "Value-driven education",
      "Feature adoption",
      "Social proof",
      "Upgrade CTA",
    ],

    metrics: [
      "Open rate",
      "Click-through rate (CTR)",
      "Feature activation",
      "Trial-to-paid conversion",
    ],

    emails: [
      {
        step: "Email 1 — Welcome & Setup",
        subject: "Welcome to FlowDesk 👋",
        body: `Hi {{FirstName}},

Welcome to FlowDesk — we’re glad to have you.

FlowDesk helps teams manage customer conversations without missing messages.

Your first step:
👉 Connect your inbox and create your first ticket.

If you get stuck, just reply to this email.

– The FlowDesk Team`,
      },
      {
        step: "Email 2 — Core Value",
        subject: "Why teams switch to FlowDesk",
        body: `Hi {{FirstName}},

Most teams lose customers because messages slip through the cracks.

FlowDesk brings all conversations into one place so nothing gets missed.

👉 See how it works

– FlowDesk`,
      },
      {
        step: "Email 3 — Feature Education",
        subject: "A feature you’ll love",
        body: `Hi {{FirstName}},

One feature users love is automatic ticket assignment.

You can enable it in less than 30 seconds:
👉 Enable ticket automation

– FlowDesk`,
      },
      {
        step: "Email 4 — Social Proof",
        subject: "How teams like yours use FlowDesk",
        body: `Hi {{FirstName}},

“FlowDesk helped us respond faster and stay organized.”
— Alex, SaaS Founder

👉 View customer stories

– FlowDesk`,
      },
      {
        step: "Email 5 — Upgrade CTA",
        subject: "Ready to upgrade?",
        body: `Hi {{FirstName}},

Your FlowDesk trial is almost over.

Upgrade now to keep all your conversations organized.
👉 Upgrade your account

– FlowDesk`,
      },
    ],
  },

  /* ---------------- B2B COLD OUTREACH (CONCEPT) ---------------- */

  "b2b-agency-leads": {
    title: "LeadPilot – B2B Cold Outreach Campaign",
    label: "Concept Project",
    description:
      "Concept cold email outreach campaign designed to generate qualified B2B leads and book discovery calls.",

    audience: [
      "Founders",
      "CEOs",
      "Marketing Managers",
      "Heads of Growth",
    ],

    tools: [
      "Instantly.ai",
      "GMass",
      "Google Workspace",
      "Google Maps",
    ],

    strategy: [
      "ICP definition & segmentation",
      "Personalized cold email copy",
      "Multi-step follow-up sequence",
      "Deliverability best practices",
    ],

    metrics: [
      "Open rate",
      "Reply rate",
      "Positive replies",
      "Booked calls",
    ],

    emails: [
      {
        step: "Email 1 — Initial Outreach",
        subject: "Quick question, {{Company}}",
        body: `Hi {{FirstName}},

I came across {{Company}} while researching growing teams in {{Industry}}.

We help B2B companies generate qualified leads through targeted cold email
without hurting deliverability.

Would it make sense to explore this for {{Company}}?

Best,
Ogili`,
      },
      {
        step: "Email 2 — Follow-up",
        subject: "Following up",
        body: `Hi {{FirstName}},

Just following up in case my last message got buried.

We’ve helped similar teams increase replies without sending more emails.

Open to a quick chat?

– Ogili`,
      },
      {
        step: "Email 3 — Credibility",
        subject: "Quick example",
        body: `Hi {{FirstName}},

One example:
A small B2B team improved reply rates by improving targeting and deliverability.

Happy to share how this could apply to {{Company}}.

– Ogili`,
      },
      {
        step: "Email 4 — Breakup",
        subject: "Should I close the loop?",
        body: `Hi {{FirstName}},

I haven’t heard back, so I’ll pause outreach for now.

If outbound lead generation becomes a priority later,
feel free to reach out anytime.

Best,
Ogili`,
      },
    ],
  },
};

const CaseStudiesDetails = () => {
  const { slug } = useParams();
  const data = caseStudyData[slug];

  if (!data) {
    return (
      <div className="py-24 text-center text-gray-600">
        Case study not found.
      </div>
    );
  }

  return (
    <section className="bg-white mt-16 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block mb-4 text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
          {data.label}
        </span>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {data.title}
        </h1>

        <p className="text-gray-700 mb-10">
          {data.description}
        </p>

        <Section title="Audience" items={data.audience} />
        <Section title="Tools Used" items={data.tools} />
        <Section title="Strategy" items={data.strategy} />
        <Section title="Metrics Tracked" items={data.metrics} />

        {data.proof && <ProofGallery proofs={data.proof} />}
        {data.response && <ResponseGallery res={data.response} />}

        {data.emails && (
          <EmailSequence emails={data.emails} />
        )}
      </div>
    </section>
  );
};

const Section = ({ title, items }) => (
  <div className="mb-10">
    <h3 className="text-lg font-semibold text-gray-900 mb-3">
      {title}
    </h3>
    <ul className="list-disc list-inside text-gray-700 space-y-2">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </div>
);

const ProofGallery = ({ proofs }) => (
  <div className="mt-16">
    <h3 className="text-xl font-semibold text-gray-900 mb-6">
      Campaign Proof & Sales Evidence
    </h3>
    <div className="grid sm:grid-cols-2 gap-6">
      {proofs.map((item, index) => (
        <div key={index} className="border rounded-lg p-4">
          <img
            src={item.image}
            alt={item.caption}
            className="rounded-md mb-2"
          />
          <p className="text-sm text-purple-600 font-semibold">
            {item.caption}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const ResponseGallery = ({ res }) => (
  <div className="mt-16">
    <h3 className="text-xl font-semibold text-gray-900 mb-6">
      Email Responses:
    </h3>
    <div className="grid sm:grid-cols-3 gap-6">
      {res.map((item, index) => (
        <div key={index} className="border rounded-lg p-4">
          <img
            src={item.img}
            alt=""
            className="rounded-md mb-2"
          />
        </div>
      ))}
    </div>
  </div>
);

const EmailSequence = ({ emails }) => (
  <div className="mt-16">
    <h3 className="text-xl font-semibold text-gray-900 mb-6">
      Email Sequence
    </h3>
    <div className="space-y-6">
      {emails.map((email, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg p-5 bg-gray-50"
        >
          <p className="text-xs text-gray-500 mb-1">
            {email.step}
          </p>
          <h4 className="font-semibold text-gray-900 mb-2">
            Subject: {email.subject}
          </h4>
          <p className="text-sm text-gray-700 whitespace-pre-line">
            {email.body}
          </p>
        </div>
      ))}
    </div>
  </div>
);

export default CaseStudiesDetails;
