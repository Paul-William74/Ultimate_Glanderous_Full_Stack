import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import Checkout from "@/components/otherPages/Checkout";
import React from "react";
import { Link } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";
import Footer2 from "@/components/footers/Footer2";
import Topbar2 from "@/components/headers/Topbar2";
import Header3 from "@/components/headers/Header3";

const metadata = {
  title: "Checkout || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function CheckoutPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 />
      <Header3 parentClass="tf-header" />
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
                <li style={{color:'black'}}>Checkout</li>
              </ul>
              <h1 className="heading fw-normal text-uppercase" style={{color:'black'}}>checkout</h1>
            </div>
          </div>
        </div>
      </section>
      <Checkout />
      <Footer2 />
    </>
  );
}
