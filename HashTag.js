import React from "react";
import { useLocation } from "react-router-dom";
import name from "./name";
import TopQuestions from "./Explore/Components/TopQuestions";
const HashTag = ({ auth }) => {
  const location = useLocation();
  const { data } = location.state;
  console.log(data);
  return (
    <div className="leaderboard">
      <h3>{data.name}</h3>
      <TopQuestions
        url={`${name}/api/v1/category/${data.id}/question/all/`}
        auth={auth}
      />
    </div>
  );
};

export default HashTag;
