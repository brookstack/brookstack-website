import Image from "next/image";
import styles from "./page.module.css";
import MainSlider from "@/components/mainSlider";
import Statistics from "@/components/statistics";
import About from "@/components/about";
import Services from "@/components/services";
import Contact from "@/components/contacts";

export default function Home() {
  return (
    <>
      <div id="home"><MainSlider /></div>
      <div id="about"><About/></div>
      <div id="solutions"><Services/></div>
      {/* Case Studies is often a separate page, but we can anchor it to Statistics for now */}
      <div id="case-studies"><Statistics /></div>
      <div id="contact"><Contact /></div>
    </>
  );
}
