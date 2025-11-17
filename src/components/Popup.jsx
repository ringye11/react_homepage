import React, { useState, useEffect } from "react";
import Quotes from "./Quotes";
import Hometext from "../Hometext";
import Drag from "./Drag";

const API_KEY = "b83bbafeedceaa5f47f6f4518530ec36";

function Popup() {
  const [visible, setVisible] = useState(true);
  const [activeTab, setActiveTab] = useState("home");
  const [time, setTime] = useState("");
  const [weather, setWeather] = useState({ temp: "", city: "" });
  const [dark, setDark] = useState(
    localStorage.getItem("dark_mode") === "enabled"
  );
  const startDrag = () => {};
  const maximize = () => {};
  const closedPopup = () => {};

  // 시계
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setTime(`${hours}:${minutes}:${seconds}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 날씨
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&appid=${API_KEY}&units=metric`;
        fetch(url)
          .then((res) => res.json())
          .then((data) =>
            setWeather({
              temp: `${data.weather[0].main} / ${data.main.temp}`,
              city: data.name,
            })
          );
      },
      () => alert("Can't find you. No weather for you.")
    );
  }, []);

  // 다크모드
  useEffect(() => {
    document.body.classList.toggle("dark_mode", dark);
    localStorage.setItem("dark_mode", dark ? "enabled" : "disabled");
  }, [dark]);

  return (
    <Drag>
      <div className={`popup ${!visible ? "minimized" : ""}`}>
        <div className="popup_header" onMouseDown={startDrag}>
          <image className="img" />
          <span className="title">oㅅo</span>
          <div className="btn_group">
            <button
              className="popup_btn"
              onClick={() => {
                setVisible(!visible);
              }}
            >
              ㅡ
            </button>
            <button className="popup_btn" onClick={maximize}>
              ㅁ
            </button>
            <button className="popup_btn" onClick={closedPopup}>
              x
            </button>
          </div>
        </div>

        {visible && (
          <div className="popup_body">
            <div className="popup_middle1">
              <div className="btn_group">
                <button
                  className="popup_btn"
                  onClick={() => setActiveTab("home")}
                >
                  Home
                </button>
                <button
                  className="popup_btn"
                  onClick={() => setActiveTab("dairy")}
                >
                  Dairy
                </button>
                <button
                  className="popup_btn"
                  onClick={() => setActiveTab("guest")}
                >
                  Guest
                </button>
              </div>
            </div>

            <div className="popup_middle2">
              {activeTab === "home" && (
                <div className="popup_contents">
                  <h2 id="clock">{time}</h2>
                  <div id="weather">
                    <span>{weather.temp}</span>
                    <span>{weather.city}</span>
                  </div>
                  <button onClick={() => setDark(!dark)}>Theme</button>
                  <Hometext />
                </div>
              )}
              {activeTab === "dairy" && <div>Dairy</div>}
              {activeTab === "guest" && <div>guest</div>}
            </div>
          </div>
        )}
        {visible && (
          <div className="popup_footer">
            <Quotes />
          </div>
        )}
      </div>
    </Drag>
  );
}

export default Popup;
