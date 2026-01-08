export default function AsSeenInAndSpecialties() {
  return (
    <section className="w-full bg-white">
      
      {/* AS SEEN IN */}
      <div className="max-w-[1400px] mx-auto px-6 pt-24 pb-20 text-center">
        <h2 className="text-[32px] font-medium mb-16">
          As Seen In
        </h2>

        {/* LOGO ROW – LOCKED WIDTH */}
        <div className="max-w-[1100px] mx-auto flex items-center justify-between">
          {mediaLogos.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.alt}
              className="object-contain grayscale opacity-80"
              style={{ height: logo.height }}
            />
          ))}
        </div>
      </div>

      {/* BUILT FOR EVERY SPECIALTY */}
      <div className="bg-[#F7F5F4]">
        <div className="max-w-[1400px] mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-20">
          
          {/* LEFT CONTENT */}
          <div className="max-w-[520px]">
            <h3 className="text-[40px] font-medium mb-6">
              Built for Every Specialty
            </h3>

            <p className="text-[18px] text-gray-700 leading-relaxed">
              Whether you&apos;re in hospital medicine, urgent care,
              cardiology, or primary care, our AI is designed to
              work the way you do.
            </p>
          </div>

          {/* RIGHT LIST */}
          <div className="grid grid-cols-3 gap-x-16 gap-y-4 text-[14px] tracking-wide uppercase text-gray-900">
            
            <ul className="space-y-3">
              <li>Allergy/Immunology</li>
              <li>Cardiology</li>
              <li>Dermatology</li>
              <li>Endocrinology</li>
              <li>Gastroenterology</li>
              <li>Geriatrics</li>
              <li>Hand Surgery</li>
              <li>Hematology/Oncology</li>
              <li>Nephrology</li>
            </ul>

            <ul className="space-y-3">
              <li>Neurology</li>
              <li>Obstetrics</li>
              <li>Gynecology</li>
              <li>Ophthalmology</li>
              <li>Orthopedics</li>
              <li>Otolaryngology/ENT</li>
              <li>Pain Management</li>
              <li>Plastic Surgery</li>
              <li>Pediatrics</li>
            </ul>

            <ul className="space-y-3">
              <li>Podiatry</li>
              <li>Primary Care</li>
              <li>Psychiatry</li>
              <li>Pulmonary</li>
              <li>Spine</li>
              <li>Rheumatology</li>
              <li>Urology</li>
              <li>Internal Medicine</li>
              <li>And More</li>
            </ul>

          </div>
        </div>
      </div>
    </section>
  );
}

/* 🔒 LOGOS — EXACT ORDER + SIZE (DO NOT CHANGE) */
const mediaLogos = [
  { src: "/logos/fortune.svg", alt: "Fortune", height: "34px" },
  { src: "/logos/axios.svg", alt: "Axios", height: "26px" },
  { src: "/logos/fierce.svg", alt: "Fierce Healthcare", height: "36px" },
  { src: "/logos/hit-consultant.svg", alt: "HIT Consultant", height: "32px" },
  { src: "/logos/finsmes.svg", alt: "Finsmes", height: "26px" },
];
