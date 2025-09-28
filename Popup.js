import React from "react";
import ReactDOM from "react-dom";
import "./Popup.css";
function Popup({ children, trigger, setTrigger }) {
  if (!trigger) return null;
  return ReactDOM.createPortal(
    <>
      <div
        className="overlay"
        onClick={() => {
          
        }}
      />
      <div className="popup">{children}</div>
    </>,
    document.getElementById("portal")
  );
}

export default Popup;
