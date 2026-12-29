const label = "color:#8F70B3;font-weight:600;line-height:1.8";
const text = "color:inherit;line-height:1.8";

console.log(
  [
    // The line break goes after %c so the banner background doesn't wrap.
    "%cMade by Bullseye Technology%c\nWeb design and development company in Dubai",
    "",
    "%cWebsite   %chttps://www.bullseyegcc.com/",
    "%cEmail     %cinfo@bullseyegcc.com",
    "%cPhone     %c+971 50 246 8972",
    "%cLinkedIn  %chttps://www.linkedin.com/company/bullseye-technology",
  ].join("\n"),
  "background:linear-gradient(90deg,#E55D4D,#DC5274,#8F70B3);color:#fff;font-size:20px;font-weight:700;padding:10px 18px;border-radius:6px",
  "color:inherit;font-size:13px;line-height:2.4",
  ...Array.from({ length: 4 }, () => [label, text]).flat(),
);
