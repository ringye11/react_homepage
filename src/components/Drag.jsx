import React, { useState, useEffect, useRef } from "react";

function Drag({ children }) {
  const [position, setPosition] = useState({ x: 500, y: 500 });
  const [dragging, setDragging] = useState(false);
  const [rel, setRel] = useState({ x: 0, y: 0 });
  const popupRef = useRef(null);

  const onMouseDown = (e) => {
    if (e.target.classList.contains("popup_header")) {
      setDragging(true);
      const rect = popupRef.current.getBoundingClientRect();
      setRel({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const onMouseMove = (e) => {
    if (dragging) {
      setPosition({
        x: e.clientX - rel.x,
        y: e.clientY - rel.y,
      });
    }
  };

  const onMouseUp = () => setDragging(false);

  useEffect(() => {
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  });

  return (
    <div
      ref={popupRef}
      className="popup"
      style={{
        position: "absolute",
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div className="popup_header" onMouseDown={onMouseDown}></div>
      {children}
    </div>
  );
}
export default Drag;
