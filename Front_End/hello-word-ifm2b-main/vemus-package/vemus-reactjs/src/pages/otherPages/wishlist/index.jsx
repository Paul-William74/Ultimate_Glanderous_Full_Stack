import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import Wishlist from "@/components/otherPages/Wishlist";
import { Link } from "react-router-dom";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";
import Header3 from "@/components/headers/Header3";
import Topbar2 from "@/components/headers/Topbar2";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";

const metadata = {
  title: "Wishlist || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function WishlistPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 />
      <Header2 parentClass="tf-header" />
      <section className="flat-spacing-2 pb-0">
        <div className="container">
          <div className="page-title">
            <div className="breadcrumbs">
              <ul className="bread-wrap">
                <li>
                  <Link to={`/`} className="text-main-4 link-secondary">
                    Home
                  </Link>
                </li>
                <li className="br-line w-12 bg-main" />
                <li>
                  <p style={{color:'black'}}>Wishlist</p>
                </li>
              </ul>
              <h1 className="heading fw-normal text-uppercase" style={{color:'black'}}>my wishlist</h1>
            </div>
          </div>
        </div>
      </section>

      <Wishlist />
      <Footer2 />
    </>
  );
}
