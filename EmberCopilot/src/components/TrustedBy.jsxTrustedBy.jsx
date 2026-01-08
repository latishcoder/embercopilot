export default function TrustedBy() {
  return (
    <section className="w-full bg-white">
      {/* Top Section */}
      <div className="max-w-[1400px] mx-auto px-6 pt-28 pb-24 text-center">
        <h2 className="text-[32px] font-medium text-black mb-20">
          Trusted by Industry Leaders
        </h2>

        {/* Logos Row */}
        <div className="flex items-center justify-center gap-16 opacity-70">
          {topLogos.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              className="h-[38px] object-contain grayscale"
            />
          ))}
        </div>
      </div>

      {/* Bottom Orange Strip */}
      <div className="bg-[#FFA31A]">
        <div className="max-w-[1400px] mx-auto px-6 py-14">
          <p className="text-white text-[14px] tracking-[0.15em] uppercase mb-12">
            Brought to you by leading healthcare technologists from
          </p>

          <div className="flex items-center justify-between">
            {bottomLogos.map((logo, i) => (
              <img
                key={i}
                src={logo.src}
                alt={logo.alt}
                className="h-[42px] object-contain brightness-0 invert"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* LOGO CONFIG (adjusted sizes visually) */
const topLogos = [
  { src: "/logos/va.svg", alt: "VA" },
  { src: "/logos/us-dept.svg", alt: "US Dept" },
  { src: "/logos/ozark.svg", alt: "Ozark" },
  { src: "/logos/financial-district.svg", alt: "Financial District" },
  { src: "/logos/pgi.svg", alt: "PGI" },
  { src: "/logos/ntuh.svg", alt: "NTUH" },
  { src: "/logos/ycombinator.svg", alt: "Y Combinator" },
];

const bottomLogos = [
  { src: "/logos/mit.svg", alt: "MIT" },
  { src: "/logos/harvard.svg", alt: "Harvard" },
  { src: "/logos/nvidia.svg", alt: "NVIDIA" },
  { src: "/logos/ucsf.svg", alt: "UCSF" },
  { src: "/logos/sutter.svg", alt: "Sutter Health" },
  { src: "/logos/google.svg", alt: "Google" },
  { src: "/logos/fitbit.svg", alt: "Fitbit" },
];
