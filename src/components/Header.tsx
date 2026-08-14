"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";


import HomeIcon from "@/assets/home_FILL0_wght300_GRAD0_opsz24.svg";
import CalendarIcon from "@/assets/calender.svg";
import ChatIcon from "@/assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import CardIcon from "@/assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg";
import GroupIcon from "@/assets/group_FILL0_wght300_GRAD0_opsz24.svg";

import SettingsIcon from "@/assets/settings_FILL0_wght300_GRAD0_opsz24.svg";
import MoreIcon from "@/assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg";
import TechCareLogo from "@/assets/TestLogo.svg";
import Profile from "@/assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"



const navItems = [
  {
    title: "Overview",
    href: "/overview",
    icon: HomeIcon,
  },
  {
    title: "Patients",
    href: "/",
    icon: GroupIcon,
  },
  {
    title: "Schedule",
    href: "/schedule",
    icon: CalendarIcon,
  },
  {
    title: "Message",
    href: "/message",
    icon: ChatIcon,
  },
  {
    title: "Transactions",
    href: "/transactions",
    icon: CardIcon,
  },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="mb-6 flex h-[72px] items-center justify-between rounded-full bg-white px-8 shadow-sm">
      {/* Logo */}
      <Link href="/">
        <Image
          src={TechCareLogo}
          alt="Tech Care"
          className="w-[170px]"
          priority
        />
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-3">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/" || pathname === "/patients"
              : pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition ${
                active
                  ? "bg-[#01F0D0] text-[#072635]"
                  : "text-[#072635] hover:bg-gray-100"
              }`}
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={16}
                height={16}
              />

              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Right */}
      <div className="flex items-center gap-5">
          <div className="flex items-center gap-3 border-r border-[#E5E7EB] pr-5">
            <Image
              src={Profile}
              alt="user"
              width={44}
              height={44}
              className="rounded-full"
            />

            <div>
              <p className="text-[14px] font-semibold text-[#072635]">
                {"Dr. Jose Simmons"}
              </p>

              <p className="text-xs text-[#707070]">
                General Practitioner
              </p>
            </div>
          </div>

        <button>
          <Image
            src={SettingsIcon}
            alt="Settings"
            width={18}
            height={18}
          />
        </button>

        <button>
          <Image
            src={MoreIcon}
            alt="More"
            width={3}
            height={9}
          />
        </button>
      </div>
    </header>
  );
}