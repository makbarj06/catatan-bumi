import HeroSatu from "@/components/hero-1";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <section id="Hero" className="relative w-screen h-screen overflow-hidden">
        <div className="w-full h-full absolute top-0">
          <Image
            src="https://images.unsplash.com/photo-1667996114116-1640c1f9839f?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            width={1980}
            height={1080}
            alt=""
            className="w-full h-full object-cover -z-10"
          />
        </div>
        <div className=" w-full h-full absolute top-0 bg-gradient-to-b from-[#ffffff2e] to-[#001a0e] opacity-80"></div>
        <div className=" w-full h-full absolute top-0 bg-gradient-to-t from-[#ffffff0c] to-[#01240a] opacity-65"></div>
        <div className="as z-10 text-white absolute top-0 w-full h-full  overflow-hidden">
          <HeroSatu />
        </div>
      </section>
    </div>
  );
}
