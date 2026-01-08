export default function ChargeCapture() {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Soft background container */}
        <div className="relative bg-[#F2F3FF] rounded-[28px] px-16 py-20 flex items-center justify-between gap-20">
          
          {/* LEFT – Text */}
          <div className="max-w-[520px]">
            <h3 className="text-[28px] font-semibold mb-4 text-black">
              Accurate, Compliant Charge Capture
            </h3>

            <p className="text-gray-700 text-[16px] leading-relaxed">
              Get automated charge capture recommendations to ensure accurate
              coding and payments.
            </p>
          </div>

          {/* RIGHT – Visual + Metrics */}
          <div className="relative w-[520px] h-[320px]">
            
            {/* Faded card behind */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[260px] h-[360px] bg-white rounded-2xl shadow-xl opacity-60" />

            {/* Metric pills */}
            <div className="absolute top-6 left-0 space-y-6">
              
              <Metric
                value="25%"
                label="Prior Authorizations"
              />
              
              <Metric
                value="18%"
                label="Improved Appeal Success"
              />
              
              <Metric
                value="13%"
                label="Underpayments Detected"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

/* Metric Pill Component */
function Metric({ value, label }) {
  return (
    <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-lg">
      <span className="text-indigo-500 font-semibold text-[20px] flex items-center gap-1">
        {value}
        <span className="text-[18px]">↑</span>
      </span>
      <span className="text-[16px] font-medium text-gray-900">
        {label}
      </span>
    </div>
  );
}
