import { createTheme } from "@mantine/core";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const theme = createTheme({
  fontFamily: poppins.style.fontFamily,
  headings: { fontFamily: poppins.style.fontFamily },
  defaultRadius: "sm",
  primaryColor: "teal",
});
