import axios from "axios";
import { API_KEY } from "../constants";

const foreCastEndPoint = (params) =>
  `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${params.cityName}&days=${params.days}`;
const LocationEndpoint = (params) =>
  `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${params.cityName}`;

const apiCall = async (endPoint) => {
  const options = {
    method: "GET",
    url: endPoint,
  };
  try {
    const response = await axios.request(options);
    return response;
  } catch (error) {
    console.log("Error in API call", error.message);
    return null;
  }
};

export const fetchWeatherForecast = (params) => {
  return apiCall(foreCastEndPoint(params));
};

export const fetchLocations = (params) => {
  return apiCall(LocationEndpoint(params));
};
