import LenisProvider from "../providers/LenisProvider";
import Hero from "./components/hero";
export default function Home() {
  return (
    <>
      <LenisProvider />
      <Hero />
    </>
  );
}
