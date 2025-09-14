import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { closeMenu } from "../utils/appSlice";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <div className="flex w-full max-w-[1280px] mx-auto gap-6 p-4">
        {/* Video Section with bigger flex weight */}
        <div className="flex-[3] max-w-[950px]">
          <div className="w-full h-[500px] rounded overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Comments below video */}
          <div className="mt-6">
            <CommentsContainer />
          </div>
        </div>

        <div className="flex-1 max-w-[350px]">
          <LiveChat />
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
