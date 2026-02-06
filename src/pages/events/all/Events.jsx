import { Button, Footer, Loading, Navbar } from "@components/shared";
import EventCard from "@components/shared/cards/event/EventCard";
import EventSlider from "@components/shared/cards/event/EventSlider";
import CreateEvent from "@components/shared/createEvent/createEvent";
import ComponentHelmet from "@utils/ComponentHelmet";
import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Events.scss";

const Events = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const events = Array.from({ length: 20 }, () => ({
    _id: "673ac2814c6e89e58af8ca11",
    userType: "club",
    userName: "tamalcodes",
    name: "God Father Org",
    email: "tamalcodes@gmail.com",
    password: "$2a$10$90vC9McfHXpXpLlzUOFeuulorPR9dIQ2ns37uIP5sX5ehyO5C.Mmm",
    cart: [],
    __v: 0,
  }));

  return (
    <>
      <ComponentHelmet type="Clubs" />
      <Navbar />

      <div className="events_header">
        <div className="events_search_parent">
          <input
            type="text"
            name=""
            id=""
            placeholder="Type to begin search, or use the filters"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
            }}
            onKeyPress={(e) => {
              if (e.key === "Enter" && searchQuery.trim()) {
                // Track search initiation
                if (typeof window !== "undefined" && window.pendo) {
                  window.pendo.track("search_initiated", {
                    search_query: searchQuery,
                    search_context: "events",
                    page: "events",
                  });
                }
              }
            }}
          />
          <button
            onClick={() => {
              // Track filters clicked
              if (typeof window !== "undefined" && window.pendo) {
                window.pendo.track("filters_clicked", {
                  page: "events",
                  context: "events_list",
                });
              }
            }}
          >
            Filters <CiFilter />
          </button>
        </div>

        <Button
          className="createevent"
          onClickfunction={() => {
            setShowCreateModal(true);

            // Track create event modal opened
            if (typeof window !== "undefined" && window.pendo) {
              window.pendo.track("create_event_modal_opened", {
                page: "events",
                user_type: "unknown",
              });
            }
          }}
        >
          <FaPlus /> Create An Event
        </Button>
      </div>

      <EventSlider />

      <hr className="events_separator" />

      <div className="events_parent">
        {!events || events?.length === 0 ? (
          <Loading />
        ) : (
          events?.map((event, id) => <EventCard event={event} key={id} />)
        )}
      </div>

      {showCreateModal && (
        <CreateEvent setShowCreateModal={setShowCreateModal} />
      )}

      <Footer />
    </>
  );
};

export default Events;
