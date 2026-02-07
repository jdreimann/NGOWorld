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

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Debounce search tracking - only track when user pauses typing
    if (query.length >= 3) {
      setTimeout(() => {
        // Event 23: search_performed
        if (window.pendo && searchQuery === query) {
          window.pendo.track("search_performed", {
            search_query: query,
            search_context: "events_page",
            results_count: events.length // Would be actual filtered results
          });
        }
      }, 1000);
    }
  };

  const handleFilters = () => {
    // Event 24: filters_applied
    if (window.pendo) {
      window.pendo.track("filters_applied", {
        filter_types: "unknown", // Would need filter state to determine
        active_filters: "unknown", // Would need filter state
        results_count: events.length
      });
    }
  };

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
            onChange={handleSearch}
          />
          <button onClick={handleFilters}>
            Filters <CiFilter />
          </button>
        </div>

        <Button
          className="createevent"
          onClickfunction={() => {
            // Event 19: create_event_modal_opened
            if (window.pendo) {
              window.pendo.track("create_event_modal_opened", {
                source_page: "events",
                user_type: "unknown" // Would need Redux access to get actual user type
              });
            }
            setShowCreateModal(true);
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
