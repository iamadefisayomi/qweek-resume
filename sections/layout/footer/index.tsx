import Logo from "@/components/Logo";
import FooterNewsLetter from "@/sections/newsletters/FooterNewsLetter";
import { Facebook, Twitter, Instagram, Linkedin, Dot } from 'lucide-react';
import Link from "next/link";

type FooterProps = {
  disableNewsletter?: boolean;
};

type Menu = {
  header: string;
  list: { label: string; url: string }[];
};

const footerListMenu: Menu[] = [
  {
    header: "Qweek-Resume",
    list: [
      { label: "about", url: "/about-us" },
      { label: "blog", url: "/blog" },
      { label: "features", url: "/features" },
      { label: "pricing", url: "/pricing" },
      { label: "contact us", url: "/contact-us" },
    ],
  },
  {
    header: "resources",
    list: [
      { label: "resume templates", url: "/templates" },
      { label: "cover letters", url: "/cover-letters" },
      { label: "career tips", url: "/career-tips" },
      { label: "FAQ", url: "/faq" },
      { label: "support", url: "/support" },
    ],
  },
  {
    header: "company",
    list: [
      { label: "about us", url: "/about-us" },
      { label: "careers", url: "/careers" },
      { label: "partners", url: "/partners" },
      { label: "press", url: "/press" },
      { label: "legal", url: "/legal" },
    ],
  },
];

const MenuComponent = ({ menu }: { menu: Menu }) => (
  <div className="w-full max-w-[200px] flex flex-col items-start gap-3 text-right">
    <h4 className="font-bold px-2 text-[13px] capitalize w-full">
      {menu.header}
    </h4>
    <ul className="flex flex-col items-start text-xs w-full text-muted-foreground capitalize">
      {menu.list.map((item, index) => (
        <li key={index} className="border-b md:border-none font-medium w-full p-2 cursor-pointer hover:bg-muted">
          <Link href={item.url}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer({ disableNewsletter }: FooterProps) {
  return (
    <div className="w-full flex flex-col gap-6 py-2">

      <div className="w-full flex max-w-7xl p-2 pb-6 mx-auto border-b md:flex-row flex-col gap-3 md:justify-between items-start md:items-center">
        <Logo className="w-[80px]" />
        <div className="w-fit flex gap-2 items-center">
          <Link href="#" className="flex items-center group hover:bg-transparent duration-200 justify-center w-7 h-7 rounded-full border border-primary">
            <Facebook className="w-4 h-4 " />
          </Link>
          <Link href="#" className="flex items-center group hover:bg-transparent duration-200 justify-center w-7 h-7 rounded-full border border-primary">
            <Instagram className="w-4 h-4" />
          </Link>
          <Link href="#" className="flex items-center group hover:bg-transparent duration-200 justify-center w-7 h-7 rounded-full border border-primary">
            <Twitter className="w-4 h-4 " />
          </Link>
          <Link href="#" className="flex items-center group hover:bg-transparent duration-200 justify-center w-7 h-7 rounded-full border border-primary">
            <Linkedin className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="w-full flex max-w-7xl p-2 mx-auto md:flex-row flex-col gap-6 md:justify-between items-start">
        <div className="flex flex-col gap-3 max-w-sm">
          <h2 className="text-lg capitalize font-semibold">stay updated</h2>
          <p className="text-xs text-muted-foreground">Join our newsletter, stay up to date on features and releases.</p>
          <FooterNewsLetter />
          <p className="text-[11px] text-muted-foreground">By subscribing you agree to our <Link href='#' className="underline text-primary">privacy policy</Link> and consent to receive updates from Qweek-Resume.</p>
        </div>

        <div className="w-full flex items-start gap-2 justify-end">
          {footerListMenu.map((menu, index) => (
            <MenuComponent key={index} menu={menu} />
          ))}
        </div>
      </div>

      <div className="w-full max-w-7xl text-muted-foreground mx-auto p-2 py-8 flex flex-col-reverse md:flex-row justify-between items-center gap-2 border-t">
        <p className="text-xs capitalize font-medium">&copy; 2024 Qweek-Resume. All rights reserved.</p>
        <div className="w-fit items-center flex gap-2">
          <Link href='#' className="text-xs capitalize hover:underline hover:text-primary font-medium">privacy policy</Link>
          <Dot className="text-primary" />
          <Link href='#' className="text-xs capitalize hover:underline hover:text-primary font-medium">terms of service</Link>
          <Dot className="text-primary" />
          <Link href='#' className="text-xs capitalize hover:underline hover:text-primary font-medium">cookies settings</Link>
        </div>
      </div>

    </div>
  );
}
