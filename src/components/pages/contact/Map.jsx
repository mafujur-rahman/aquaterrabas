import React from "react";

const Map = () => {
  // Google Maps embed for:
  // 20 Allée des Piboules, Résidence Les Belenos, 13800 Istres, France
  const mapEmbedUrl =
    "https://www.google.com/maps?q=20%20All%C3%A9e%20des%20Piboules%20r%C3%A9sidence%20les%20Belenos%2013800%20Istres%20France&output=embed";

  return (
    <div className="w-full">
      <div className="w-full h-[400px] border border-gray-200 rounded-lg shadow-xl overflow-hidden">
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        />
      </div>
    </div>
  );
};

export default Map;
