import React from "react";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "./Nav";
import CurrencySelect from "../common/CurrencySelect";
import LanguageSelect from "../common/LanguageSelect";
export default function Header2() {



  return (
    <header className="tf-header style-2 header-absolute">
      <div className="header-top">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4 col-3 d-xl-none">
              <a
                href="#mobileMenu"
                data-bs-toggle="offcanvas"
                className="btn-mobile-menu"
              >
                <span />
              </a>
            </div>
            <div className="col-xl-3 d-none d-xl-block">
              <div className="header-right">
                <div className="tf-currencies">
                  <CurrencySelect topStart />
                </div>
                <div className="tf-languages">
                  <LanguageSelect topStart />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-md-4 col-6">
             
            </div>
            <div className="col-xl-3 col-md-4 col-3">
              <ul className="nav-icon">
                
                <li className="br-line d-none d-xl-flex" />
                <li className="d-none d-md-inline-flex">
                  <a
                    href="#log"
                    data-bs-toggle="modal"
                    className="nav-icon-item text-black link"
                  >
                    <i className="icon icon-user" />
                  </a>
                </li>
                <li className="d-none d-md-inline-flex">
                  <Link
                    to={`/wishlist`}
                    className="nav-icon-item text-black link"
                  >
                    <i className="icon icon-hearth" />
                  </Link>
                </li>
                <li className="d-inline-flex">
                  <a
                    href="#shoppingCart"
                    data-bs-toggle="offcanvas"
                    className="nav-icon-item text-black link"
                  >
                    <i className="icon icon-cart" />
                    <span className="count-notice" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="header-bottom d-none d-xl-block">
        <div className="container">
          <nav className="box-navigation">
            <ul className="box-nav-menu justify-content-start">
              <Nav megaMarginRight={false} />
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
