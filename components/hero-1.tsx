import NavbarNew from "./navbar";

import { Plus_Jakarta_Sans } from "next/font/google";
import { RainbowButton } from "./ui/rainbow-button";
import { Instagram, Phone } from "lucide-react";
// import Image from "next/image";

const PlusJkt = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function HeroSatu() {
  return (
    <div className="w-full h-full">
      <div className="w-full  h-[60px] flex justify-center ">
        <NavbarNew />
      </div>
      <div
        className="h-full flex -mt-10 justify-center items-center w-full"
        id="title"
      >
        <div className="">
          <div className="text-center text-xs sm:text-lg mb-3">
            #BergerakuntukMerawat
          </div>
          <div className="text-center text-4xl sm:text-8xl mb-3">
            <div className={`${PlusJkt.className}`}>Bergerak Untuk</div>
            <div className={`${PlusJkt.className}`}>Merawat</div>
          </div>
          <div className=""></div>
          <div className="text-center flex text-xs justify-center mt-3 sm:text-xl opacity-85">
            <p className="text-center sm:w-[60% w-[80%]">
              Catatan Bumi adalah ruang tumbuh anak muda untuk menjaga bumi,
              satu aksi kecil setiap hari. Menulis untuk mengingat, bergerak
              untuk merawat.
            </p>
          </div>
          <div className="flex  flex-col sm:flex-row gap-3 w-[60%] sm:w-full  mx-auto justify-center mt-5">
            <RainbowButton className="  flex gap-3">
              <Instagram /> Cek Aktivitas Kami
            </RainbowButton>

            <RainbowButton className=" flex gap-3">
              <Phone /> Hubungi Kami
            </RainbowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
