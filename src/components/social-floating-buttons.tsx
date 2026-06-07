"use client"
import {
  FaWhatsapp,
  FaTelegramPlane,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { useEffect, useState } from "react";

export function SocialFloatingButtons() {
  const [hideButtons, setHideButtons] =
    useState(false);

  useEffect(() => {
    const footer =
      document.getElementById("footer");

    if (!footer) return;

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          setHideButtons(
            entry.isIntersecting
          );
        },
        {
          threshold: 0.1,
        }
      );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const links = [
    {
      icon: FaWhatsapp,
      href: "https://wa.me/31000000000",
      bg: "bg-green-500 hover:bg-green-600",
      label: "WhatsApp",
    },
    {
      icon: FaTelegramPlane,
      href: "https://t.me/WorkNetherlands_bot",
      bg: "bg-sky-500 hover:bg-sky-600",
      label: "Telegram",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/akordirect.jobagency",
      bg: "bg-pink-500 hover:bg-pink-600",
      label: "Instagram",
    },
    {
      icon: FaTiktok,
      href: "https://www.tiktok.com/@akordirect_job_agency",
      bg: "bg-black hover:bg-neutral-800",
      label: "TikTok",
    },
    {
      icon: FaYoutube,
      href: "https://www.youtube.com/@AkorDirectJobAgency",
      bg: "bg-red-500 hover:bg-red-600",
      label: "YouTube",
    },
  ];

  return (
    <div
      className={`
    fixed
    bottom-6
    right-6
    z-50 flex 
    flex-col 
    gap-3
    transition-all
    duration-300
    ${
        hideButtons
          ? "opacity-0 pointer-events-none"
          : "opacity-100"
      }
  `}
    >
      {links.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className={`
              flex h-12 w-12
              items-center justify-center
              rounded-full
              text-white
              shadow-lg
              transition-all
              hover:scale-110
              ${link.bg}
            `}
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
}