import { useState } from "react";
import Profile from "./Profile";
import UserSelect from "./UserSelect";
import type { User } from "../data/users";

export default function Planda() {
  const [user, setUser] = useState<User | undefined>();

  return (
    <>
      <UserSelect user={user} onUserChange={setUser} />
      <Profile user={user} />
    </>
  );
}
