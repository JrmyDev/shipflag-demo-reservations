import { supabase } from "../lib/supabase";
export default function Login() {
  return (
    <form>
      <input type="email" /><input type="password" />
      <button type="button" onClick={() => console.log("TODO mot de passe oublié")}>Mot de passe oublié</button>
    </form>
  );
}
