import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import Compare from "@/components/otherPages/Compare";
import { Link } from "react-router-dom";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Topbar2 from "@/components/headers/Topbar2";

const metadata = {
  title: "Compare || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function ComparePage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 parentClass="tf-topbar bg-dark-olive" />
      <Header2 parentClass="tf-header" />
      <section className="flat-spacing-2 pb-0">
        <div className="container">
          <div className="page-title">
            <div className="breadcrumbs">
              <ul className="bread-wrap">
                <li>
                  <Link to={`/`} className="text-main-4 link">
                    Home
                  </Link>
                </li>
                <li className="br-line w-12 bg-main" />
                <li stle={{color: 'black'}}>Compare</li>
              </ul>
              <h1 className="heading fw-normal text-uppercase" style={{color:'black'}}>Compare</h1>
            </div>
            <div className="box-text">
              <p className="text-main-4" style={{color:'black'}}>
                Find the perfect piece by comparing our exquisite jewelry
                collections. Easily view details,
                <br className="d-none d-xxl-block" />
                materials, and features side by side to make the best choice for
                your style and needs.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Compare />
      {/* <Footer2 /> */}
    </>
  );
}
