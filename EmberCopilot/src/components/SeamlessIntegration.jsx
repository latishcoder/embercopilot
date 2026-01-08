export default function SeamlessIntegration() {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Soft container */}
        <div className="relative bg-[#F2F3FF] rounded-[28px] px-16 py-20 flex items-center gap-24">
          
          {/* LEFT – Stacked Cards */}
          <div className="relative w-[420px] shrink-0">
            
            {/* Back card */}
            <div className="absolute top-6 left-6 w-full h-full bg-white rounded-2xl shadow-md" />

            {/* Middle card */}
            <div className="absolute top-3 left-3 w-full h-full bg-white rounded-2xl shadow-lg" />

            {/* Front card */}
            <div className="relative bg-white rounded-2xl shadow-xl p-8">
              
              {/* Eligibility Check */}
              <div className="mb-10">
                <h4 className="flex items-center gap-2 text-[20px] font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  Eligibility Check
                </h4>

                <div className="space-y-4">
                  <div className="h-10 bg-gray-100 rounded-full" />
                  <div className="h-20 bg-gray-100 rounded-xl" />
                </div>
              </div>

              {/* Consultation Note */}
              <div>
                <h4 className="flex items-center gap-2 text-[20px] font-semibold mb-4">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  Consultation Note
                </h4>

                <div className="space-y-4">
                  <div className="h-10 bg-gray-100 rounded-full" />
                  <div className="h-20 bg-gray-100 rounded-xl" />
                </div>
              </div>
            </div>

            {/* Loop Arrow */}
            <div className="absolute -top-10 right-6">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6366F1"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 1l4 4-4 4" />
                <path d="M21 5H9a4 4 0 0 0-4 4v1" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M3 19h12a4 4 0 0 0 4-4v-1" />
              </svg>
            </div>
          </div>

          {/* RIGHT – Text Content */}
          <div className="max-w-[520px]">
            <h3 className="text-[28px] font-semibold mb-4">
              Seamless EHR/PMS Integration
            </h3>

            <p className="text-gray-700 text-[16px] leading-relaxed">
              Sync with EHR/PMS and verify insurance instantly to prevent billing
              delays and streamline workflows.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
