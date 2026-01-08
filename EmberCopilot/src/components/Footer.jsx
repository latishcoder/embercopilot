export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 py-24">
        
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 items-start">
          
          {/* LEFT – LOGO + COMPLIANCE */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <img
                src="/logos/ember-logo.svg"
                alt="Ember"
                className="h-8"
              />
              <span className="text-[28px] font-medium text-indigo-500">
                Ember
              </span>
            </div>

            {/* Compliance Badges */}
            <div className="flex items-center gap-8">
              <img
                src="/logos/aicpa-soc.png"
                alt="AICPA SOC"
                className="h-14 object-contain"
              />
              <img
                src="/logos/hipaa.png"
                alt="HIPAA Compliant"
                className="h-14 object-contain"
              />
            </div>
          </div>

          {/* PLATFORM */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-6">
              PLATFORM
            </h4>
            <ul className="space-y-4 text-[14px] text-gray-700">
              <li>Revenue Cycle</li>
              <li>Denial Prevention</li>
              <li>Coding Audits</li>
              <li>Prior Authorization</li>
              <li>AI Agents</li>
              <li>Payer Portal</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-6">
              SUPPORT
            </h4>
            <ul className="space-y-4 text-[14px] text-gray-700">
              <li>Help Center</li>
              <li>Trust Center</li>
              <li>Status Page</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-[14px] font-semibold tracking-wide mb-6">
              COMPANY
            </h4>
            <ul className="space-y-4 text-[14px] text-gray-700">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-8 text-[14px] text-gray-600">
          
          {/* Copyright */}
          <span>© Copyright 2025, Ember AI</span>

          {/* Email */}
          <span className="tracking-wide">
            SUPPORT@EMBERCOPILOT.AI
          </span>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <img src="/icons/linkedin.svg" alt="LinkedIn" className="h-5" />
            <img src="/icons/x.svg" alt="X" className="h-5" />
            <img src="/icons/youtube.svg" alt="YouTube" className="h-5" />
          </div>

        </div>
      </div>
    </footer>
  );
}
