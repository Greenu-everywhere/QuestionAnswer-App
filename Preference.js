import React, { useState } from "react";
import "./Preference.css";
import Modal from "react-bootstrap/Modal";
import tick from "../assets/tick.svg";
import FatchArray from "./FetchArray";
import SendData from "./SendData";
import name from "./name";
import { Link } from "react-router-dom";
function Preference({ show, onHide }) {
  const auth1 = localStorage.getItem("auth");
  let auth = JSON.parse(auth1);
  const data = FatchArray(`${name}/api/v1/category/preferences/`, auth);
  const [categories, setCategories] = useState([]);
  const handleClick = () => {
    SendData(
      `${name}/api/v1/category/preferences/`,
      { ids: categories },
      {
        headers: {
          Authorization: `Kakcho ${auth}`,
        },
      }
    );
  };
  return (
    <Modal show={show} fullscreen={true} onHide={onHide}>
      <Modal.Body>
        <div className="preference">
          <div className="top">
            <div>
              <img id="logo" src={tick} />
              Choose any five from the given topic!
            </div>
          </div>
          <div className="bottom">
            {data.map((category, i) => {
              return (
                <div
                  key={i}
                  style={{
                    backgroundImage: `url(${category.icon})`,
                    width: "250px",
                    height: "250px",
                    backgroundRepeat: "no-repeat",
                  }}
                  onClick={() => {
                    if (categories.includes(category.id)) {
                      let filtered = categories.filter((id) => {
                        return id !== category.id;
                      });
                      setCategories(filtered);
                    } else setCategories([...categories, category.id]);
                    console.log(categories);
                  }}
                >
                  {category.name}
                </div>
              );
            })}
          </div>
          {categories.length > 4 && (
            <Link to={"/"}>
              <div className="categories">
                <div
                  className="bottom"
                  onClick={() => {
                    handleClick();
                    onHide();
                    window.location.reload();
                  }}
                >
                  Save
                </div>
              </div>
            </Link>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Preference;
