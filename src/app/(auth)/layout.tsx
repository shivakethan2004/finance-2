"use client";

import React from "react";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center "
      style={{ backgroundImage: "url(/auth-bg.svg)" }}
    >
      <div className="relative z-10 flex flex-row  ">
        <div className="min-w-[50%] xl:pl-[40px] lg:pl-[30px] md:pt-[30px] sm:pl-[10px] sm:pt-[10px] pl-[10px] pt-[10px] xl:pt-[40px]">
          <div
            className="flex flex-row gap-[10px] items-center xl:text-[34px] lg:text-[24px] font-semibold "
            style={{
              fontFamily: "var(--dm-sans)",
              fontSize: "34px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            <Image src="/logo.svg" alt="Icon" width={37} height={33} />
            <h1 className=" xl:text-[34px] lg:text-[24px] sm:text-[16px] text-[16px]">
              Fiing
            </h1>
          </div>
          <div className=" leading-none xl:mt-[200px] md:mt-[120px] sm:mt-[70px] mt-[20px] flex-col items-center justify-center w-full">
            <h1
              className="text-white font-semibold text xl:text-[64px] lg:text-[45px] sm:text-[34px] text-[24px]"
              style={{
                fontFamily: "var(--dm-sans)",
              }}
            >
              AI-Powered Finance
            </h1>
            <h1
              className="text-white font-semibold text-left xl:text-[64px] lg:text-[45px] sm:text-[34px] text-[24px]"
              style={{
                fontFamily: "var(--dm-sans)",
              }}
            >
              Co-Pilot for Your
            </h1>
            <h1
              className="text-white font-semibold text-left xl:text-[64px] lg:text-[45px] sm:text-[34px] text-[24px]"
              style={{
                fontFamily: "var(--dm-sans)",
              }}
            >
              Business
            </h1>
          </div>
        </div>
        <div className="w-1/2">{children}</div>
      </div>
    </div>
  );
}
