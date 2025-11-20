import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotificationList } from "../../../Redux-store/Slices/NotificationSlice";
import { ExpertImage1 } from "../../../assets/images";
import { fetchNotificationCount } from "../../../Redux-store/Slices/NotificationSlice";
const Notification = () => {
  const dispatch = useDispatch();

  // state se list le rahe
  const { list: notifications, loading, error } = useSelector(
    (state) => state.notificationList
  );

  // page load pe list fetch
  useEffect(() => {
    dispatch(fetchNotificationList());
    dispatch(fetchNotificationCount());
  }, [dispatch]);

  // time format function
  const formatDateTime = (isoDate) => {
    const date = new Date(isoDate);

    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "long" });
    const year = date.getFullYear();

    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 || 12;

    return `${day} ${month} ${year}, ${formattedHour}:${minutes} ${ampm}`;
  };


  return (
    <div className="notification-main">
      <div className="card">
        <div className="card-body">
          <div className="notification-heading">
            <h3>Notification</h3>
          </div>

          {loading && <p>Loading notifications...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="notification-list">
            <ul>
              {notifications.length === 0 && !loading && (
                <p>No notifications found.</p>
              )}

              {notifications.map((item) => (
                <li key={item.id}>
                  <div className="notification-title">
                    <span
                      style={{
                        backgroundImage: `url(${ExpertImage1})`,
                      }}
                    ></span>
                    <h5>{item.notificationTitle}</h5>
                    <p>
                      {item.message} · {formatDateTime(item.createdAt)}
                    </p>


                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
