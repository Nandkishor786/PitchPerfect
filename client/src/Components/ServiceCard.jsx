import React from "react";
import { motion } from "motion/react";

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      className=" w-full min-h-[190px] rounded-xl border border-gray-200 dark:border-gray-700 
             shadow-lg dark:shadow-white/10 
             bg-white dark:bg-gray-900 
             transition-all duration-300 
             hover:shadow-xl hover:-translate-y-1"
    >
      {/* Card Content */}
      <div className="flex items-center gap-10 px-4 h-full">
        {/* Icon */}
        <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
          <img
            src={service.icon}
            alt=""
            className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
          />
        </div>

        {/* Text */}
        <div className="flex-1 space-y-1">
          <h3 className="font-bold text-lg leading-tight">{service.title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
