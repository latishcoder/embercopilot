export default function EHRIntegrations() {
  return (
    <section className="w-full">
      {/* Top Orange Line */}
      <div className="h-[6px] bg-[#FFA31A]" />

      {/* Content */}
      <div className="bg-[#F7F5F4]">
        <div className="max-w-[1400px] mx-auto px-10 py-12">
          
          {/* Heading */}
          <p className="text-[14px] tracking-[0.18em] uppercase text-black mb-10">
            Works with EHRs & Telehealth
          </p>

          {/* Logos */}
          <div className="flex items-center justify-between">
            {logos.map((logo, i) => (
              <img
                key={i}
                src={logo.src}
                alt={logo.alt}
                className="h-[32px] object-contain grayscale opacity-70"
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

const logos = [
  { src: "/logos/athenahealth.svg", alt: "athenahealth" },
  { src: "/logos/modmed.svg", alt: "ModMed" },
  { src: "/logos/epic.svg", alt: "Epic" },
  { src: "/logos/hst.svg", alt: "HST Pathways" },
  { src: "/logos/eclinicalworks.svg", alt: "eClinicalWorks" },
  { src: "/logos/oracle-cerner.svg", alt: "Oracle Cerner" },
  { src: "/logos/nextech.svg", alt: "Nextech" },
];
