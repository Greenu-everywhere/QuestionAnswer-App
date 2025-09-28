import axios from "axios";
import { useState, useEffect } from "react";
const FetchArray = (nextUrl, auth) => {
  const [nextData, setNextData] = useState([]);
  useEffect(() => {
    var options = {
      method: "GET",
      url: nextUrl,
      headers: {
        Accept: "application/json",
        Authorization: `Kakcho ${auth}`,
      },
    };
    axios
      .request(options)
      .then((response) => {
        setNextData(response.data);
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
  }, [nextUrl]);
  return nextData;
};

export default FetchArray;
