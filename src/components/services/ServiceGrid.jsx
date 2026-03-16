// src/components/services/ServicesGrid.jsx
import React from "react";
import ServiceCard from "./ServiceCard";

const ServicesGrid = ({ services = [], exploreLabel }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {services.map((service, index) => (
        <ServiceCard
          key={`${service.title || "service"}-${index}`}
          service={service}
          index={index}
          exploreLabel={exploreLabel}
        />
      ))}
    </div>
  );
};

export default ServicesGrid;
