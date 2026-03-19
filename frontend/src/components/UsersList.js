
import { useEffect, useState, useRef } from "react";
import { get } from "../helper";
import User from "./UI/User";

const UserList = () => {
  const LIMIT = 10;
  const [data, setData] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef();


  const fetchData = async () => {
    try {
      if (loading) return;
      setLoading(true);

      const res = await get(`/users/v2?cursor=${cursor}&limit=${LIMIT}`);
      console.log("resposne", res)
      if (res?.data?.length > 0) {
        setData((prev) => [...prev, ...res.data]);
        setCursor(res.nextCursor || cursor);
        setLoading(false);
      }
      else {
        setHasMore(false);
        setLoading(false)
      }
    }
    catch (err) {
      console.log("error in fetching data", err)
    }
  }

  useEffect(() => {
    fetchData();
    return () => observerRef.current?.disconnect();
  }, []);


  const lastElementRef = (node) => {
    if (loading || !hasMore) return;

    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        fetchData();
      }
    });

    if (node) observerRef.current.observe(node);
  };


  return (
    <>
      <h4> User List</h4>
      <div style={{ display: "grid", gridTemplateColumns: "250px 250px 250px 250px", gap: 20, justifyContent: "center", padding: 20 }}>
        {loading && <p>Loading...</p>}
        {data.map((item, index) => {
          if (index === data.length - 1) {
            return (
              <User ref={lastElementRef} key={item.id} name={item?.f_name + item.l_name} role={item?.role} city={item?.city} />
            );
          }
          return <User key={item.id} name={item?.f_name + item.l_name} role={item?.role} city={item?.city} />
        })}
      </div>
    </>
  )

}

export default UserList;