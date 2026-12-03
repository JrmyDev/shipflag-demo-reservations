import { useEffect, useState } from "react";
import { suggestion } from "../lib/ai";
export default function Assistant({ client }: any) {
  const [idee, setIdee] = useState("");
  useEffect(() => {
    suggestion(`Propose un créneau à ${client.email} (${client.phone}). Notes : ${client.notes}`).then(setIdee);
  }, []);
  return <aside>{idee}</aside>;
}
