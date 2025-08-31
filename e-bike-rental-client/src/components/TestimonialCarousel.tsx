import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '../constants/testimonials';
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialCarousel: React.FC = () => {
  return (
    <div className="w-full">
      <h3 className="text-white text-lg font-semibold mb-4 text-center">What Our Riders Say</h3>
      
      <Swiper
        spaceBetween={16}
        slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 16 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
        pagination={{ 
          clickable: true, 
          el: '.testimonial-pagination',
          bulletClass: 'swiper-pagination-bullet testimonial-bullet',
          bulletActiveClass: 'testimonial-bullet-active'
        }}
        autoplay={{ 
          delay: 4000, 
          disableOnInteraction: false 
        }}
        modules={[Pagination, Autoplay]}
        loop
        className="testimonial-swiper"
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <div className="bg-teal-600/30 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-center shadow-lg min-h-[200px] relative">
              <FaQuoteLeft className="text-dark-gray text-2xl mb-3 mx-auto opacity-60" />
              
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`text-sm ${i < testimonial.rating ? 'text-yellow-400' : 'text-white'}`} 
                  />
                ))}
              </div>

              <p className="text-whitetext-sm mb-4 italic leading-relaxed">
                "{testimonial.comment}"
              </p>
              
              <div className="flex items-center justify-center space-x-3">
                <div className="text-2xl">{testimonial.avatar}</div>
                <div className="text-left">
                  <p className="text-white font-medium text-sm">{testimonial.name}</p>
                  <p className="text-dark-gray text-xs">{testimonial.location}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      
      <div className="testimonial-pagination mt-4 flex justify-center"></div>
      
      <style>{`
        .testimonial-bullet {
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
          width: 8px;
          height: 8px;
          margin: 0 4px;
        }
        .testimonial-bullet-active {
          background: #14b8a6;
        }
      `}</style>
    </div>
  );
};

export default TestimonialCarousel;