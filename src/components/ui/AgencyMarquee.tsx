export function AgencyMarquee() {
  const AGENCIES = [
    { name: "U.S. Department of Veterans Affairs", abbr: "VA" },
    { name: "Treasury OCIO", abbr: "TREASURY" },
    { name: "Department of Defense CDAO", abbr: "DoD/CDAO" },
    { name: "HHS / GrantSolutions", abbr: "HHS" },
    { name: "IRS", abbr: "IRS" },
    { name: "GSA", abbr: "GSA" },
    { name: "OCC", abbr: "OCC" },
    { name: "Johns Hopkins University", abbr: "JHU" },
  ];

  return (
    <div className="border-y border-white/[0.06] py-6 overflow-hidden relative">
      <div className="flex animate-marquee gap-16 whitespace-nowrap px-16">
        {[...AGENCIES, ...AGENCIES, ...AGENCIES].map((agency, i) => (
          <span key={i} className="flex-shrink-0 font-mono text-sm font-semibold tracking-widest 
            text-white/20 hover:text-white/60 transition-colors cursor-default uppercase">
            {agency.abbr}
          </span>
        ))}
      </div>
    </div>
  );
}
