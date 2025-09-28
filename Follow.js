import React from "react";
import axios from "axios";
import name from "./name";
function Follow(id, auth) {
  axios
    .post(`${name}/api/v1/follow/${id}/`, {
      headers: {
        params: { type: 0 },
        Authorization: `Kakcho ${auth}`,
      },
    })
    .then((response) => {
      console.log(response.data, "follow");
    })
    .catch((error) => {
      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
      }
    });
  return "";
}

export default Follow;
