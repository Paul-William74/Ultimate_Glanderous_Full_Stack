import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import Order from "@/components/otherPages/Order";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Shop Order || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function ThankYouPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar1 />
      <Header1 />
      <Order />
      <Footer1 />
    </>
  );
}
