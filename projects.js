/* ==========================================================
   EDIT THIS FILE to change your details and add your maps.
   You never need to touch index.html, style.css or script.js.
   ========================================================== */

window.SITE = {
  name: "Ncham Livingston Ankinimbom",
  bio: "Final-year Geography student at the University of Dschang, Cameroon. I make maps and analyse spatial data for marine, climate-risk and sustainability questions.",
  coords: "5.44° N, 10.05° E",
  linkedin: "https://www.linkedin.com/in/ncham-livingston",
  email: "livingstonncham@gmail.com",
  galleryTitle: "Maps and spatial projects",
  footer: "Maps and analysis by Ncham Livingston Ankinimbom."
};

window.PROJECTS = [
     {
    title: "BakassiSea Dashboard: Daily Sea-State Guide for the Bakassi Coast",
    topic: "BakassiSea project",
    description: "A free daily guide with green, yellow and red labels for three points off the Bakassi coast, a tide and currents page from a first-order model, and a climate page. Draft thresholds, not an official safety standard. English and French.",
    area: "Bakassi coast, Cameroon",
    tools: ["Python", "Streamlit", "Open-Meteo", "ANUGA"],
    year: 2026,
    image: "maps/bakassisea-dashboard.png",
    pdf: "",
    link: "bakassisea.streamlit.app"
  },
     {
    title: "BakassiSea: How the Tide Moves Water in the Cross River Estuary",
    topic: "BakassiSea project",
    description: "Modelled tidal currents at spring tide, flood and ebb, in the dry and wet season, from a first-order 2D model (ANUGA). Colour is current speed. Not validated; probably underestimates speeds; tide and river only; not for safety decisions.",
    area: "Cross River estuary and Bakassi coast, Cameroon",
    tools: ["Python", "ANUGA", "GEBCO", "Open-Meteo"],
    year: 2026,
    image: "maps/bakassisea-flood-ebb-bakassi.png",
    pdf: "maps/bakassisea-flood-ebb-bakassi.pdf",
    link: ""
  },
  {
    title: "BakassiSea: One Day of Tidal Currents (animation)",
    topic: "BakassiSea project",
    description: "Animation of 24 hours of tidal currents from the first-order model: water flows out of the estuary mouth on the ebb and back in on the flood. Colour is current speed, not danger.",
    area: "Cross River estuary and Bakassi coast, Cameroon",
    tools: ["Python", "ANUGA"],
    year: 2026,
    image: "maps/bakassisea-tide-animation.gif",
    pdf: "",
    link: ""
  },
     {
    title: "BakassiSea: Climate of the Bakassi Coast",
    topic: "BakassiSea project",
    description: "Month-by-month rain, Cross River flow, waves and the share of CAUTION or AVOID days at three study points, from 30 to 35 years of ERA5, GloFAS and Copernicus wave reanalysis data. Seasonal patterns under draft thresholds, not a forecast; yearly rainfall totals are uncertain.",
    area: "Bakassi coast, Cameroon",
    tools: ["Python", "ERA5", "GloFAS", "Copernicus Marine"],
    year: 2026,
    image: "maps/bakassisea-climate-bakassi.png",
    pdf: "maps/bakassisea-climate-bakassi.pdf",
    link: ""
  },
  {
    title: "BakassiSea: Air Temperature Since 1991",
    topic: "BakassiSea project",
    description: "Annual mean air temperature at the three study points from the ERA5 reanalysis, 1991 to 2025: about +0.2 C per decade. Reanalysis values on a 25 km grid; a 35-year record cannot show the cause. ERA5 rainfall trends were checked and rejected because of known breaks in the series.",
    area: "Bakassi coast, Cameroon",
    tools: ["Python", "ERA5"],
    year: 2026,
    image: "maps/bakassisea-temperature-bakassi.png",
    pdf: "maps/bakassisea-temperature-bakassi.pdf",
    link: ""
  },
    {
    title: "BakassiSea: Mean Surface Currents",
    topic: "BakassiSea project",
    description: "Seven-day mean surface currents (19 to 25 October 2026) from the Copernicus Marine hourly model, with arrows for direction and colour for speed over GEBCO sea-floor depth, and three study points for a daily sea-state guide for small-scale fishers.",
    area: "Bakassi coast, Cameroon",
    tools: ["QGIS", "Copernicus Marine", "Python"],
    year: 2026,
    image: "maps/bakassisea-currents-bakassi.png.png",
    pdf: "maps/bakassisea-currents-bakassi.pdf.pdf",
    link: ""
  }, 
     {
    title: "BakassiSea: Sea-Floor Depth",
    topic: "BakassiSea project",
    description: "Sea-floor depth of the Bakassi coast and estuary mouth from GEBCO 2026, in six depth classes, with the three study points of the BakassiSea daily sea-state guide. The shelf is very shallow near the estuary and deepens toward the south.",
    area: "Bakassi coast, Cameroon",
    tools: ["QGIS", "GEBCO"],
    year: 2026,
    image: "maps/bakassisea-depth-bakassi.png",
    pdf: "maps/bakassisea-depth-bakassi.pdf",
    link: ""
  },
  {
    title: "Bathymetry and Coastal Topography",
    topic: "Marine GIS",
    description: "Seafloor depth and coastal elevation from GEBCO, showing the continental shelf, the deep water south of Bioko Island and the high relief on land.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/bathymetry-gog-cameroon.png",
    pdf: "maps/bathymetry-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Sea Surface Temperature",
    topic: "Marine GIS",
    description: "Sea surface temperature from NASA MODIS-Aqua, showing warmer water along the coast and cooler water offshore to the south.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/sea-surface-temperature-gog-cameroon.png",
    pdf: "maps/sea-surface-temperature-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Chlorophyll-a Concentration",
    topic: "Marine GIS",
    description: "Chlorophyll-a classes from NASA MODIS-Aqua, used as an indicator of biological productivity, with the higher values concentrated near the coast.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/chlorophyll-a-gog-cameroon.png",
    pdf: "maps/chlorophyll-a-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Wind Speed",
    topic: "Marine GIS",
    description: "Wind speed classes from calm to strong, with the strongest winds around south-western Bioko Island and along the south-eastern coast.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/wind-speed-gog-cameroon.png",
    pdf: "maps/wind-speed-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Rainfall Distribution",
    topic: "Marine GIS",
    description: "Rainfall classes from lowest to highest, with the heaviest rainfall over the Cameroon mainland coast.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/rainfall-gog-cameroon.png",
    pdf: "maps/rainfall-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Surface Roughness",
    topic: "Marine GIS",
    description: "Satellite backscatter used as a roughness layer, separating rough land surfaces from the smoother sea and showing the coastline clearly.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/roughness-gog-cameroon.png",
    pdf: "maps/roughness-gog-cameroon.pdf",
    link: ""
  },
  {
    title: "Oil Spill and Backscatter",
    topic: "Marine GIS",
    description: "Satellite backscatter values used to look for dark, low-backscatter patches on the sea surface that can indicate oil slicks.",
    area: "Gulf of Guinea, Cameroon",
    tools: ["ArcGIS Desktop", "Google Earth Engine"],
    year: 2026,
    image: "maps/oil-spill-backscatter-gog-cameroon.png",
    pdf: "maps/oil-spill-backscatter-gog-cameroon.pdf",
    link: ""
  }
];
