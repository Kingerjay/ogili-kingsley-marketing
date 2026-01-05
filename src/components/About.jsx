const About = () => {
    return (
      <section id="about" className="bg-gray-50 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12">
            
            {/* Text Content */}
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                About Me
              </h2>
  
              <p className="text-gray-700 leading-relaxed mb-6">
                I’m an Email Marketing and Cold Outreach Specialist with over 4
                years of hands-on experience using outbound email to generate leads
                and revenue. My background includes building targeted prospect
                lists, writing high-conversion cold email copy, and managing
                deliverability best practices across multiple domains.
              </p>
  
              <p className="text-gray-700 leading-relaxed mb-6">
                I’ve generated over{" "}
                <span className="font-semibold">$50,000</span> in revenue selling
                digital products through email-driven outreach and have worked
                extensively with tools like HubSpot, Mailchimp, Instantly, and
                GMass.
              </p>
  
              <p className="text-gray-700 leading-relaxed">
                With a frontend development background, I also design and code
                custom HTML emails and campaign assets, allowing me to bridge
                strategy and execution seamlessly.
              </p>
            </div>
  
            {/* Image */}
            <div className="md:w-1/2 flex justify-center">
              <img
                src="/ogili.jpg"
                alt="Ogili Kingsley Ikenna"
                className="w-48 h-48 md:w-82 md:h-82 object-cover rounded-full shadow-sm"
              />
            </div>
  
          </div>
        </div>
      </section>
    );
  };
  
  export default About;
  