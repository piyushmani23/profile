import HeroImg from "@/assets/images/hero.png";
// import OlovaLogo from "@/assets/images/olova.png";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32  text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            Software Engineer & AI Automation Specialist

          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="payments illustration"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            <div className="relative space-y-4">
              <p className="text-white">
                I am a results-driven Software Developer specializing in React.js development, WordPress solutions, SEO optimization, AI automation systems, and AWS server management. I build high-performance, scalable, and user-centric web applications that enhance engagement and support business growth.{" "}
                <span className="font-bold text-white">
                  I also handle cloud deployment, server configuration, and application hosting on AWS.
                </span>
              </p>
              <p className="text-white">
                With strong expertise in frontend development, website optimization, and search engine performance strategies, I help brands improve visibility, speed, and conversion rates. I continuously learn emerging technologies, including AI-powered automation tools, to deliver innovative and future-ready digital solutions.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I am a lifelong learner and innovator, passionate about contributing meaningful ideas and practical tools to the developer community. I focus on building modern JavaScript solutions that simplify development and empower developers to create scalable, high-performance applications with confidence.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      PIYUSH M
                    </cite>
                    <div className="flex items-center gap-2">
                      {/* <img
                        className="h-5 w-fit"
                        // src={OlovaLogo}
                        // alt="Olova Logo"
                        // height="20"
                        // width="auto"
                      /> */}
                      <span className="text-white">Software Engineer & <br></br>AI Automation Specialist</span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
