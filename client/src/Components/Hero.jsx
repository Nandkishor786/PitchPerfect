import React, { useEffect, useState } from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";
import { Navigate, useNavigate } from "react-router-dom";
import { getUsersCount } from "../services/UserApi";

const Hero = () => {
  const navigate = useNavigate();
  const [userCount, setUserCount] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const count = await getUsersCount();
        setUserCount(count);
      } catch (err) {
        console.error("Failed to fetch users count", err);
      }
    };
    fetchUsers();
  }, []);
  return (
    <div
      id="hero"
      className="flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white"
    >
      {/* group_profile */}
      <motion.div
        initial={{ opacity: 1, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        viewport={{ once: true }} //one time
        className="inline-flex items-center gap-2 sm:gap-3 border border-gray-300 px-2 sm:px-3 py-1.5 pr-3 sm:pr-4 rounded-full flex-wrap justify-center"
      >
        <img
          src={assets.group_profile}
          alt=""
          className="w-14 sm:w-16 md:w-20"
        />
        <p className="text-sm sm:text-base md:text-lg font-medium text-center">
          Trusted by{" "}
          <span className="text-indigo-600 font-bold whitespace-nowrap">
            {" "}
            {userCount !== null ? `${userCount}+` : "many"} people
          </span>
        </p>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl md:text-6xl xl:text-[83px] font-medium xl:leading-95  max-w-5xl"
      >
        Where Founders{" "}
        <span className="bg-gradient-to-r from-[#5044E5] to-[#4d8eca] bg-clip-text text-transparent ">
          and Investors
        </span>{" "}
        Connect.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport={{ once: true }}
        className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 sm:max-w-lg p-3 "
      >
        Discover investors based on your preferences. Pitch smarter. Fund
        faster.
      </motion.p>
      {/* CTA BUTTONS */}
      <div className="grid grid-cols-1 sm:grid-cols-2  gap-5 pb-4  ">
        <button
          onClick={() => navigate("/signup?role=founder")}
          className="bg-primary hover:bg-indigo-800 rounded-xl text-white font-bold text-lg sm:px-6 sm:py-2 py-2 px-6 cursor-pointer  transition-all duration-300 ease-out "
        >
          Join as Founder
        </button>
        <button
          onClick={() => navigate("/signup?role=investor")}
          className="bg-white border-2 border-primary rounded-xl font-bold text-lg sm:px-6 sm:py-2 py-2 px-6 text-primary cursor-pointer hover:bg-white/65   transition-all duration-300 ease-out  focus:outline-none "
        >
          Join as Investor
        </button>
      </div>

      {/* Heroimg */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* {gradient image} */}
        <img
          src={assets.bgImage1}
          className="absolute -top-80 -right-72 sm:-top-100 sm:-right-70 -z-10 dark:hidden"
          alt=""
        />
        <img src={assets.hero_img} alt="" className="w-full max-w-6xl " />
      </motion.div>
    </div>
  );
};

export default Hero;
