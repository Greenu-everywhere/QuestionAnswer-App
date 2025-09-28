import React, { useState, useEffect } from "react";
import axios from "axios";
import a from "../components/Profile/UserInfo.json";
import name from "./name";
const FetchUser = (id, auth) => {
  const [data, setData] = useState(a);
  useEffect(() => {
    var options = {
      method: "GET",
      url: `${name}/api/v1/user/${id}/`,
      headers: {
        Accept: "application/json",
        Authorization: `Kakcho ${auth}`,
      },
    };
    axios
      .request(options)
      .then((response) => {
        setData(response.data);
      })
      .catch(function (error) {
        if (error.response) {
          console.log(error.response.data);
          console.log(error.response.status);
          if (error.response.status === 401) {
            localStorage.removeItem("auth");
          }
        }
      });
  }, []);
  return data;
};

export default FetchUser;
