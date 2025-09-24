import { products5 } from "@/data/products";

import { Link, useLocation } from "react-router-dom";
import React from "react";
import QuickView from "../common/QuickView";
import {
  blogMenuLinks,
  demoPages,
  otherPages,
  productDetailPages,
  shopPages,
} from "@/data/menu";

export default function Nav({ megaMarginRight = true }) {
  const { pathname } = useLocation();
  const isMenuActive = (link) => {
    return link.href?.split("/")[1] == pathname.split("/")[1];
  };
  const isMenuParentActive = (menu) => {
    return menu.some((elm) => isMenuActive(elm));
  };
  const isMenuParentActive2 = (menu) => {
    return menu.some((elm) => isMenuParentActive(elm.links));
  };
  return (
    <>
      <li
        className={`menu-item  ${
          isMenuParentActive2(shopPages) ? "active" : ""
        }`}
      >
        <a href="/shop-default" className="item-link" style={{color: "black"}}>
          Shop
          <i className="icon" style={{color: "black"}}/>
        </a>

        <div
          className={`sub-menu mega-menu container-layout-right${
            megaMarginRight ? "-2" : ""
          } mega-menu-shop mega-menu-style-2`}
        >

        </div>
      </li>
      <li
        className={`menu-item   ${
          isMenuParentActive2(productDetailPages) ? "active" : ""
        }`}
      >
        <a href="/" className="item-link" style={{color: "black"}}>
          Home
          <i className="icon" />
        </a>
        <div className="sub-menu mega-menu mega-menu-product">

        </div>
      </li>
      <li
        className={`menu-item   ${
          isMenuParentActive(otherPages) ? "active" : ""
        }`}
      >
        <a href="#" className="item-link" style={{color: "black"}}>
          Pages
          <i className="icon icon-arrow-angle-down" style={{color: "black"}}/>
        </a>
        <div
          className={`sub-menu mega-menu mega-menu-page container-layout-right${
            megaMarginRight ? "-3" : ""
          } mega-menu-style-2`}
        >
          <div className="mega-menu-wrap">
            <div className="wrapper-sub-menu">
              <div className="mega-menu-item">
                <p className="text-caption menu-heading">PAGES</p>
                <ul className="menu-list">
                  {otherPages.map((link, index) => (
                    <li key={index}>
                      <Link
                        to={link.href}
                        className={`menu-link-text link ${
                          isMenuActive(link) ? "active" : ""
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="wrapper-sub-collection gap-0">
              <div className="box_image--V01 h-100 hover-img">
                <div className="image h-100 img-style">
                  <img
                    src="/images/collections/cls-header-2.jpg"
                    alt=""
                    className="lazyload"
                    width={792}
                    height={914}
                  />
                </div>
                <div className="content">
                  <h5 className="box-text fw-medium text-white">Most Gifted</h5>
                  <div className="box-btn">
                    <Link
                      to={`/shop-collection-list`}
                      className="tf-btn-line style-white text-uppercase"
                    >
                      <span className="text-caption lh-28">Shop Now</span>
                      <i className="icon-arrow-top-right-2 fs-10" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="box_image--V01 h-100 hover-img">
                <div className="image h-100 img-style">
                  <img
                    src="/images/collections/cls-header-3.jpg"
                    alt=""
                    className="lazyload"
                    width={792}
                    height={914}
                  />
                </div>
                <div className="content">
                  <h5 className="box-text fw-medium text-white">
                    <span>Flash Sale</span>
                    <span className="br-line w-22 bg-white d-block" />
                    <span>30% OFF</span>
                  </h5>
                  <div className="box-btn">
                    <Link
                      to={`/shop-collection-list`}
                      className="tf-btn-line style-white text-uppercase"
                    >
                      <span className="text-caption lh-28">Shop Now</span>
                      <i className="icon-arrow-top-right-2 fs-10" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </li>
     
    </>
  );
}
