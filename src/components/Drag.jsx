import React, { useState, useEffect, useRef } from "react";

function Popup() {
  const [position, setPosition] = useState({ x: 100, y: 100 });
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
}
