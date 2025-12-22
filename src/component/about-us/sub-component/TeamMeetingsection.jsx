import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAboutTeams } from "../../../Redux-store/Slices/AboutPageEditSlice";
import {
  SvgBasketBallIcon,
  SvgLinkdenIcon,
  SvgTwitterIcon,
} from "../../../assets/svg-files/SvgFiles";
import { Link } from "react-router-dom";

const TeamMeetingsection = () => {
  const dispatch = useDispatch();

  // TEAM DATA FROM REDUX
  const { teams } = useSelector((state) => state.aboutPageEdit);


  console.log(teams)
  // FETCH TEAMS WHEN COMPONENT LOADS
  useEffect(() => {
    dispatch(fetchAboutTeams());
  }, [dispatch]);

  return (
    <section className="teammeeting-section">
      <div className="container">
        <div className="top-heading">
          <h5>Meet the Team</h5>
          <h3>Our dedicated team is here to support you every step of the way.</h3>
        </div>

        <div className="teammeeting-list">
          <ul>
            {teams?.map((member, index) => (
              <li key={index}>
                <div className="teammeeting-card">
                  
                  {/* IMAGE */}
                  <div className="teammeeting-image">
                    <img
                      src={`${import.meta.env.VITE_IMAGEURL}${member.teamImage}`}
                      alt={member.name}
                    />
                  </div>

                  {/* DETAILS */}
                  <div className="teammeeting-description">
                    <h3>{member.name}</h3>
                    <h5>{member.position}</h5>
                    <p>{member.description}</p>
                  </div>

                  {/* SOCIAL LINKS */}
                  <div className="teammeeting-social">
                    {member.twitterLink && (
                      <Link to={member.twitterLink} target="_blank">
                        <SvgTwitterIcon />
                      </Link>
                    )}
                    {member.linkedinLink && (
                      <Link to={member.linkedinLink} target="_blank">
                        <SvgLinkdenIcon />
                      </Link>
                    )}
               
                  </div>

                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default TeamMeetingsection;
