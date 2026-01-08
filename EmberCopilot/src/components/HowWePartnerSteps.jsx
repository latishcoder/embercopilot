export default function HowWePartnerSteps() {
  return (
    <section className="w-full bg-white py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* CARD 1 */}
          <div className="border border-indigo-400 rounded-2xl px-10 py-14 text-center">
            <img
              src="/illustrations/pilot.png"
              alt="Pilot"
              className="mx-auto h-[120px] mb-10 object-contain"
            />

            <h3 className="text-[28px] font-medium mb-6">
              Pilot
            </h3>

            <p className="text-[16px] leading-relaxed text-gray-800">
              We start by signing an NDA and BAA, selecting a high-impact
              use case, and launching a copilot to demonstrate ROI
              within days.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="border border-indigo-400 rounded-2xl px-10 py-14 text-center">
            <img
              src="/illustrations/rollout.png"
              alt="Roll Out"
              className="mx-auto h-[120px] mb-10 object-contain"
            />

            <h3 className="text-[28px] font-medium mb-6">
              Roll Out
            </h3>

            <p className="text-[16px] leading-relaxed text-gray-800">
              Once the pilot proves its value, we embed it into your
              workflow, integrating with your existing systems to
              make it part of daily operations.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="border border-indigo-400 rounded-2xl px-10 py-14 text-center">
            <img
              src="/illustrations/scale.png"
              alt="Scale"
              className="mx-auto h-[120px] mb-10 object-contain"
            />

            <h3 className="text-[28px] font-medium mb-6">
              Scale
            </h3>

            <p className="text-[16px] leading-relaxed text-gray-800">
              After go-live, we extend the same AI-driven approach to
              new use cases and departments. Each copilot builds on
              the last, compounding automation gains while maintaining
              full HIPAA, SOC 2, and HITRUST compliance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
