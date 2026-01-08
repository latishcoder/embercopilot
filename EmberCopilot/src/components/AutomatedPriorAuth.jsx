export default function AutomatedPriorAuth() {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Main soft container */}
        <div className="relative bg-[#F2F3FF] rounded-[28px] px-16 py-20 flex items-center justify-between gap-20">
          
          {/* LEFT – Text Content */}
          <div className="max-w-[520px]">
            <h3 className="text-[28px] font-semibold mb-4 text-black">
              Automated Prior Authorizations & Denial Appeals
            </h3>

            <p className="text-gray-700 text-[16px] leading-relaxed">
              Automatically check if prior authorization is required and generate
              the necessary documentation in real time.
            </p>
          </div>

          {/* RIGHT – Appeal Letter Card */}
          <div className="relative w-[420px]">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/avatar.jpg"
                  alt="user"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <h4 className="text-[22px] font-semibold">
                  Appeal Letter
                </h4>
              </div>

              {/* Claim ID */}
              <div className="bg-indigo-400/80 text-white px-6 py-3 rounded-full text-[16px] font-medium mb-8">
                Claim ID: 230720X
              </div>

              {/* Placeholder content */}
              <div className="space-y-6">
                <div className="h-12 bg-gray-100 rounded-full" />
                <div className="h-12 bg-gray-100 rounded-full" />
              </div>
            </div>

            {/* Soft right fade */}
            <div className="absolute top-0 right-[-60px] w-[120px] h-full bg-gradient-to-l from-[#F2F3FF] to-transparent rounded-r-[28px]" />
          </div>

        </div>
      </div>
    </section>
  );
}
