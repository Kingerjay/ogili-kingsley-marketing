const Hero = () => {
  return (
    <section className="bg-gray-100 pt-40 py-24 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
          Ogili Kingsley Ikenna
        </h1>

        <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-4">
          Email Marketing & Cold Outreach Specialist
        </h2>

        <p className="text-lg text-gray-700 mb-2">
          B2B Cold Email • Deliverability • Campaign Strategy
        </p>

        <p className="text-base text-gray-500 mb-10">
          4+ years of hands-on outbound email experience driving replies and revenue.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <a
            href="#case-studies"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            View Case Studies
          </a>

          <a
            href="/Ogili_Kingsley_Ikenna_Email_Marketing_CV.docx"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-blue-600 px-6 py-3 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            Download CV
          </a>
        </div>

        {/* Centered LinkedIn */}
        <div className="flex justify-center">
          <a
            href="https://www.linkedin.com/in/ogili-kingsley"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-600 hover:text-blue-600 transition"
          >
            View LinkedIn Profile →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
