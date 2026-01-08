export default function WhatItAutomates() {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-center text-[36px] font-medium mb-20">
          What it automates?
        </h2>

        {/* Main Container */}
        <div className="relative bg-[#F2F3FF] rounded-[28px] px-14 py-20 flex items-center gap-20">
          
          {/* LEFT – Mock Card */}
          <div className="relative w-[420px] shrink-0">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              
              {/* Header row */}
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-indigo-500 text-white text-sm px-4 py-1 rounded-full">
                  • 041NOJM
                </span>
                <p className="font-medium text-gray-800 truncate">
                  Bypass Left Popliteal Art...
                </p>
              </div>

              {/* Gray placeholders */}
              <div className="space-y-5">
                <div className="h-12 bg-gray-100 rounded-lg" />
                <div className="h-12 bg-gray-100 rounded-lg" />
                <div className="h-12 bg-gray-100 rounded-lg" />
              </div>
            </div>

            {/* Floating tooltip */}
            <div className="absolute right-[-70px] top-[110px] bg-white px-6 py-3 rounded-xl shadow-lg text-sm font-medium">
              Justification
            </div>
          </div>

          {/* RIGHT – Content */}
          <div className="max-w-[520px]">
            <h3 className="text-[28px] font-semibold mb-6">
              Prevent Denials Before They Happen
            </h3>

            <p className="text-gray-700 leading-relaxed text-[16px]">
              No more delayed filing. With automated coding recommendations, payer
              insights, eligibility checks, and claim scrubbing, you can identify
              risks early and reduce costly rework. Ensure faster, more accurate
              payments with proactive compliance and denial prevention.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
