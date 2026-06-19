// ---------------------------------------------------------
// GLOBAL DECLARATIONS
// ---------------------------------------------------------

var map;
var geojson;
var border;
var exchangeRate;
var isoName;
var globalCountryCurrency;
var globalCountryExchangeRate;

// Country select

var selectedIso = "";
var selectedCountry = "";
var selectedCountryNum = 0;

// Custom layers
var capital;
var airport;
var nationalPark;
var beach;
var railwayStation;

// Tile layers

var streets = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  {
    attribution:
      "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012",
  },
);

var satellite = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    attribution:
      "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
  },
);

var basemaps = {
  Streets: streets,
  Satellite: satellite,
};

// Buttons

var randomCountryBtn = L.easyButton("fa-dice fa-xl", function (btn, map) {
  var randomNum = Math.floor(Math.random() * isoName.responseJSON.data.length);
  var randomIso = isoName.responseJSON.data[randomNum][0];
  // var randomCountry = isoName.responseJSON.data[randomNum][1];

  // Set selected country with random ISO2
  $("#countrySelect").val(randomIso).change();
});

var infoBtn = L.easyButton("fa-info fa-xl", function (btn, map) {
  $("#countryInfoModal").modal("show");
});

var weatherBtn = L.easyButton("fa-cloud-sun fa-xl", function (btn, map) {
  $("#weatherModal").modal("show");
});

var currencyBtn = L.easyButton("fa-dollar-sign fa-xl", function (btn, map) {
  $("#currencyModal").modal("show");
});

var wikipediaBtn = L.easyButton("fa-w fa-xl", function (btn, map) {
  $("#wikipediaModal").modal("show");
});

var newsBtn = L.easyButton("fa-newspaper fa-xl", function (btn, map) {
  $("#newsModal").modal("show");
});

var cameraBtn = L.easyButton("fa-camera-retro fa-xl", function (btn, map) {
  $("#snapshotModal").modal("show");
});

// ---------------------------------------------------------
// FUNCTIONS
// ---------------------------------------------------------

// Get country borders geojson for all countries
function getCountryBordersGeoJson() {
  return $.ajax({
    url: "./libs/php/getCountryBordersGeoJson.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

// Get country ISO and name for dropdown menu
function getCountryBordersGeoJsonISOName() {
  return $.ajax({
    url: "./libs/php/getCountryBordersGeoJsonISOName.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

// getCountryBordersGeoJsonBorder is a GET request,
// but it also pass ISO data in the function to return the border polygon
function getCountryBordersGeoJsonBorder(iso) {
  return $.ajax({
    url: "./libs/php/getCountryBordersGeoJsonBorder.php",
    type: "GET",
    dataType: "json",
    data: {
      iso: iso,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

// getExchangeRate is a GET request
function getExchangeRate() {
  return $.ajax({
    url: "./libs/php/getExchangeRate.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getWikipediaSearchCountry(country) {
  if (country == "Bosnia and Herz.") {
    country = "Bosnia and Herzegovina";
  } else if (country == "Central African Rep.") {
    country = "Central African Republic";
  } else if (country == "Czech Rep.") {
    country = "Czech Republic";
  } else if (country == "Dem. Rep. Congo") {
    country = "Democratic Republic of the Congo";
  } else if (country == "Dem. Rep. Korea") {
    country = "North Korea";
  } else if (country == "Dominican Rep.") {
    country = "Dominican Republic";
  } else if (country == "Falkland Is.") {
    country = "Falkland Islands";
  } else if (country == "S. Sudan") {
    country = "South Sudan";
  } else if (country == "Solomon Is.") {
    country = "Solomon Islands";
  } else if (country == "W. Sahara") {
    country = "Western Sahara";
  }
  // Remove dot from country name
  var removeDotCountryName = country.replace(/\./g, "");
  // Replace spaces with dashes
  var dashedCountryName = removeDotCountryName.replace(/\s+/g, "-");
  return $.ajax({
    url: "./libs/php/getWikipediaSearchCountry.php",
    type: "GET",
    dataType: "json",
    data: {
      country: dashedCountryName,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getWeather(lat, lng) {
  return $.ajax({
    url: "./libs/php/getWeather.php",
    type: "GET",
    dataType: "json",
    data: {
      lat: lat,
      lng: lng,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getPexelsImg(searchItem) {
  // Remove dot from country name
  var removeDotFromSearchItem = searchItem.replace(/\./g, "");
  // Replace spaces with dashes
  var dashedSearchItem = removeDotFromSearchItem.replace(/\s+/g, "-");
  return $.ajax({
    url: "./libs/php/getPexelsImg.php",
    type: "GET",
    dataType: "json",
    data: {
      searchItem: dashedSearchItem,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getLocationInfoFromLatLong(lat, lng) {
  return $.ajax({
    url: "./libs/php/getLocationInfoFromLatLong.php",
    type: "GET",
    dataType: "json",
    data: {
      lat: lat,
      lng: lng,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getCapitalMarker() {
  return $.ajax({
    url: "./libs/php/getCapitalMarker.php",
    type: "GET",
    dataType: "json",
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getMarkers(searchItem, iso, maxRows) {
  return $.ajax({
    url: "./libs/php/getMarkers.php",
    type: "GET",
    dataType: "json",
    data: {
      searchItem: searchItem,
      iso: iso,
      maxRows: maxRows,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getGNews(searchItem) {
  // Remove dot from country name
  var removeDotFromSearchItem = searchItem.replace(/\./g, "");
  // Replace spaces with dashes
  var dashedSearchItem = removeDotFromSearchItem.replace(/\s+/g, "-");
  // Add double quotes to the search item
  var doubleQuotesSearchItem = '"' + dashedSearchItem + '"';
  return $.ajax({
    url: "./libs/php/getGNews.php",
    type: "GET",
    dataType: "json",
    data: {
      searchItem: doubleQuotesSearchItem,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

function getRestCountryInfo(iso) {
  return $.ajax({
    url: "./libs/php/getRestCountryInfo.php",
    type: "GET",
    dataType: "json",
    data: {
      iso: iso,
    },
    success: function (data) {
      // console.log(JSON.stringify(data));
    },
    error: function (xhr, status, error) {
      // console.log(error);
    },
  });
}

// Style for selected country
function style(feature) {
  return {
    fillColor: "lightgreen",
    weight: 1,
    opacity: 1,
    color: "black",
    fillOpacity: 0.4,
  };
}

// Function to handle mouseover and mouseout events for selected country
function onEachFeature(feature, layer) {
  layer.on({
    click: openModal,
  });
}

// Function to open the country data modal
function openModal(e) {
  // Show country info modal
  $("#countryInfoModal").modal("show");

  // Move to the center of the country
  map.fitBounds(e.target.getBounds());
}

function calcResult() {
  $("#toAmount1").val(
    numeral($("#fromAmount1").val() * $("#exchangeRateSelect1").val()).format(
      "0,0.00",
    ),
  );
}

function createBorder(iso) {
  // Get country border with selected ISO from the dropdown menu
  border = getCountryBordersGeoJsonBorder(iso);

  $.when(border).done(function () {
    // Remove previous geojson
    if (geojson) {
      map.removeLayer(geojson);
    }
    // Add new geojson and change the country border color
    geojson = L.geoJson(border.responseJSON, {
      style: style,
      onEachFeature: onEachFeature,
    }).addTo(map);

    // Move to the center of the country
    map.fitBounds(geojson.getBounds());
  });
}

function loadCountryDataModal(iso, country) {
  // console.log("Loading Country Data ...");
  // Show pre load modal
  $("#countryInfoModalPreLoad").show();
  $("#weatherModalPreLoad").show();
  $("#currencyModalPreLoad").show();
  $("#wikipediaModalPreLoad").show();
  $("#newsModalPreLoad").show();
  $("#snapshotModalPreLoad").show();

  // Show country flag
  var countryFlag = "https://flagsapi.com/" + iso + "/flat/64.png";
  $("#countryFlag").attr("src", countryFlag);

  // Show country name
  $("#countryName").text(country);

  // Get REST country info
  var restCountryInfo = getRestCountryInfo(iso);

  // Get country wikipedia
  var countryWikipedia = getWikipediaSearchCountry(country);

  // Get country pexels image
  var pexelsImg = getPexelsImg(country);

  $.when(restCountryInfo, countryWikipedia, pexelsImg).done(function () {
    // console.log(
    //   "restCountryInfo.responseJSON.data",
    //   restCountryInfo.responseJSON.data
    // );
    // console.log(
    //   "countryWikipedia.responseJSON.data",
    //   countryWikipedia.responseJSON.data
    // );
    // console.log("pexelsImg.responseJSON", pexelsImg.responseJSON);

    // Get country capital, population, area, region, subregion, currency symbol, coat of arms, currency name, languages
    var countryCapital = restCountryInfo.responseJSON.data[0].capital[0];
    // Format the number with commas
    var countryPopulation = Number(
      restCountryInfo.responseJSON.data[0].population,
    ).toLocaleString();
    var countryArea = Number(
      restCountryInfo.responseJSON.data[0].area,
    ).toLocaleString();
    var countryRegion = restCountryInfo.responseJSON.data[0].region;
    var countrySubregion = restCountryInfo.responseJSON.data[0].subregion;
    var countryLanguages = Object.values(
      restCountryInfo.responseJSON.data[0].languages,
    );
    // Get country currency
    var countryCurrency = Object.keys(
      restCountryInfo.responseJSON.data[0].currencies,
    )[0];
    // Set global country currency
    globalCountryCurrency = countryCurrency;

    var countryCurrencyName = Object.values(
      restCountryInfo.responseJSON.data[0].currencies,
    )[0].name;

    var countryCurrencySymbol = Object.values(
      restCountryInfo.responseJSON.data[0].currencies,
    )[0].symbol;

    var countryCurrencyDisplayName =
      countryCurrencyName + ", " + countryCurrency;
    var countryCoatOfArms = restCountryInfo.responseJSON.data[0].coatOfArms.png;

    // Rounded to 3 decimal places
    var countryExchangeRateNumber = Number(
      exchangeRate.responseJSON[countryCurrency],
    ).toFixed(2);

    var countryExchangeRateText = "1 USD Equals " + countryExchangeRateNumber;
    // Set global country exchange rate
    globalCountryExchangeRate = countryExchangeRateNumber;

    var countryCurrencyText = "Enter " + countryCurrency + " Amount";

    var countrySummary = countryWikipedia.responseJSON.data.summary;
    var countryWikipediaUrl =
      "https://" + countryWikipedia.responseJSON.data.wikipediaUrl;
    var countryFlagIcon = restCountryInfo.responseJSON.data[0].flag;
    var countryFlagDetails = "No Flag Details";
    if (restCountryInfo.responseJSON.data[0].flags.alt) {
      countryFlagDetails = restCountryInfo.responseJSON.data[0].flags.alt;
    }

    // var countryLat = countryWikipedia.responseJSON.data.lat;
    // var countryLng = countryWikipedia.responseJSON.data.lng;

    // Country capital lat long can be found in Rest Country Info
    var countryCapitalLat =
      restCountryInfo.responseJSON.data[0].capitalInfo.latlng[0];
    var countryCapitalLng =
      restCountryInfo.responseJSON.data[0].capitalInfo.latlng[1];

    // Show capital, continent, population and currency, exchange rate, summary, flag description, wikipedia url, image
    $("#capital").text(countryCapital);
    $("#region").text(countryRegion);
    $("#subregion").text(countrySubregion);
    $("#languages").text(countryLanguages.join(", "));
    $("#population").text(countryPopulation);
    $("#area").text(countryArea);
    $("#coatOfArms").attr("src", countryCoatOfArms);
    $("#currency").text(countryCurrency);
    $("#currencySymbol").text(countryCurrencySymbol);
    $("#currencyName, #currencyName2").text(countryCurrencyDisplayName);
    $("#exchangeRate").text(countryExchangeRateText);
    $("#currencyCountryInput").attr("placeholder", countryCurrencyText);
    $("#countrySummary").text(countrySummary);
    $("#countryWikipediaUrl").attr("href", countryWikipediaUrl);
    $("#countryFlagIcon1, #countryFlagIcon2").text(countryFlagIcon);
    $("#countryFlagDetails").text(countryFlagDetails);

    // Set exchange rate in currency modal
    $("#exchangeRateSelect1 option")
      .filter(function () {
        return $(this).text() === countryCurrency;
      })
      .prop("selected", true);
    $("#exchangeRateSelect1").change();

    // Show country snapshot
    for (i = 0; i < 5; i++) {
      var countryImgTitle = "";
      if (pexelsImg.responseJSON.data.photos[i].alt) {
        countryImgTitle = pexelsImg.responseJSON.data.photos[i].alt;
      }
      var countryImg = pexelsImg.responseJSON.data.photos[i].src.original;
      $("#countryImgTitle" + i).text(countryImgTitle);
      $("#countryImg" + i).attr("src", countryImg);
    }

    // Get weather
    var weather = getWeather(countryCapitalLat, countryCapitalLng);

    $.when(weather).done(function () {
      // console.log("Weather: ", weather.responseJSON);

      // Set weather modal title
      $("#weatherModalTitle").text(countryCapital + ", " + country);
      // Set weather modal last updated
      var weatherLastUpdated = new Date(
        weather.responseJSON.data.current.last_updated_epoch * 1000,
      ).toString("HH:mm, dS MMM");

      // Current weather
      var currentTemperatureMax =
        weather.responseJSON.data.forecast.forecastday[0].day.maxtemp_c.toFixed(
          0,
        );
      var currentTemperatureMin =
        weather.responseJSON.data.forecast.forecastday[0].day.mintemp_c.toFixed(
          0,
        );
      var currentWeather =
        weather.responseJSON.data.forecast.forecastday[0].day.condition.text;
      var currentWeatherImg =
        weather.responseJSON.data.forecast.forecastday[0].day.condition.icon;

      $("#currentTemperatureMax").text(currentTemperatureMax);
      $("#currentTemperatureMin").text(currentTemperatureMin);
      $("#currentWeather").text(currentWeather);
      $("#currentWeatherImg").attr("src", currentWeatherImg);

      $("#weatherLastUpdated").text(weatherLastUpdated);

      // Tomorrow and day after tomorrow weather
      for (i = 1; i <= 2; i++) {
        var tomorrowDate = Date.parse(
          weather.responseJSON.data.forecast.forecastday[i].date,
        ).toString("ddd dS");
        var tomorrowTemperatureMax =
          weather.responseJSON.data.forecast.forecastday[
            i
          ].day.maxtemp_c.toFixed(0);
        var tomorrowTemperatureMin =
          weather.responseJSON.data.forecast.forecastday[
            i
          ].day.mintemp_c.toFixed(0);
        var tomorrowWeather =
          weather.responseJSON.data.forecast.forecastday[i].day.condition.text;
        var tomorrowWeatherImg =
          weather.responseJSON.data.forecast.forecastday[i].day.condition.icon;

        $("#DateIndex" + i).text(tomorrowDate);
        $("#temperatureMaxIndex" + i).text(tomorrowTemperatureMax);
        $("#temperatureMinIndex" + i).text(tomorrowTemperatureMin);
        $("#weatherIndex" + i).text(tomorrowWeather);
        $("#weatherImgIndex" + i).attr("src", tomorrowWeatherImg);
      }
    });

    // Get country news
    var countryNews = getGNews(country);

    $.when(countryNews).done(function () {
      // console.log(
      //   "countryNews.responseJSON.data",
      //   countryNews.responseJSON.data
      // );

      // Show 10 news
      for (i = 0; i < 10; i++) {
        $("#newsTitle" + i).text(countryNews.responseJSON.data[i].title);
        $("#newsContent" + i).text(countryNews.responseJSON.data[i].content);
        $("#newsImage" + i).attr("src", countryNews.responseJSON.data[i].image);
        $("#newsUrl" + i).attr("href", countryNews.responseJSON.data[i].url);
      }
    });

    // Get country capital marker, airport marker, national park marker, popular beach marker, railway station marker

    var airportMarkerArrayData = getMarkers("airport", iso, 80);
    var nationalParkMarkerArrayData = getMarkers("national-park", iso, 80);
    var beachMarkerArrayData = getMarkers("beach", iso, 100);
    var railwayStationMarkerArrayData = getMarkers("railway-station", iso, 200);

    $.when(
      airportMarkerArrayData,
      nationalParkMarkerArrayData,
      beachMarkerArrayData,
      railwayStationMarkerArrayData,
    ).done(function () {
      // Save custom layers states (Save previous layer control settings)
      var customLayersStates = [];
      var checks = document.querySelectorAll('[type = "checkbox"]'),
        i;
      for (i = 0; i < checks.length; i++) {
        customLayersStates.push(checks[i].checked);
      }

      // Remove overlay in layerControl & remove markers from map if selectedCountryNum > 0
      if (selectedCountryNum > 0) {
        layerControl.removeLayer(capital);
        layerControl.removeLayer(airport);
        layerControl.removeLayer(nationalPark);
        layerControl.removeLayer(beach);
        layerControl.removeLayer(railwayStation);
        map.removeLayer(capital);
        map.removeLayer(airport);
        map.removeLayer(nationalPark);
        map.removeLayer(beach);
        map.removeLayer(railwayStation);
      }

      // Prepare capital marker with extra markers
      var capitalExtraMarker = L.ExtraMarkers.icon({
        prefix: "fa",
        markerColor: "blue",
        shape: "square",
        iconColor: "white",
        icon: "fa-flag",
      });

      var countryCapitalMarker = L.marker(
        [countryCapitalLat, countryCapitalLng],
        { icon: capitalExtraMarker },
      );
      countryCapitalMarker.bindPopup(countryCapital);

      capital = L.layerGroup([countryCapitalMarker]);

      // Prepare airport markers wuth extra markers
      var airportExtraMarker = L.ExtraMarkers.icon({
        prefix: "fa",
        markerColor: "green",
        shape: "square",
        iconColor: "white",
        icon: "fa-plane",
      });

      var airportMarkerCluster = L.markerClusterGroup();
      $.each(airportMarkerArrayData.responseJSON.data, function (i, item) {
        var airportMarker = L.marker([item[1], item[2]], {
          icon: airportExtraMarker,
        });
        airportMarker.bindPopup(item[0]);
        airportMarkerCluster.addLayer(airportMarker);
      });

      airport = L.layerGroup([airportMarkerCluster]);

      // Prepare national park markers with extra markers
      var nationalParkExtraMarker = L.ExtraMarkers.icon({
        prefix: "fa",
        markerColor: "green-light",
        shape: "square",
        iconColor: "white",
        icon: "fa-tree",
      });

      var nationalParkMarkerCluster = L.markerClusterGroup();
      $.each(nationalParkMarkerArrayData.responseJSON.data, function (i, item) {
        var nationalParkMarker = L.marker([item[1], item[2]], {
          icon: nationalParkExtraMarker,
        });
        nationalParkMarker.bindPopup(item[0]);
        nationalParkMarkerCluster.addLayer(nationalParkMarker);
      });

      nationalPark = L.layerGroup([nationalParkMarkerCluster]);

      // Prepare beach markers with extra markers
      var beachExtraMarker = L.ExtraMarkers.icon({
        prefix: "fa",
        markerColor: "blue-dark",
        shape: "square",
        iconColor: "white",
        icon: "fa-umbrella-beach",
      });

      var beachMarkerCluster = L.markerClusterGroup();
      $.each(beachMarkerArrayData.responseJSON.data, function (i, item) {
        var beachMarker = L.marker([item[1], item[2]], {
          icon: beachExtraMarker,
        });
        beachMarker.bindPopup(item[0]);
        beachMarkerCluster.addLayer(beachMarker);
      });

      beach = L.layerGroup([beachMarkerCluster]);

      // Prepare railway station markers with extra markers
      var railwayStationExtraMarker = L.ExtraMarkers.icon({
        prefix: "fa",
        markerColor: "orange",
        shape: "square",
        iconColor: "white",
        icon: "fa-train",
      });

      var railwayStationMarkerCluster = L.markerClusterGroup();
      $.each(
        railwayStationMarkerArrayData.responseJSON.data,
        function (i, item) {
          var railwayStationMarker = L.marker([item[1], item[2]], {
            icon: railwayStationExtraMarker,
          });
          railwayStationMarker.bindPopup(item[0]);
          railwayStationMarkerCluster.addLayer(railwayStationMarker);
        },
      );

      railwayStation = L.layerGroup([railwayStationMarkerCluster]);

      var overlayMaps = {
        Capital: capital,
        Airport: airport,
        "National Park": nationalPark,
        Beach: beach,
        "Railway Station": railwayStation,
      };

      if (selectedCountryNum == 0) {
        // Initialize layerControl
        layerControl = L.control.layers(basemaps, overlayMaps).addTo(map);
        // Add markers on map once the website is loaded
        map.addLayer(capital);
        map.addLayer(airport);
      } else {
        // Show markers with previous layer control settings with customLayersStates
        if (customLayersStates[0] == true) {
          map.addLayer(capital);
        }
        if (customLayersStates[1] == true) {
          map.addLayer(airport);
        }
        if (customLayersStates[2] == true) {
          map.addLayer(nationalPark);
        }
        if (customLayersStates[3] == true) {
          map.addLayer(beach);
        }
        if (customLayersStates[4] == true) {
          map.addLayer(railwayStation);
        }

        // Update overlay to layerControl
        layerControl.addOverlay(capital, "Capital");
        layerControl.addOverlay(airport, "Airport");
        layerControl.addOverlay(nationalPark, "National Park");
        layerControl.addOverlay(beach, "Beach");
        layerControl.addOverlay(railwayStation, "Railway Station");
      }
      selectedCountryNum++;

      // console.log("Country Data Loaded");

      // Fade out Modal Pre Load
      $("#countryInfoModalPreLoad").fadeOut(300);
      $("#weatherModalPreLoad").fadeOut(300);
      $("#currencyModalPreLoad").fadeOut(300);
      $("#wikipediaModalPreLoad").fadeOut(300);
      $("#newsModalPreLoad").fadeOut(300);
      $("#snapshotModalPreLoad").fadeOut(300);
      // Fade out Website Pre Load
      $("#websitePreLoad").fadeOut(300);
    });
  });
}

// ---------------------------------------------------------
// EVENT HANDLERS
// ---------------------------------------------------------

// initialise and add controls once DOM is ready

$(document).ready(function () {
  // Set view to center of map
  map = L.map("map", {
    layers: [streets],
  }).setView([0, 0], 2);

  // layerControl = L.control.layers(basemaps).addTo(map);

  // Add easy buttons

  randomCountryBtn.addTo(map);

  infoBtn.addTo(map);

  weatherBtn.addTo(map);

  currencyBtn.addTo(map);

  wikipediaBtn.addTo(map);

  newsBtn.addTo(map);

  cameraBtn.addTo(map);

  // Get countries ISO and name for dropdown menu
  isoName = getCountryBordersGeoJsonISOName();

  // Get exchange rate for all countries
  exchangeRate = getExchangeRate();

  // Append country select options
  // Use $.when to wait for the response from the server
  $.when(isoName, exchangeRate).done(function () {
    // console.log("isoName.responseJSON.data: ", isoName.responseJSON.data);
    // console.log("exchangeRate: ", exchangeRate.responseJSON);
    $.each(isoName.responseJSON.data, function (i, item) {
      $("#countrySelect").append(
        $("<option>", {
          value: item[0],
          text: item[1],
        }),
      );
    });

    $.each(exchangeRate.responseJSON, function (key, val) {
      $("#exchangeRateSelect1").append(
        $("<option>", {
          value: val,
          text: key,
        }),
      );
    });

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          // Get current location latitude and longitude
          var currentLat = position.coords.latitude;
          var currentLng = position.coords.longitude;

          // Get current location info
          var currentLocationInfo = getLocationInfoFromLatLong(
            currentLat,
            currentLng,
          );
          $.when(currentLocationInfo).done(function () {
            // console.log(
            //   "currentLocationInfo.responseJSON.data: ",
            //   currentLocationInfo.responseJSON.data,
            // );

            // Get current location ISO and country
            var currentLocationIso =
              currentLocationInfo.responseJSON.data.results[0].components[
                "ISO_3166-1_alpha-2"
              ];

            // Set selected country with current location ISO2
            $("#countrySelect").val(currentLocationIso).change();
          });
        },
        function () {
          // console.log("Error getting current location");
        },
      );
    }
  });
});

// Select a country from the dropdown menu will trigger the following events
// 1. Get country border with selected ISO from the dropdown menu
// 2. Remove previous geojson
// 3. Add new geojson and change the country border color
// 4. Move to the center of the country
// 5. Show country data modal if the checkbox is checked

$("#countrySelect").change(function () {
  selectedIso = $(this).val();
  // console.log(selectedIso);
  selectedCountry = $(this).find("option:selected").text();
  // console.log(selectedCountry);

  createBorder(selectedIso);
  loadCountryDataModal(selectedIso, selectedCountry);
});

// Country info modal
$("#closeCountryInfoModal, #closeCountryInfoModalBottom").click(function () {
  $("#countryInfoModal").modal("hide");
});

// Close weather modal
$("#closeWeatherModal, #closeWeatherModalBottom").click(function () {
  $("#weatherModal").modal("hide");
});

// Close Wikipedia modal
$("#closeWikipediaModal, #closeWikipediaModalBottom").click(function () {
  $("#wikipediaModal").modal("hide");
});

// Close currency modal
$("#closeCurrencyModal, #closeCurrencyModalBottom").click(function () {
  $("#currencyModal").modal("hide");
});

// Close news modal
$("#closeNewsModal, #closeNewsModalBottom").click(function () {
  $("#newsModal").modal("hide");
});

// Close snapshot modal
$("#closeSnapshotModal, #closeSnapshotModalBottom").click(function () {
  $("#snapshotModal").modal("hide");
});

$("#fromAmount1").on("keyup", function () {
  calcResult();
});

$("#fromAmount1").on("change", function () {
  calcResult();
});

$("#exchangeRateSelect1").on("change", function () {
  calcResult();
});
