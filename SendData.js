import React, { useState, useEffect } from "react";
import axios from "axios";

function SendData(url, data, quary) {
  let res = "";
  axios
    .post(url, data, quary)
    .then((response) => {
      console.log(response.data, 1);
      return "";
    })
    .catch((error) => {
      console.log(error);
    });
}

export default SendData;
