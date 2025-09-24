import { useEffect, useRef, useState } from "react";
import { Navigation, Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import Drift from "drift-zoom";

export default function Slider5({
  activeColor = "gold",
  setActiveColor = () => {},
  firstItem,
  slideItems = [],
  materialSelectionList = []
}) {
  const [thumbSwiper, setThumbSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const mainSwiperRef = useRef(null);
  const lightboxRef = useRef(null);

  // DEBUG: Log everything to understand the data
  useEffect(() => {
    console.log('=== SLIDER5 DEBUG INFO ===');
    console.log('Active Color:', activeColor);
    console.log('All Slide Items:', slideItems);
    console.log('Material Selection List:', materialSelectionList);
    console.log('First Item:', firstItem);
  }, [activeColor, slideItems, materialSelectionList, firstItem]);

  // Get slides for the active color - FIXED LOGIC
  const getSlidesForActiveColor = () => {
    if (!slideItems || slideItems.length === 0) {
      console.log('No slide items available');
      // Return fallback with firstItem if no slides
      return firstItem ? [{ id: 1, imgSrc: firstItem }] : [];
    }
    
    // Filter slides by color (case-insensitive comparison)
    const filteredSlides = slideItems.filter(slide => 
      slide.color && slide.color.toLowerCase() === activeColor.toLowerCase()
    );
    
    console.log('Filtered slides for color', activeColor, ':', filteredSlides);
    
    // If no filtered slides, return all slides or fallback
    if (filteredSlides.length === 0) {
      console.log('No slides found for color', activeColor, ', showing all slides');
      return slideItems;
    }
    
    return filteredSlides;
  };

  const items = getSlidesForActiveColor();

  // Initialize Drift zoom
  useEffect(() => {
    const checkWindowSize = () => window.innerWidth >= 1200;
    if (!checkWindowSize()) return;

    const imageZoom = () => {
      const driftAll = document.querySelectorAll(".tf-image-zoom-magnifier");
      driftAll.forEach((el) => {
        new Drift(el, {
          zoomFactor: 2,
          inlinePane: true,
          containInline: false,
          inlinePane: 35,
          paneClass: "drift-pane",
        });
      });
    };

    imageZoom();
    document.body.classList.add("zoom-magnifier-containing");
    
    return () => {
      document.body.classList.remove("zoom-magnifier-containing");
    };
  }, [items, activeIndex]);

  // Initialize PhotoSwipeLightbox
  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: "#gallery-swiper-started",
      children: ".item",
      pswpModule: () => import("photoswipe"),
    });

    lightbox.init();
    lightboxRef.current = lightbox;

    return () => {
      lightbox.destroy();
    };
  }, []);

  // Reset to first slide when material changes
  useEffect(() => {
    if (mainSwiperRef.current && items.length > 0) {
      mainSwiperRef.current.slideTo(0);
      setActiveIndex(0);
    }
  }, [activeColor, items]);

  // If no items to render, show a fallback with firstItem
  if (items.length === 0) {
    console.log('Rendering fallback because items array is empty');
    return (
      <div className="flat-wrap-media-product">
        <div className="swiper tf-product-media-main tf-product-zoom-inner">
          <div className="swiper-slide">
            <a
              href={firstItem}
              target="_blank"
              rel="noopener noreferrer"
              className="item"
              data-pswp-width="593px"
              data-pswp-height="744px"
            >
              <img
                className="tf-image-zoom tf-image-zoom-magnifier lazyload"
                data-zoom={firstItem}
                data-src={firstItem}
                alt="img-product"
                src={firstItem}
                width={1000}
                height={1000}
              />
            </a>
          </div>
        </div>
        <div className="swiper tf-product-media-thumbs">
          <div className="swiper-slide">
            <div className="item">
              <img
                className="lazyload"
                data-src={firstItem}
                alt="img-product"
                src={firstItem}
                width={828}
                height={1241}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  console.log('Rendering', items.length, 'items');

  return (
    <>
      <div className="flat-wrap-media-product">
        <Swiper
          dir="ltr"
          className="swiper tf-product-media-main tf-product-zoom-inner"
          id="gallery-swiper-started"
          thumbs={{ swiper: thumbSwiper }}
          modules={[Thumbs]}
          onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
          }}
        >
          {items.map((slide) => (
            <SwiperSlide
              key={slide.id}
              className="swiper-slide"
            >
              <a
                href={slide.imgSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="item"
                data-pswp-width="593px"
                data-pswp-height="744px"
              >
                <img
                  className="tf-image-zoom tf-image-zoom-magnifier lazyload"
                  data-zoom={slide.imgSrc}
                  data-src={slide.imgSrc}
                  alt="img-product"
                  src={slide.imgSrc}
                  width={1000}
                  height={1000}
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <Swiper
        dir="ltr"
        className="swiper tf-product-media-thumbs"
        onSwiper={setThumbSwiper}
        modules={[Thumbs]}
        spaceBetween={8}
        slidesPerView={4}
      >
        {items.map((slide, index) => (
          <SwiperSlide
            key={slide.id || index}
            className="swiper-slide stagger-item"
            onClick={() => {
              if (mainSwiperRef.current) {
                mainSwiperRef.current.slideTo(index);
              }
            }}
          >
            <div className="item">
              <img
                className="lazyload"
                data-src={slide.imgSrc}
                alt="img-product"
                src={slide.imgSrc}
                width={828}
                height={1241}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}