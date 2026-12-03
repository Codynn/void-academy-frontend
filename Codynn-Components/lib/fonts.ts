import { Poppins, Syne, Jost, Mitr, Waterfall } from "next/font/google";
import localFont from "next/font/local";

const normal_poppins = Poppins({ subsets: ["latin"], weight: "500" });
const thin_poppins = Poppins({ subsets: ["latin"], weight: "400" });

const semi_poppins = Poppins({ subsets: ["latin"], weight: "600" });
const bold_poppins = Poppins({ subsets: ["latin"], weight: "700" });

const syne = Syne({ subsets: ["latin"], weight: ["400", "700"] });
const jost = Jost({ subsets: ["latin"], weight: "500" });
const mitr = Mitr({ subsets: ["latin"], weight: "400" });
const waterfall = Waterfall({ subsets: ["latin"], weight: "400" });

// Poppins with every weight the shared course card needs.
const poppins_all = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

// SF Pro faces used by the shared course card (Figma bundle/course cards).
const sf_pro_light = localFont({ src: "./fonts-sf/SF-Pro-Text-Light.otf", weight: "300", display: "swap", preload: false });
const sf_pro_medium = localFont({ src: "./fonts-sf/SF-Pro-Text-Medium.otf", weight: "500", display: "swap", preload: false });
const sf_pro_display = localFont({ src: "./fonts-sf/SF-Pro-Display-Regular.otf", weight: "400", display: "swap", preload: false });

export {
  normal_poppins,
  semi_poppins,
  bold_poppins,
  thin_poppins,
  syne,
  jost,
  mitr,
  waterfall,
  poppins_all,
  poppins_all as poppins,
  sf_pro_light,
  sf_pro_medium,
  sf_pro_display,
};
