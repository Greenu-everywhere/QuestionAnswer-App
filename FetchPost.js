import axios from "axios";
import { useState, useEffect } from "react";
const FetchPost = (nextUrl, auth, query) => {
  const [nextData, setNextData] = useState({
    next: nextUrl,
    results: [],
  });
  useEffect(async () => {
    var options = {
      method: "GET",
      url: nextUrl,
      params: query,
      headers: {
        Accept: "application/json",
        Authorization: `Kakcho ${auth}`,
      },
    };
    await axios
      .request(options)
      .then((response) => {
        setTimeout(() => {
          setNextData({
            next: response.data.next,
            results: response.data.results,
          });
        }, 2000);
        console.log(response.data);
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

export default FetchPost;
