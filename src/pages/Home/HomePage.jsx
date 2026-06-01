import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaCalendarAlt, FaUserFriends, FaMapMarkerAlt, FaShieldAlt, FaConciergeBell, FaUtensils, FaSpa, FaHelicopter, FaCheck } from "react-icons/fa";
import { setFilters } from "../../features/hotels/hotelSlice";
import { HOTELS_DATA, SERVICES_DATA, TESTIMONIALS_DATA, GALLERY_DATA } from "../../constants/mockData";
import { formatCurrency, getTomorrowDateString, getDayAfterTomorrowDateString } from "../../utils/formatters";
import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button";
import HotelCard from "../../components/cards/HotelCard";
import MainLayout from "../../layouts/MainLayout";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

/**
 * Premium luxury Home Page for Royal Crest Collection.
 */
const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Search form local state
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState(getTomorrowDateString());
  const [checkOut, setCheckOut] = useState(getDayAfterTomorrowDateString());
  const [guests, setGuests] = useState("2");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setFilters({
      location,
      searchQuery: "",
    }));
    navigate("/hotels");
  };

  const serviceIconMap = {
    FaConciergeBell: FaConciergeBell,
    FaUtensils: FaUtensils,
    FaSpa: FaSpa,
    FaHelicopter: FaHelicopter
  };

  return (
    <MainLayout>
      <div className="relative">
        
        {/* 1. Hero Section with Luxury Immersive Background */}
        <section className="relative h-[80vh] flex items-center justify-center">
        {/* Immersive background image with high-contrast gradient overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80"
            alt="Royal Crest Resort"
            className="w-full h-full object-cover scale-105 animate-pulse"
            style={{ animationDuration: "10s" }}
          />
          <div className="absolute inset-0 bg-neutral-950/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-neutral-950/40" />
        </div>

        {/* Hero Copy (Playfair Serif & centered alignments) */}
        <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center gap-6 mt-12">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.4em] text-gold-400 font-semibold"
          >
            A Sanctuary of Sovereign Luxury
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl text-white font-normal leading-tight tracking-wide"
          >
            Retreat into Peerless <br />
            <span className="gold-gradient-text">Stately Elegance</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xs sm:text-sm text-neutral-400 max-w-xl font-medium tracking-widest uppercase leading-relaxed"
          >
            Mayfair London • George V Paris • The Palm Dubai • Maldives
          </motion.p>
        </div>

        {/* 2. Floating Search Form widget */}
        <div className="absolute bottom-0 left-0 right-0 z-20 translate-y-1/2 max-w-6xl mx-auto px-6">
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSearchSubmit}
            className="w-full glass-card border border-gold-400/20 p-6 md:p-8 rounded-xs shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end"
          >
            {/* Location selector */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gold-500 font-bold flex items-center gap-1.5">
                <FaMapMarkerAlt /> Destination
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-neutral-900 border border-white/10 rounded-xs text-xs text-neutral-200 px-4 py-3.5 focus:outline-none focus:border-gold-400 appearance-none cursor-pointer"
              >
                <option value="">Choose a Location</option>
                <option value="London, UK">Mayfair, London</option>
                <option value="Paris, France">George V, Paris</option>
                <option value="Dubai, UAE">The Palm, Dubai</option>
                <option value="Maldives">Maldives Sanctuary</option>
              </select>
            </div>

            {/* Check-in input */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gold-500 font-bold flex items-center gap-1.5">
                <FaCalendarAlt /> Check In
              </label>
              <input
                type="date"
                min={getTomorrowDateString()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-neutral-900 border border-white/10 rounded-xs text-xs text-neutral-200 px-4 py-3.5 focus:outline-none focus:border-gold-400 cursor-pointer"
              />
            </div>

            {/* Check-out input */}
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-gold-500 font-bold flex items-center gap-1.5">
                <FaCalendarAlt /> Check Out
              </label>
              <input
                type="date"
                min={checkIn || getTomorrowDateString()}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-neutral-900 border border-white/10 rounded-xs text-xs text-neutral-200 px-4 py-3.5 focus:outline-none focus:border-gold-400 cursor-pointer"
              />
            </div>

            {/* Guest Selector & Search Submit */}
            <div className="grid grid-cols-3 gap-3 items-end">
              <div className="col-span-1 flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest text-gold-500 font-bold flex items-center gap-1.5">
                  <FaUserFriends /> Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 rounded-xs text-xs text-neutral-200 px-3 py-3.5 focus:outline-none focus:border-gold-400 appearance-none cursor-pointer"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4+</option>
                </select>
              </div>
              <div className="col-span-2">
                <Button type="submit" variant="gold" fullWidth className="py-3.5 font-bold tracking-widest text-xs">
                  DISCOVER STAYS
                </Button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      {/* 3. Featured / Popular Stays */}
      <section className="max-w-7xl mx-auto px-6 pt-36 pb-24">
        <SectionTitle
          title="The Royal Collections"
          subtitle="Sanctuaries of World Heritage"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOTELS_DATA.slice(0, 3).map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/hotels">
            <Button variant="outline" size="md">
              VIEW THE ENTIRE COLLECTION
            </Button>
          </Link>
        </div>
      </section>

      {/* 4. Luxury Services */}
      <section className="bg-neutral-950 border-t border-b border-white/5 py-24 relative overflow-hidden">
        {/* Golden glow */}
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[70%] h-[30%] rounded-full bg-gold-400/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="Imperial Inclusions"
            subtitle="Tailored Beyond Perfection"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service, idx) => {
              const IconComponent = serviceIconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-xs border border-white/5 text-center flex flex-col items-center gap-6 hover:border-gold-400/20 transition-all duration-300 shadow-xl group"
                >
                  <div className="w-14 h-14 rounded-full border border-gold-400/20 flex items-center justify-center text-gold-400 bg-neutral-900 shadow-lg group-hover:bg-gold-400 group-hover:text-black transition-colors duration-500">
                    <IconComponent size={20} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-serif text-lg text-white font-medium group-hover:text-gold-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Elegant Signature Rooms Showcase (using static multiroom selection) */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle
          title="Stately Master Suites"
          subtitle="Signature Sovereign Accommodation"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              hotelId: "royal-crest-london",
              room: HOTELS_DATA[0].rooms[2], // Penthouse
              hotelName: "Royal Crest Mayfair"
            },
            {
              hotelId: "royal-crest-dubai",
              room: HOTELS_DATA[2].rooms[1], // Sky villa
              hotelName: "Royal Crest The Palm"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -25 : 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass-card flex flex-col overflow-hidden border border-white/5 rounded-xs hover:border-gold-400/20 transition-all duration-300"
            >
              <div className="h-80 overflow-hidden relative">
                <img
                  src={item.room.images[0]}
                  alt={item.room.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md border border-gold-400/20 px-3 py-1.5 text-[9px] uppercase tracking-widest text-gold-400">
                  {item.hotelName}
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-white font-normal">{item.room.name}</h3>
                  <span className="text-gold-400 font-serif text-lg font-bold">{formatCurrency(item.room.price)}/night</span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">{item.room.description}</p>
                <div className="flex gap-4 border-t border-white/5 pt-4 text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
                  <span>Size: {item.room.size}</span>
                  <span>Bed: {item.room.bedType}</span>
                </div>
                <Link to={`/hotels/${item.hotelId}`} className="block mt-2">
                  <Button variant="gold" fullWidth className="text-xs font-bold py-2.5">
                    SELECT ACCOMMODATION
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Testimonials Slider */}
      <section className="bg-neutral-950 border-t border-b border-white/5 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle
            title="Connoisseur Reviews"
            subtitle="The Privilege of Presence"
          />

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={30}
            className="pb-16"
          >
            {TESTIMONIALS_DATA.map((test) => (
              <SwiperSlide key={test.id}>
                <div className="text-center flex flex-col items-center gap-6 max-w-3xl mx-auto">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gold-400"
                  />
                  <p className="font-serif text-lg md:text-xl text-neutral-200 italic font-light leading-relaxed">
                    "{test.comment}"
                  </p>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-serif text-sm font-semibold text-white tracking-wider">
                      {test.author}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-bold">
                      {test.title}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 7. Gallery Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle
          title="Stately Showcases"
          subtitle="Captured Visual Luxury"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_DATA.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative aspect-video overflow-hidden rounded-xs border border-white/5 group shadow-lg"
            >
              <img
                src={img}
                alt="Hotel portfolio visual representation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-serif text-gold-400 text-sm tracking-[0.2em] uppercase">ROYAL CREST</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 8. Newsletter Section */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="glass-card border border-gold-400/25 p-8 md:p-16 rounded-xs text-center flex flex-col items-center gap-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px]" />
          
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-500 font-bold">
            The Inner Circle
          </span>
          <h2 className="font-serif text-2xl md:text-4xl text-white font-normal tracking-wide">
            Subscribe to the Sovereign Chronicles
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 max-w-lg leading-relaxed">
            Gain executive access to bespoke destination unveilings, private collection releases, and starlit fine-dining invitations.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Your subscription card has been verified. Welcome to Royal Crest Chronicles.");
            }}
            className="w-full max-w-md flex flex-col sm:flex-row gap-3 pt-4"
          >
            <input
              type="email"
              required
              placeholder="Your Stately Email Address"
              className="flex-1 bg-neutral-900/60 border border-white/10 px-4 py-3 rounded-xs text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-all duration-300"
            />
            <Button type="submit" variant="gold" className="text-[10px] py-3.5 tracking-widest font-bold">
              JOIN THE CIRCLE
            </Button>
          </form>
        </div>
      </section>

    </div>
  </MainLayout>
  );
};

export default HomePage;
