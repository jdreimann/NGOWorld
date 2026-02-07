import { FiLink } from "react-icons/fi";
import { IoMdArrowUp } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";
import "./EventCard.scss";

const EventCard = ({ event }) => {
  const handleTwitterShare = () => {
    // Event 20: event_shared_twitter
    if (window.pendo) {
      window.pendo.track("event_shared_twitter", {
        event_id: event?._id || "unknown",
        event_name: event?.name || "unknown",
        share_source: "event_card"
      });
    }
    // Twitter share logic would go here
  };

  const handleLinkCopy = () => {
    // Event 21: event_link_copied
    if (window.pendo) {
      window.pendo.track("event_link_copied", {
        event_id: event?._id || "unknown",
        event_name: event?.name || "unknown",
        share_source: "event_card"
      });
    }
    // Copy link logic would go here
  };

  return (
    <div className="eventcard_parent">
      <div className="eventcard_top">
        <div className="eventcard_name">
          <h1>Food Marathon, 2025</h1>
          <span>GodLike Club</span>
        </div>

        <div className="eventcard_links">
          <RiTwitterXLine onClick={handleTwitterShare} style={{ cursor: 'pointer' }} />
          <FiLink onClick={handleLinkCopy} style={{ cursor: 'pointer' }} />
        </div>
      </div>

      <p>
        The Food Marathon 2025 is a dynamic NGO event uniting communities to
        fight hunger and promote food security. Participants will engage in
        exciting activities while contributing to sustainable food distribution
        efforts. Together, we can bridge the gap between surplus and need,
        creating a hunger-free future.
      </p>

      <div className="eventcard_ctadiv">
        <div className="cta_membersdiv">
          <div className="cta_members">
            <img
              src="https://avatars.githubusercontent.com/u/72851613?v=4"
              alt=""
            />
            <img
              src="https://avatars.githubusercontent.com/u/72851613?v=4"
              alt=""
            />
            <img
              src="https://avatars.githubusercontent.com/u/72851613?v=4"
              alt=""
            />
          </div>
          <p>+300 Participated</p>
        </div>

        <button className="eventcard_cta">
          <IoMdArrowUp />
        </button>
      </div>
    </div>
  );
};

export default EventCard;
