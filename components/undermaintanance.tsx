"use client";

import Link from "next/link";
// import { Home, Users, User, AlertTriangle, Wrench } from "lucide-react";
import Image from "next/image";

export default function UnderConstruction() {
  return (
    <div className="bg-gradient-to-br from-indigo-200 via-purple-200 to-blue-300 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full p-8 md:p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full opacity-30 translate-y-1/2 -translate-x-1/2"></div>

        {/* Navigation */}
        <nav className="relative z-10 flex justify-between items-center mb-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 ">
              <Image
                src="/trashlogo.png"
                alt=""
                width={500}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl font-bold text-gray-800 opacity-80">
              Catatan Bumi
            </span>
          </Link>
          {/* <ul className="hidden md:flex gap-8 text-gray-600">
            <li>
              <Link href="/" className="hover:text-gray-900 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-900 transition">
                About us
              </Link>
            </li>
            <li>
              <Link href="/work" className="hover:text-gray-900 transition">
                Work
              </Link>
            </li>
            <li>
              <Link href="/info" className="hover:text-gray-900 transition">
                Info
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-gray-900 transition font-medium"
              >
                Contact us
              </Link>
            </li>
          </ul> */}
        </nav>

        {/* Main Content */}
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-4">
              Oops!
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Under construction
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Were working hard to bring you something amazing. Our website is
              currently under construction, but well be ready to launch soon!
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition transform duration-200">
              MORE INFO
            </button>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            {/* Background circle */}
            <div className="absolute "></div>

            {/* Construction scene */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Main construction image */}
                {/* <div className="relative bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-8 shadow-xl"> */}
                {/* <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                    <AlertTriangle size={32} className="text-gray-800" />
                  </div> */}
                {/* Construction workers */}
                {/* <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Users size={24} className="text-white" />
                    </div>
                    <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center">
                      <User size={24} className="text-white" />
                    </div>
                  </div> */}
                {/* Construction barrier */}
                {/* <div className="bg-yellow-400 h-24 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-gray-800 opacity-20"
                      style={{
                        background:
                          "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,0.1) 20px, rgba(0,0,0,0.1) 40px)",
                      }}
                    ></div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                      <path d="M12 18V6"></path>
                    </svg>
                  </div> */}
                {/* Traffic cones */}
                {/* <div className="flex justify-around items-end">
                    <div className="w-8 h-12 bg-gradient-to-b from-orange-500 to-orange-600 rounded-t-full"></div>
                    <div className="w-8 h-12 bg-gradient-to-b from-orange-500 to-orange-600 rounded-t-full"></div>
                    <div className="w-8 h-12 bg-gradient-to-b from-orange-500 to-orange-600 rounded-t-full"></div>
                  </div> */}
                {/* </div> */}
                {/* Crane */}
                {/* <div className="absolute -top-8 -right-8 w-24 h-32">
                  <div className="w-3 h-full bg-yellow-500 mx-auto"></div>
                  <div className="absolute top-8 right-0 w-20 h-3 bg-yellow-500 origin-left transform rotate-45"></div>
                  <div className="absolute top-8 right-full w-8 h-8 bg-blue-600 rounded"></div>
                </div> */}
                {/* Tools */}
                {/* <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
                  <Wrench size={32} className="text-white" />
                </div> */}
              </div>
            </div>
          </div>
        </div>

        {/* Footer credit */}
      </div>
    </div>
  );
}
