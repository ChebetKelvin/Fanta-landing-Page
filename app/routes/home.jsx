import Cursor from "../components/Cursor";
import FloatingCan from "../components/FloatingCan";
import Section1 from "../components/Section1";
import Section2 from "../components/Section2";
import Section3 from "../components/Section3";
import Section4 from "../components/Section4";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main className="relative grain" style={{ height: "400vh" }}>
      <Navbar />
      <Cursor />
      <FloatingCan />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </main>
  );
}
