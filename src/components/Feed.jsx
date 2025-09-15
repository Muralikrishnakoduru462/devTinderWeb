import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";
const Feed = () => {
  const feed = useSelector((store) => store.feed);
  console.log(feed?.data);
  const dispatch = useDispatch();
  const getFeed = async () => {
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(res.data));
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getFeed();
  }, []);
  if (!feed?.data) return;
  if (feed?.data?.length <= 0)
    return <h1 className="flex justify-center my-10">No new users found</h1>;
  return (
    feed && (
      <div className="flex justify-center my-10">
        <UserCard user={feed?.data[0]} />
      </div>
    )
  );
};
export default Feed;
