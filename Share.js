import React from "react";
import whatsapp from "../assets/whatsapp.svg";
import facebook from "../assets/facebook.svg";
import instagram from "../assets/instagram.svg";
import copy from "../assets/copy.svg";
import gmail from "../assets/gmail.svg";
import {
  FacebookShareButton,
  WhatsappShareButton,
  EmailShareButton,
  TwitterShareButton,
  TwitterIcon,
} from "react-share";
import "./Share.css";
function Share({ setShareClick, data }) {
  return (
    <div className="share">
      <div className="top">
        <WhatsappShareButton
          url=""
          quota="hello"
          hashtag={data.category.map((c) => {
            return c.name;
          })}
        >
          <div className="button">
            <img src={whatsapp} />
            whatsapp
          </div>
        </WhatsappShareButton>
        <FacebookShareButton
          url=""
          quota="hello"
          hashtag={data.category.map((c) => {
            return c.name;
          })}
        >
          <div className="button">
            <img src={facebook} />
            facebook
          </div>
        </FacebookShareButton>
        <TwitterShareButton
          url=""
          quota="hello"
          hashtag={data.category.map((c) => {
            return c.name;
          })}
        >
          <div className="button">
            <TwitterIcon/>
            Twitter
          </div>
        </TwitterShareButton>
        <EmailShareButton
          subject="Swal Jabab"
          body="hello"
          url=""
          quota="hello"
          hashtag={data.category.map((c) => {
            return c.name;
          })}
        >
          <div className="button">
            <img src={gmail} />
            gmail
          </div>
        </EmailShareButton>
        <FacebookShareButton
          url=""
          quota="hello"
          hashtag={data.category.map((c) => {
            return c.name;
          })}
        >
          <div className="button">
            <img src={copy} />
            copy
          </div>
        </FacebookShareButton>
      </div>
      <div
        className="bottom"
        onClick={() => {
          setShareClick(false);
        }}
      >
        Cancel
      </div>
    </div>
  );
}

export default Share;
