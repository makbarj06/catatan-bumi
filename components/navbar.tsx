import { Navbar1 } from "./ui/navbar-1";
import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link";

export default function NavbarNew() {
  return (
    <div className="w-[90%] ">
      <div className="w-full flex  justify-between items-center">
        <div className="left flex justify-center items-center gap-2">
          <Image
            src="/trashlogo.png"
            alt="ass"
            width={334}
            height={401}
            className="sm:w-6 w-4  object-cover"
          />
          <div className="">Catatan Bumi</div>
        </div>
        <div className="mid">
          <Navbar1 />
        </div>

        <div className="hidden sm:block right pt-3" id="login">
          <Link href="/auth/login">
            <Button className="border border-green-600/40 bg-green-600/50 backdrop-blur-sm px-6 hover:bg-green-600/30 text-white rounded-xl ">
              Gabung Gerakan
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
