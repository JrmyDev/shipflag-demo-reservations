import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
export default function Clients({ recherche }: any) {
  const [clients, setClients] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("customers").select("*").then(({ data }) => {
      setClients((data ?? []).filter((c) => c.email.includes(recherche)));
    });
  }, [recherche]);
  return <ul>{clients.map((c) => <li key={c.id}>{c.email}</li>)}</ul>;
}
