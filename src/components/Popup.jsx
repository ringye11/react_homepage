import React, { useState, useEffect, useRef } from "react";
import Quotes from "./Quotes";
import Hometext from "../Hometext";

const API_KEY = "b83bbafeedceaa5f47f6f4518530ec36";

function Popup() {
  const popupRef = useRef(null);
  const headerRef = useRef(null);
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

  // 드래그
  useEffect(() => {
    const popup = popupRef.current;
    const header = headerRef.current;

    if (!popup || !header) return;
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    const handleMouseDown = (e) => {
      isDragging = true;
      offsetX = e.clientX - popupRef.current.offsetLeft;
      offsetY = e.clientY - popupRef.current.offsetTop;
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const popup = popupRef.current;
      if (!popup) return;

      let newLeft = e.clientX - offsetX;
      let newTop = e.clientY - offsetY;

      const popupWidth = popup.offsetWidth;
      const popupHeight = popup.offsetHeight;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      if (newLeft < 0) newLeft = 0;
      if (newTop < 0) newTop = 0;
      if (newLeft + popupWidth > viewportWidth)
        newLeft = viewportWidth - popupWidth;
      if (newTop + popupHeight > viewportHeight)
        newTop = viewportHeight - popupHeight;

      popup.style.left = `${newLeft}px`;
      popup.style.top = `${newTop}px`;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    header.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      header.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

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
    <div className={`popup ${!visible ? "minimized" : ""}`} ref={popupRef}>
      <div className="popup_header" ref={headerRef}>
        <img className="img" />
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
  );
}

export default Popup;
