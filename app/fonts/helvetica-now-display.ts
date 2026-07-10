import localFont from "next/font/local";

const helveticaNowDisplay = localFont({
  src: [
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Hairline.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-HairlineI.woff2",
      weight: "100",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Thin.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ThinIta.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtLt.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtLtIta.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-LightIta.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-RegIta.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-MedIta.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-BoldIta.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtBdIta.woff2",
      weight: "800",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-BlackIta.woff2",
      weight: "900",
      style: "italic",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtBlk.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "./helvetica-now-display/HelveticaNowDisplay-ExtBlkIta.woff2",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-helvetica-now-display",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export default helveticaNowDisplay;
