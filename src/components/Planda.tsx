import { useState } from "react";
import Profile from "./Profile";
import UserSelect, { type Role } from "./UserSelect";
import type { User } from "../data/users";

export default function Planda() {
  const [user, setUser] = useState<User | undefined>();
  const [userRole, setUserRole] = useState<Role | undefined>();

  return (
    <>
      <UserSelect
        user={user}
        onUserChange={setUser}
        userRole={userRole}
        onRoleChange={setUserRole}
      />
      {user && userRole && <Profile user={user} role={userRole} />}
    </>
  );
}
