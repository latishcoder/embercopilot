export default function Hero() {
  return (
    <section className="bg-[#FFF9F2]">
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          AI RCM
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
          Onboard in 3 Days · Cut Denials by 55% · Get the Right Payment
        </p>

        {/* CTA */}
        <div className="mt-8">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-full text-lg hover:bg-orange-600">
            Schedule a Demo
          </button>
        </div>

        {/* Image / Illustration */}
        <div className="mt-16">
          <div className="w-full h-[300px] md:h-[400px] bg-gradient-to-br from-purple-200 via-orange-100 to-blue-200 rounded-2xl flex items-center justify-center">
            <span className="text-purple-700 font-medium">
              Ingest payer policies and guidelines
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
