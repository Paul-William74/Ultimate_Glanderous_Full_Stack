import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import Topbar2 from "@/components/headers/Topbar2";
import Banner from "@/components/homes/home-2/Banner";
import Blogs from "@/components/homes/home-2/Blogs";
import Categories from "@/components/homes/home-2/Categories";
import Collections from "@/components/homes/home-2/Collections";
import Cta from "@/components/homes/home-2/Cta";
import Features from "@/components/homes/home-2/Features";
import Hero from "@/components/homes/home-2/Hero";
import Products1 from "@/components/homes/home-2/Products1";
import Products2 from "@/components/homes/home-2/Products2";
import Testimonials from "@/components/homes/home-6/Testimonials";
import BeforeLeave from "@/components/modals/BeforeLeave";
import React from "react";

import MetaComponent from "@/components/common/MetaComponent";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";

const metadata = {
  title: "Home 02 || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function Homepage2() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 />
      <Header3 />
      <Hero />
      <Categories />
      <Products1 />
 
      <Products2 />
      <Banner />
  
     
      <Testimonials />
      {/* <Blogs /> */}
      {/* <Cta /> */}
      <Footer2 />
      <BeforeLeave />
    </>
  );
}
