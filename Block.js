import React from "react";
import axios from "axios";
import name from "./name";
function Block(id, auth) {
  axios
    .post(
      `${name}/user/${id}/block/`,
      {},
      {
        params: {},
        headers: {
          Authorization: `Kakcho ${auth}`,
        },
      }
    )
    .then((response) => {
      console.log(response.data, "block");
    })
    .catch((error) => {
      console.log(error);
    });
  return "";
}

export default Block;
