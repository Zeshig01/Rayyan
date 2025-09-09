import images from "../../../constraints/ImageConfig";
import { BiSolidQuoteAltLeft } from "react-icons/bi";
import { motion as Motion } from "framer-motion";

const testimonialsData = [
  {
    name: "Agnes Lockman", role: "Crypto Enthusiast", image: images.profile6,
    quote: "Prediction Web's AI predictions have completely changed the way I trade. The accuracy is impressive, and I feel more confident in my decisions.",
    rating: 5,
  },
  {
    name: "Ms. Tony Rutherford", role: "Investor", image: images.profile5,
    quote: "This platform makes crypto trading easier, smarter, and safer. I love the clean interface and real-time updates!",
    rating: 5,
  },
  {
    name: "Hugo Nienow", role: "Trader", image: images.profile4,
    quote: "I've tried many tools, but PredictionWeb stands out with its AI insights. It helps me stay ahead of market moves.",
    rating: 5,
  },
  {
    name: "Jane Smith", role: "Trader", image: images.profile3,
    quote: "As someone new to crypto, PredictionWeb gave me the guidance I needed. Simple layout, powerful tools. Highly recommend!",
    rating: 5,
  },
  {
    name: "Jinni Boi", role: "Trader", image: images.profile2,
    quote: "Combining AI with trading is the future - and Prediction Web is already doing it right. Love the detailed analytics!",
    rating: 5,
  },
  {
    name: "Beginner Trader", role: "Trader", image: images.profile1,
    quote: "Prediction Web helps me manage my investments with ease. The AI signals save time and boost my confidence before every trade.",
    rating: 5,
  },
];

const TestimonialCard = ({ name, role, image, quote, rating, index }) => {
  return (
    <Motion.div
      className="border max-h-[65vh] rounded-xl pt-10 pb-5 px-4 mx-3 my-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="relative flex flex-col max-h-[47vh] rounded-xl items-center py-20 px-4 text-center">
        <div className="absolute -top-6 size-28 ">
          <img src={image} alt={`${name}'s profile`} className="size-full object-cover rounded-full"/>
        </div>
        <div className="absolute -bottom-14 left-10">
          <BiSolidQuoteAltLeft size={50} />
        </div>
        <div className="mb-4 space-y-3 mt-5">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm">{role}</p>
          <div className="flex items-center justify-center">
            {[...Array(rating)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-md tracking-wide">"{quote}"</p>
      </div>
    </Motion.div>
  );
};

const Testimonials = () => {
  return (
    <div>
      <div className="text-white py-20 space-y-4 w-[90%] md:w-[80%] max-w-[1440px] mx-auto">
        <Motion.h3
          className="text-2xl text-center md:text-5xl font-bold"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Testimonials
        </Motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 space-y-8 my-10">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              name={testimonial.name}
              role={testimonial.role}
              image={testimonial.image}
              quote={testimonial.quote}
              rating={testimonial.rating}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
