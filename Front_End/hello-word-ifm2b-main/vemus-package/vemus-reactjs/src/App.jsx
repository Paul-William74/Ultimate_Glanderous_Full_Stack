import LayoutWrapper from "@/components/common/LayoutWrapper";

import "../public/scss/main.scss";
import "photoswipe/dist/photoswipe.css";
import ScrollTop from "@/components/common/ScrollTop";
import Toolbar from "@/components/common/Toolbar";
import Context from "@/context/Context";
//import Compare from "@/components/modals/Compare";
import Login from "@/components/modals/Login";
import MobileMenu from "@/components/modals/MobileMenu";
import QuickAdd from "@/components/modals/QuickAdd";
//import QuickView from "@/components/modals/QuickView";
import Register from "@/components/modals/Register";
import ResetPass from "@/components/modals/ResetPass";
import Search from "@/components/modals/Search";
import ShoppingCart from "@/components/modals/ShoppingCart";
import SizeGuide from "@/components/modals/SizeGuide";
import AskQuestion from "@/components/modals/AskQuestion";
import Delivery from "@/components/modals/Delivery";
import Engrave from "@/components/modals/Engrave";
import Pickup from "@/components/modals/Pickup";
import ProductDes from "@/components/modals/ProductDes";
import UnavailableModal from "@/components/modals/UnavailableModal";
import OrderDetails from "@/components/modals/OrderDetails";
import HomePage from "./pages";
import { Route, Routes } from "react-router-dom";
import Homepage2 from "./pages/homes/home-2";
import Homepage3 from "./pages/homes/home-3";
import Homepage4 from "./pages/homes/home-4";
import Homepage5 from "./pages/homes/home-5";
import Homepage6 from "./pages/homes/home-6";
import ShopDefaultPage from "./pages/shop-pages/shop-default";
import ShopLeftSidebarPage from "./pages/shop-pages/shop-left-sidebar";
import ShopRightSidebarPage from "./pages/shop-pages/shop-right-sidebar";
import ShopFilterTopPage from "./pages/shop-pages/shop-filter-top";
import ShopCollectionListPage from "./pages/shop-pages/shop-collection-list";
import ShopSubCollectionPage from "./pages/shop-pages/shop-sub-collection";
import ShopGrid2Columns from "./pages/shop-pages/shop-grid-2-columns";
import ShopGrid3Columns from "./pages/shop-pages/shop-grid-3-columns";
import ShopGrid4Columns from "./pages/shop-pages/shop-grid-4-columns";
import ShopLoadmorePage from "./pages/shop-pages/shop-load-more-button";
import ShopInfiniteScrollPage from "./pages/shop-pages/shop-infinity-scroll";
import ProductDetailPage from "./pages/products-single/product-default";
import ProductDetailPageStyle2 from "./pages/products-single/product-style-02";
import ProductDetailPageStyle3 from "./pages/products-single/product-style-03";
import ProductDetailPageStyle4 from "./pages/products-single/product-style-04";
import ProductDetailPageStyle5 from "./pages/products-single/product-style-05";
import ProductDetailPageStyle4NoSize from "./pages/products-single/product-style-04-no-size";
import ProductDetailPageDesSideDrop from "./pages/products-single/product-description-side-dropdown";
import ProductDetailPageDescriptionFullAccordion from "./pages/products-single/product-description-full-accordion";
import ProductDetailPageDesSideDrawer from "./pages/products-single/product-description-side-drawer";
import ProductDetailPageInnerZoom from "./pages/products-single/product-inner-zoom";
import ProductDetailPageInnerCirZoom from "./pages/products-single/product-inner-circle-zoom";
import ProductDetailPageNoZoom from "./pages/products-single/product-no-zoom";
import ProductDetailPageVideo from "./pages/products-single/product-video";
import ProductDetailPage3D from "./pages/products-single/product-3d";
import ProductDetailPagePickupAvailable from "./pages/products-single/product-pickup-available";
import ProductDetailPageSwatchImage from "./pages/products-single/product-swatch-image";
import ProductDetailPageTogether from "./pages/products-single/product-together";
import ProductDetailPageSizeGuide from "./pages/products-single/product-size-guide";
import ProductDetailPageEngraveOption from "./pages/products-single/product-engrave-option";
import AboutusPage from "./pages/otherPages/about-us";
import ContactUsPage from "./pages/otherPages/contact-us";
import OurStorePage from "./pages/otherPages/our-store";
import AccoutPage from "./pages/account/account-page";
import FaqPage from "./pages/otherPages/faq";
import ShopCartPage from "./pages/otherPages/shop-cart";
import BeforeYouLeavePage from "./pages/otherPages/before-you-leave";
import ProductPopupPage from "./pages/otherPages/product-popup";
import NewsPaperPopupPage from "./pages/otherPages/newspaper-popup";
import NotFoundPage from "./pages/otherPages/404";
import CommingSoonPage from "./pages/otherPages/coming-soon";
import BlogListStylePage1 from "./pages/blogs/blog-list-style-1";
import BlogListStylePage2 from "./pages/blogs/blog-list-style-2";
import BlogSinglePage from "./pages/blogs/blog-single";
import AccoutPageOrdersEmpty from "./pages/account/account-orders-empty";
import WishlistPage from "./pages/otherPages/wishlist";
import AccoutPageAddress from "./pages/account/account-addresses";
import AccoutPageOrders from "./pages/account/account-orders";
import CheckoutPage from "./pages/otherPages/checkout";
import ComparePage from "./pages/otherPages/compare";
import ThankYouPage from "./pages/otherPages/thank-you";
import ProductDetailPageNotifyAvailable from "./pages/products-single/product-notify-avaiable";
import ScrollTopBehaviour from "./components/common/ScrolltoToBehaviour";
import DASHY from "./admin stuff/src/App";


function App() {
  return (
    <>
      <LayoutWrapper>
        <Context>
          <div id="wrapper">
            <Routes>
              <Route path="/">
                <Route index element={<Homepage2 />} />
                <Route path="home-2" element={<HomePage />} />
                <Route path="home-3" element={<Homepage3 />} />
                <Route path="home-4" element={<Homepage4 />} />
                <Route path="home-5" element={<Homepage5 />} />
                <Route path="home-6" element={<Homepage6 />} />

                <Route path="shop-default" element={<ShopDefaultPage />} />
                <Route
                  path="shop-left-sidebar"
                  element={<ShopLeftSidebarPage />}
                />
                <Route
                  path="shop-right-sidebar"
                  element={<ShopRightSidebarPage />}
                />
                <Route path="shop-filter-top" element={<ShopFilterTopPage />} />

                <Route
                  path="shop-collection-list"
                  element={<ShopCollectionListPage />}
                />
                <Route
                  path="shop-sub-collection"
                  element={<ShopSubCollectionPage />}
                />
                <Route
                  path="shop-grid-2-columns"
                  element={<ShopGrid2Columns />}
                />
                <Route
                  path="shop-grid-3-columns"
                  element={<ShopGrid3Columns />}
                />
                <Route
                  path="shop-grid-4-columns"
                  element={<ShopGrid4Columns />}
                />

                <Route
                  path="shop-load-more-button"
                  element={<ShopLoadmorePage />}
                />
                <Route
                  path="shop-infinity-scroll"
                  element={<ShopInfiniteScrollPage />}
                />

                <Route
                  path="product-default/:id"
                  element={<ProductDetailPage />}
                />

                <Route
                  path="product-style-02/:id"
                  element={<ProductDetailPageStyle2 />}
                />
                <Route
                  path="product-style-03/:id"
                  element={<ProductDetailPageStyle3 />}
                />
                <Route
                  path="product-style-04/:id"
                  element={<ProductDetailPageStyle4 />}
                />
                <Route
                  path="product-style-05/:id"
                  element={<ProductDetailPageStyle5 />}
                />
                <Route
                  path="product-style-04-no-size/:id"
                  element={<ProductDetailPageStyle4NoSize />}
                />
                <Route
                  path="product-description-side-dropdown/:id"
                  element={<ProductDetailPageDesSideDrop />}
                />
                <Route
                  path="product-description-full-accordion/:id"
                  element={<ProductDetailPageDescriptionFullAccordion />}
                />
                <Route
                  path="product-description-side-drawer/:id"
                  element={<ProductDetailPageDesSideDrawer />}
                />
                <Route
                  path="product-inner-zoom/:id"
                  element={<ProductDetailPageInnerZoom />}
                />
                <Route
                  path="product-inner-circle-zoom/:id"
                  element={<ProductDetailPageInnerCirZoom />}
                />
                <Route
                  path="product-no-zoom/:id"
                  element={<ProductDetailPageNoZoom />}
                />
                <Route
                  path="product-video/:id"
                  element={<ProductDetailPageVideo />}
                />
                <Route
                  path="product-3d/:id"
                  element={<ProductDetailPage3D />}
                />
                <Route
                  path="product-pickup-available/:id"
                  element={<ProductDetailPagePickupAvailable />}
                />
                <Route
                  path="product-swatch-image/:id"
                  element={<ProductDetailPageSwatchImage />}
                />
                <Route
                  path="product-together/:id"
                  element={<ProductDetailPageTogether />}
                />
                <Route
                  path="product-size-guide/:id"
                  element={<ProductDetailPageSizeGuide />}
                />
                <Route
                  path="product-engrave-option/:id"
                  element={<ProductDetailPageEngraveOption />}
                />
                <Route
                  path="product-notify-avaiable/:id"
                  element={<ProductDetailPageNotifyAvailable />}
                />

                <Route
                  path="dashboard"
                  element={<DASHY />}
                />  

                <Route path="about-us" element={<AboutusPage />} />
                <Route path="contact-us" element={<ContactUsPage />} />
                <Route path="our-store" element={<OurStorePage />} />
                <Route path="account-page" element={<AccoutPage />} />
                <Route path="faq" element={<FaqPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                {/* <Route path="compare" element={<ComparePage />} /> */}
                <Route path="thank-you" element={<ThankYouPage />} />

                <Route path="shop-cart" element={<ShopCartPage />} />
                <Route
                  path="before-you-leave"
                  element={<BeforeYouLeavePage />}
                />
                <Route path="product-popup" element={<ProductPopupPage />} />
                <Route
                  path="newspaper-popup"
                  element={<NewsPaperPopupPage />}
                />
                <Route path="404" element={<NotFoundPage />} />
                <Route path="coming-soon" element={<CommingSoonPage />} />

                <Route
                  path="blog-list-style-1"
                  element={<BlogListStylePage1 />}
                />
                <Route
                  path="blog-list-style-2"
                  element={<BlogListStylePage2 />}
                />
                <Route path="blog-single/:id" element={<BlogSinglePage />} />

                <Route path="account-orders" element={<AccoutPageOrders />} />
                <Route
                  path="account-orders-empty"
                  element={<AccoutPageOrdersEmpty />}
                />
                <Route path="wishlist" element={<WishlistPage />} />
                <Route
                  path="account-addresses"
                  element={<AccoutPageAddress />}
                />

            

                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </div>
          <Toolbar />

          <ScrollTop />
          {/* <Compare /> */}
          <Login />
          <MobileMenu />

          <QuickAdd />
          {/* <QuickView /> */}
          <Register />
          <ResetPass />
          <Search />
          <ShoppingCart />
          <SizeGuide />
          <AskQuestion />
          <Delivery />
          <Engrave />
          <Pickup />
          <ProductDes />
          <UnavailableModal />
          <OrderDetails />
          <ScrollTopBehaviour />
        </Context>
      </LayoutWrapper>
    </>
  );
}

export default App;
