import RolePicker from "./RolePicker";
import { useState } from "react";
import UserPicker from "./UserPicker";
import type { User } from "../data/users";

export type Role = "teacher" | "student";

interface UserSelectProps {
  user: User | undefined;
  onUserChange: (user: User | undefined) => void;
}

export default function UserSelect({ user, onUserChange }: UserSelectProps) {
  const [userRole, setUserRole] = useState<Role | undefined>();

  const handleSwitchUser = () => {
    setUserRole(undefined);
    onUserChange(undefined);
  };

  return (
    <>
      <div className="m-4">
        <div className="flex justify-between">
          <div>
            Welcome {userRole ? userRole : "..."} {user ? user.firstName : ""}
          </div>
          <div>
            {userRole && user && (
              <button className="p-2" onClick={handleSwitchUser}>
                Switch User
              </button>
            )}
          </div>
        </div>

        {!userRole && <RolePicker onRoleChange={setUserRole} />}

        {userRole && !user && (
          <UserPicker role={userRole} onUserChange={onUserChange} />
        )}
      </div>
    </>
  );
}
