import "./App.css";
import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import Profile from "./components/Profile/Profile";
import Explore from "./components/Explore/Explore";
import Events from "./components/Events/Events";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Notification from "./components/Notification/Notification";
import Popup from "./components/Popup";
import FetchUser from "./components/FetchUser";
import DpPopup from "./components/DpPopup/DpPopup";
import Leaderboard from "./components/DpPopup/Leaderboard";
import Wallet from "./components/DpPopup/Wallet";
import Search from "./components/Search/Search";
import UserAuthrization from "./components/UserAuthrization/UserAuthrization";
import Help from "./components/Help/Help";
import HashTag from "./components/HashTag";
import PastEvent from "./components/Events/Components/PastEvent";
import Preference from "./components/Preference";
function App() {
  const [userid, setUserid] = useState("624fa95e-9775-4d63-82fa-fde86827d859");
  const [notificationTrigger, setNotificationTrigger] = useState(false);
  const [dpTrigger, setDpTrigger] = useState(false);
  const [searchTrigger, setSearchTrigger] = useState(false);
  const [preferenceTrigger, setPreferenceTrigger] = useState(0);
  const [response, setResponse] = useState({});
  const [searchText, setSearchText] = useState("");
  // const [userData, setUserData] = useState({
  //   bio: "",
  //   dp: "",
  //   follower_count: 0,
  //   following_user_count: 0,
  //   id: "",
  //   is_followed: false,
  //   name: "",
  //   no_of_answers: 0,
  //   no_of_following: 0,
  //   no_of_questions: 0,
  //   profile_banner: "",
  //   question_count: 0,
  //   score: 0, "3b98152140680c85fa4c471cf09eb23d4183e91d"
  //   username: "",
  //   verified: false,
  // });
  var auth2 = "";
  if (response["Auth-Token"]) auth2 = response["Auth-Token"];
  else if (response["API-KEY"]) {
    auth2 = response["API-KEY"];
  }
  const userData = FetchUser(userid, auth2);
  console.log(response);
  console.log(userid);
  console.log(userData);
  console.log(window.location.href);
  return (
    <BrowserRouter>
      {!auth2 && (
        <UserAuthrization
          setResponse={setResponse}
          setUserid={setUserid}
          userid={userid}
          setPreferenceTrigger={setPreferenceTrigger}
        />
      )}

      <Preference
        auth={auth2}
        show={preferenceTrigger}
        onHide={() => setPreferenceTrigger(false)}
      />
      <Search
        searchText={searchText}
        auth={auth2}
        show={searchTrigger}
        onHide={() => setSearchTrigger(false)}
      />

      <Popup trigger={dpTrigger}>
        <DpPopup
          setDpTrigger={setDpTrigger}
          setResponse={setResponse}
          id={userid}
        />
      </Popup>
      <Popup trigger={notificationTrigger}>
        <Notification
          setNotificationTrigger={setNotificationTrigger}
          auth={auth2}
        />
      </Popup>
      {auth2 && (
        <div className="app">
          <Header
            notificationTrigger={notificationTrigger}
            setNotificationTrigger={setNotificationTrigger}
            dp={userData.dp}
            setDpTrigger={setDpTrigger}
            dpTrigger={dpTrigger}
            setSearchTrigger={setSearchTrigger}
            setSearchText={setSearchText}
          />
          <Routes>
            <Route path="/pastevent/:id" element={<PastEvent auth={auth2} />} />
            <Route path="/hashtag" element={<HashTag auth={auth2} />} />
            <Route path="/help" element={<Help auth={auth2} />} />
            <Route path="/leaderboard" element={<Leaderboard auth={auth2} />} />
            <Route path="/wallet" element={<Wallet auth={auth2} />} />
            <Route path="/events" element={<Events auth={auth2} />} />
            <Route path="/explore" element={<Explore auth={auth2} />} />
            <Route
              exact
              path="/"
              element={<Home userData={userData} auth={auth2} />}
            />
            <Route
              path="/myprofile"
              element={<Profile id={userid} is_myProfile={true} auth={auth2} />}
            />
            <Route
              path="/profile/:username"
              element={<Profile is_myProfile={false} auth={auth2} />}
            />
          </Routes>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
