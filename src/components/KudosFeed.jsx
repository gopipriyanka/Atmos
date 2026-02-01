import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../socket";

function KudosFeed() {
  const [kudosList, setKudosList] = useState([]);

  useEffect(() => {
    const fetchKudos = async () => {
      const res = await axios.get("http://localhost:5000/api/kudos");
      setKudosList(res.data);
    };

    fetchKudos();

    socket.on("new_kudos", (newKudos) => {
      setKudosList((prev) => [newKudos, ...prev]);
    });

    return () => {
      socket.off("new_kudos");
    };
  }, []);

  return (
    <div>
      <h3>🎉 Kudos Feed</h3>

      {kudosList.map((kudos) => (
        <div key={kudos._id} className="kudos-card">
          <p><strong>From:</strong> {kudos.fromUser?.name}</p>
          <p><strong>To:</strong> {kudos.toUser?.name}</p>
          <p>{kudos.message}</p>
        </div>
      ))}
    </div>
  );
}

export default KudosFeed;
