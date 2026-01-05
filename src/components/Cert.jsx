const Cert = () => {
  return (
    <section id="cert" className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Certifications
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          <CertCard
            title="Email Marketing Certification"
            issuer="HubSpot Academy"
            image="/email-market-cert.png"
            link="https://app-eu1.hubspot.com/academy/achievements/9mm00jzk/en/1/ogili-kingsley/email-marketing"
          />

          <CertCard
            title="Email Marketing Software Certification"
            issuer="HubSpot Academy"
            image="/email-software-cert.png"
            link="https://app-eu1.hubspot.com/academy/achievements/90xd45m4/en/1/ogili-kingsley/email-marketing-software"
          />
        </div>
      </div>
    </section>
  );
};

const CertCard = ({ title, issuer, image, link }) => (
  <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
    <img
      src={image}
      alt={title}
      className="w-full h-40 object-contain mb-6"
    />

    <h3 className="font-semibold text-gray-900 mb-1">
      {title}
    </h3>

    <p className="text-sm text-gray-600 mb-2">
      {issuer}
    </p>

    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline mb-2"
    >
      View Certificate →
    </a>

    {/* Verified micro-text */}
    <p className="text-xs text-gray-500 flex items-center gap-1">
      <span aria-hidden="true">✔</span>
      Verified by HubSpot
    </p>
  </div>
);

export default Cert;
