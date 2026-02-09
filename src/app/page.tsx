import Image from "next/image";
import styles from "./page.module.css";
import MainSlider from "@/components/mainSlider";
import Statistics from "@/components/statistics";
import Services from "@/components/services";
import Contact from "@/components/contacts";
import AboutPage from "@/components/aboutUsPage";

export default function Home() {
  return (
    <>
      <div id="home"><MainSlider /></div>
      {/* <AboutPage /> */}
      <div id="solutions"><Services/></div>
      <div id="case-studies"><Statistics /></div>
      <Contact />
    </>
  );
}
