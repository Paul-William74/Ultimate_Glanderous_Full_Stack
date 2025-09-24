import AccountSidebar from "@/components/account/AccountSidebar";
import Orders from "@/components/account/Orders";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import { Link } from "react-router-dom";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";
import Header2 from "@/components/headers/Header2";
import Footer2 from "@/components/footers/Footer2";
import Topbar2 from "@/components/headers/Topbar2";

const metadata = {
  title: "Account Orders || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function AccoutPageOrders() {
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
                  <Link to={`/`} className="text-main-4 link-secondary">
                    Home
                  </Link>
                </li>
                <li className="br-line w-12 bg-main" />
                <li>Account</li>
              </ul>
              <h1 className="heading fw-normal text-uppercase">my account</h1>
            </div>
          </div>
        </div>
      </section>
      <div className="flat-spacing">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="sidebar-account-wrap sidebar-content-wrap sticky-top d-lg-block d-none">
                <ul className="my-account-nav">
                  <AccountSidebar />
                </ul>
              </div>
            </div>
            <div className="col-lg-8">
              <Orders />
            </div>
          </div>
        </div>
      </div>

      <Footer2 />
    </>
  );
}
