import sample1 from "/src/assets/rocket.png";
import sample2 from "/src/assets/goal.png";
import sample3 from "/src/assets/light.png";

const UniformSolutions = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
      
      {/* TOP SMALL TITLE */}
      <h3 
        className="text-center text-sm font-semibold text-[#2563eb] tracking-widest uppercase mb-3"
        data-aos="fade-down"
      >
        Bulk Apparel Procurement
      </h3>

      {/* MAIN HEADING */}
      <h2 
        className="text-center text-2xl md:text-4xl font-extrabold text-black font-poppins mb-12 max-w-3xl mx-auto"
        data-aos="fade-down"
        data-aos-delay="150"
      >
        Bulk Bridge’s Approach to{" "}
        <span
          className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb]
          to-[#c9a759] font-poppins"
        >
          Scalable, Consistent, and Branded
        </span>{" "}
        Uniform Supply
      </h2>

      {/* 3-COLUMN WRAPPER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-20 place-items-center">

        {/* LEFT CARD */}
        <div 
          className="relative bg-[#F7CDBA] p-8 pt-16 w-full max-w-sm text-center border border-gray-200"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <img 
            src={sample1}
            alt="Manufacturing Network"
            className="absolute -top-14 left-1/2 -translate-x-1/2 w-24 h-24 object-contain"
          />

          <h3 className="text-xl font-bold mb-3 text-black font-poppins">
            Verified Manufacturing Network
          </h3>

          <p className="text-gray-700 leading-relaxed text-sm font-inter mb-10">
            Bulk Bridge works with a curated network of apparel manufacturers
            capable of handling large-volume production with consistent quality,
            repeatability, and compliance.
          </p>
        </div>

        {/* CENTER CARD */}
        <div 
          className="relative bg-[#073597] p-8 pt-30 w-full max-w-sm text-center border border-gray-200 text-white"
          data-aos="fade-up"
          data-aos-delay="250"
        >
          <img 
            src={sample2}
            alt="Institutional Apparel"
            className="absolute -top-18 left-1/2 -translate-x-1/2 w-38 h-38 object-contain"
          />

          <h3 className="text-xl font-bold mb-4 font-poppins">
            Corporate & Institutional Apparel
          </h3>

          <p className="leading-relaxed text-sm font-inter mb-10">
            We support bulk sourcing of corporate uniforms, institutional wear,
            workwear, and branded apparel — structured for procurement teams,
            HR departments, and admin heads.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div 
          className="relative bg-[#F7CDBA] p-8 pt-16 w-full max-w-sm text-center border border-gray-200"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <img 
            src={sample3}
            alt="Production Flow"
            className="absolute -top-14 left-1/2 -translate-x-1/2 w-24 h-24 object-contain"
          />

          <h3 className="text-xl font-bold mb-3 text-black font-poppins">
            Specification to Delivery
          </h3>

          <p className="text-gray-700 leading-relaxed text-sm font-inter mb-10">
            Orders are executed based on approved specifications covering
            fabric, sizing, branding placement, and quantities — ensuring
            accuracy from production through final delivery.
          </p>
        </div>

      </div>
    </section>
  );
};

export default UniformSolutions;
