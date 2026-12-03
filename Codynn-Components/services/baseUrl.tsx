let BASE_API_URL: string = "";
if (process.env.NODE_ENV == "production")
  BASE_API_URL = "https://api.codynn.com/api";
else if (process.env.NODE_ENV == "development")
  BASE_API_URL = "https://api.codynn.com/api";
// BASE_API_URL = "http://localhost:1337/api";
export default BASE_API_URL;
