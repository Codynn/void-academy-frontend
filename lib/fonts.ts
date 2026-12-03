import { Poppins, Syne, Jost, Mitr } from "next/font/google";
import localFont from "next/font/local";

const sf_pro_medium = localFont({
  src: "../public/font/SF_Pro/SF-Pro-Text-Medium.otf",
  weight: "700",
  style: "normal",
});
const sf_pro_light = localFont({
  src: "../public/font/SF_Pro/SF-Pro-Text-Thin.otf",
  weight: "200",
  style: "normal",
});

const sf_pro_display = localFont({
  src: "../public/font/SF_Pro/SF-Pro-Display-Regular.otf",
  weight: "300",
  style: "normal",
});

const normal_poppins = Poppins({ subsets: ["latin"], weight: "500" });
const thin_poppins = Poppins({ subsets: ["latin"], weight: "400" });

const semi_poppins = Poppins({ subsets: ["latin"], weight: "600" });
const bold_poppins = Poppins({ subsets: ["latin"], weight: "700" });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const syne = Syne({ subsets: ["latin"], weight: ["400", "700"] });
const jost = Jost({ subsets: ["latin"], weight: "500" });
const mitr = Mitr({ subsets: ["latin"], weight: "400" });

export {
  normal_poppins,
  poppins,
  semi_poppins,
  bold_poppins,
  thin_poppins,
  syne,
  jost,
  mitr,
  sf_pro_medium,
  sf_pro_light,
  sf_pro_display,
};
