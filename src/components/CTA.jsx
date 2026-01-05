const CTA = () => {
  return (
    <section id="contact" className="bg-gray-900 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Let’s Work Together
        </h2>

        <p className="text-gray-300 mb-8">
          Looking for an Email Marketing Specialist who understands cold outreach,
          deliverability, and campaign execution?
        </p>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 flex-wrap mb-6">
          <a
            href="mailto:Ogilikingsley96@gmail.com"
            className="rounded-md bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            Contact Me
          </a>

          <a
            href="/Ogili_Kingsley_Ikenna_Email_Marketing_CV.docx"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white px-6 py-3 text-white font-medium hover:bg-white hover:text-gray-900 transition"
          >
            Download CV
          </a>
        </div>

        {/* LinkedIn Icon */}
        <div className="flex justify-center mb-16">
          <a
            href="https://www.linkedin.com/in/ogili-kingsley"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11.75 20h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.25 12.268h-3v-5.604c0-1.337-.027-3.058-1.864-3.058-1.864 0-2.15 1.455-2.15 2.958v5.704h-3v-11h2.881v1.507h.041c.401-.76 1.379-1.561 2.841-1.561 3.037 0 3.6 2 3.6 4.601v6.456z" />
            </svg>
          </a>
        </div>

        <p className="text-white">
          Ogili Kingsley © 2026 | Privacy Policy | Terms and Conditions
        </p>
      </div>
    </section>
  );
};

export default CTA;
