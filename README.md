# Project 1: Gazetteer

## Introduction

This project is a Gazetteer, a web application that allows users to search for and view information about countries, including their borders, capital city, region, languages, population, country area, currency, and coat of arms.

The map has a number of buttons on the left of the map providing interesting functionality to the user. The first button is for getting a random country from the map. The next six buttons provide information, allowing users to access selected country information, weather, currency, Wikipedia, news, and snapshots.

User can select a country from the dropdown list on the top of the application. After a country is selected, the map will locate the country and show the country border. User can get the country info from the easy buttons.

On loading, the system should be able to determine the current country of the device and locate the country on the map. This is achieved using the JavaScript navigator command.

## Overview of The System Functionality and Layout

### Tech Stack

I use HTML, CSS and JavaScript to create the webpage.
Bootstrap is used for frontend framework, specifically using in responsive navbar. Bootstrap Icons is used to add icons in the application.
jQuery + PHP + AJAX is used for the backend.

### Other Tech To Be Included

Leaflet.js is used for the map component. countryBorders.geo.json is used to create a list of country name and create country borders on the map. Third party APIs such as OpenCage, Open Weather, Geonames, Rest Countries and Open Exchange Rates are used to display country info in the modal overlay. Country info includes country name / Capital City, population, currency / current exchange rate, current weather / weather forecast and wikipedia links. Geonames has several APIs that will also provide nearby points of interest and links to Wikipedia.

### Interface / Design / Layout

It is a one-page, full screen application. It is responsive, meaning the application can be working on mobile and desktop with the appropriate CSS styling. There is a nav bar with a select tag for the countries on the top of the application, and the map takes up all of the rest of available space on screen. Country data is displayed in modal overlay. Use attractive imagery to display flags and currencies and other relevant data.

### Optimising User Experience

L.geoJSON allows adding multiple markers and polylines easily to a FeatureGroup instead of directly on to the map, and the map.fitBounds() function optimise the display of features to the available height and width of the map.
User experience is improved by including Leaflet.markercluster, Leaflet.easyButton and Leaflet.extraMarker. User experience is further improved by including display loader whilst HTML renders, jQuery onload retrieve current location, update map with currently selected country border, AJAX call to PHP routine to OpenCage using location data to return core information, AJAX calls to PHP routines to other API providers using information from OpenCage.

### System Functionality

A nav bar with a select tag for the countries is on the top of the application, user can select a country from the dropdown list. After a country is selected, the map will locate the country and show the country border, it will show the country info in the modal overlay. The country info includes interesting facts and geodata.
Alternatively, user can select a country directly from the map, the map will show the country border and show the country info in the modal overlay.
On loading, the system should be able to determine the current location of the device and display a map highlighting the country that the user is currently in. This may be achieved using the JavaScript navigator command.

<img src="./img/gazetteer-01.jpg" alt="isolated" width="200"/>
<img src="./img/gazetteer-02.jpg" alt="isolated" width="200"/>
<img src="./img/gazetteer-03.jpg" alt="isolated" width="200"/>
