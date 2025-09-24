import { accountLinks } from "@/data/menu";
import { Link, useLocation } from "react-router-dom";

import React from "react";

export default function AccountSidebar() {
  const { pathname } = useLocation();
  return (
    <>
      {accountLinks.map((link, index) => (
        <li key={index}>
          <Link
            to={link.href}
            className={`link-account${
              link.href.split("/")[1] == pathname.split("/")[1] ? " active" : ""
            }`}
          >
            <span className="text">{link.text}</span>
          </Link>
        </li>
      ))}
    </>
  );
}
