import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./App.css";
import "./index.css";
import Container from "@mui/material/Container";
// react
import { useState, useEffect } from "react";
// material ui
// import { red } from "@mui/material/colors";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
// external libraries
import axios from "axios";
import moment from "moment";
import i18next from "i18next";
// import "moment/locale/ar"; // import Arabic locale for moment.js
moment.locale("ar");
i18next.init({
  lng: "ar", // if you're using a language detector, do not define the lng option
  debug: true,
  resources: {
    ar: {
      translation: {
        max: "الكبرى",
        min: "الصغرى",
        "Loading...": "جار التحميل...",
        "weather icon": "أيقونة الطقس",
        "broken clouds": "غيوم متفرقة",
      },
    },
  },
});
type WeatherData = {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
};

const theme = createTheme({
  typography: {
    fontFamily: ["IBM Plex Sans Arabic"].join(","),
  },
});

// let cancelAxios = null;

function App() {
  const [dateAndTime, setDateAndTime] = useState(
    moment().format("YYYY-MM-DD HH:mm:ss"),
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("ar");
  const dirction = language === "ar" ? "rtl" : "ltr";
  useEffect(() => {
    const controller = new AbortController();

    axios
      .get<WeatherData>("https://api.openweathermap.org/data/2.5/weather", {
        params: {
          lat: 24.68773,
          lon: 46.72185,
          appid: "acecbfdd5957c37c3f6978b7352ecbcc",
          units: "metric",
          lang: language,
        },
        signal: controller.signal,
      })
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });

    return () => controller.abort();
  }, [language]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDateAndTime(moment().format("YYYY-MM-DD HH:mm:ss"));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container
          maxWidth="sm"
          style={{
            display: "flex",
            flexDirection: "column",
            // justifyContent: "flex-start",
            height: "100vh",
            justifyContent: "center",
            alignItems: "center",
            // backgroundColor: "rgb(28 52 91/36%)",
          }}
        >
          {/* container */}
          <div dir={dirction} >
            <Card
              sx={{
                minWidth: 450,
                backgroundColor: "rgb(28 52 91/36%)",
                color: "white",
                direction: dirction,
                boxShadow: "0 11px 1px 0px rgb(0 0 0 /5%)",
                borderRadius: ".3rem",
              }}
            >
              <CardActionArea>
                <CardContent>
                  {/* city and date */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      gap: "1rem",
                    }}
                  >
                    <Typography variant="h3" gutterBottom>
                      {weather?.name ?? "الرياض"}
                      {/* {i18next.t('hallo world')} */}
                    </Typography>
                    <Typography
                      variant="h6"
                      style={{ fontWeight: "initial" }}
                      gutterBottom
                    >
                      {dateAndTime}
                    </Typography>
                  </div>
                  {/* city and date */}
                  <hr />
                  {/* weather icon and temperature */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: " 0 1rem",
                    }}
                  >
                    {/* weather content */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                      }}
                    >
                      {/* number and icon */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          // justifyContent: "center",
                          // gap: ".5rem",
                        }}
                      >
                        <Typography
                          variant="h2"
                          gutterBottom
                          style={{ margin: ".2rem 0", fontWeight: "normal" }}
                        >
                          {weather !== null
                            ? `${Math.round(weather.main.temp)}°C`
                            : "Loading..."}
                        </Typography>
                        <img
                          src={`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon ?? "10d"}@2x.png`}
                          alt={
                            weather?.weather?.[0]?.description ?? "weather icon"
                          }
                        />
                      </div>
                      {/*== number and icon ==*/}

                      {/* situation of weather */}
                      <div>
                        <Typography variant="h6" gutterBottom>
                          {weather?.weather?.[0]?.description ??
                            "broken clouds"}
                        </Typography>
                      </div>
                      {/*== situation of weather ==*/}

                      {/* max and min */}
                      <div>
                        <Typography
                          style={{
                            display: "flex",
                            gap: ".5rem",
                            // fontWeight: "initial",
                            // fontSize: "1px",
                          }}
                          variant="h6"
                          gutterBottom
                        >
                          {i18next.t("max")}:
                          {weather !== null
                            ? `${Math.round(weather.main.temp_max)}`
                            : "Loading..."}
                          <div>|</div>
                          {i18next.t("min")}:
                          {weather !== null
                            ? `${Math.round(weather.main.temp_min)}`
                            : "Loading..."}
                        </Typography>
                      </div>
                      {/*== max and min ==*/}
                    </div>
                    {/*== weather content ==*/}

                    {/* weather icon */}
                    <div>
                      <CloudIcon style={{ fontSize: "150" }} />
                    </div>
                    {/*== weather icon ==*/}
                  </div>
                  {/* weather icon and temperature */}

                  {/* <Typography gutterBottom variant="h5" component="div">
                  Lizard
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Lizards are a widespread group of squamate reptiles, with over
                  6,000 species, ranging across all continents except Antarctica
                </Typography> */}
                </CardContent>
              </CardActionArea>
            </Card>
            <Button
              variant="text"
              style={{
                marginTop: ".5rem",
                color: "white",
                fontWeight: "initial",
                fontSize: ".7rem",
              }}
              onClick={() => {
                setLanguage(i18next.language === "ar" ? "en" : "ar");
                i18next.changeLanguage(i18next.language === "ar" ? "en" : "ar");
              }}
            >
              {i18next.language === "ar" ? "الانكليزي" : "Arabic"}
            </Button>
          </div>
          {/* container */}
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
