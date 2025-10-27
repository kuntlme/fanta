import React from "react";

const Hero = () => {
  return (
    <div className="px-2 py-20 flex flex-col items-center">
      <div className="border py-1 px-2 text-neutral-800 text-xs font-medium rounded-full border-neutral-200 bg-neutral-100 flex items-center gap-1">
        <span>We made Finta better and more affordable</span>
        <svg width="16" height="16" fill="none">
          <path
            stroke="#1E1F25"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-opacity=".5"
            stroke-width="1.25"
            d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
          ></path>
        </svg>
      </div>
      <h1 className="text-5xl max-w-xl text-center font-semibold pt-16">
        Magically simplifyaccounting and taxes
      </h1>
      <p className="text-neutral-600 text-sm max-w-md text-center pt-5">
        Automated bookkeeping, effortless tax filing, real‑time insights. Set up
        in 10 mins. Back to building by 1:53pm.
      </p>
      <div className="flex items-center gap-2 mt-8">
        <button className="bg-[#2579F4] px-4 py-2 rounded-lg text-white shadow-lg text-shadow-md text-sm font-bold tracking-wide">
          Get Started
        </button>

        <button className="px-4 py-2 rounded-lg text-neutral-600 text-sm font-bold tracking-wide">
          Pricing &rarr;
        </button>
      </div>
    </div>
  );
};

export default Hero;
