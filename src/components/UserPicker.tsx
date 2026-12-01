import { students, teachers, type User } from "../data/users";
import type { Role } from "./UserSelect";

interface UserPickerProps {
  role: Role;
  onUserChange: (selectedUser: User) => void;
}

export default function UserPicker({ role, onUserChange }: UserPickerProps) {
  let userList: User[] = [];
  if (role === "teacher") {
    userList = teachers;
  } else if (role === "student") {
    userList = students;
  }

  const handleUserChange = (event: any) => {
    const value = event.currentTarget.value;
    onUserChange(userList[value]);
  };
  return (
    <>
      <div className="m-4">
        <h1>Select your card</h1>
        <div className="grid grid-cols-3 gap-4">
          {userList.map((user, index) => (
            <button
              className="flex flex-row bg-gray-400 rounded-md"
              key={index}
              value={index}
              onClick={handleUserChange}
            >
              <div className="flex-none p-4">{user.id}</div>
              <div className="flex-auto">
                <h2>{`${user.firstName} ${user.lastName}`}</h2>
                <p> {user.email}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
