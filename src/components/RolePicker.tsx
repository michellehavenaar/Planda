import type { Role } from "./UserSelect";

interface RolePickerProps {
  onRoleChange: (role: Role) => void;
}

export default function RolePicker({ onRoleChange }: RolePickerProps) {
  const handleRoleSelect = (event: React.MouseEvent<HTMLButtonElement>) => {
    const value = event.currentTarget.value as Role;
    onRoleChange(value);
  };

  return (
    <>
      <div className="m-4">
        <h1>I am a ...</h1>
        <div className="grid grid-cols-2 gap-4">
          <button value="teacher" onClick={handleRoleSelect}>
            Teacher
          </button>
          <button value="student" onClick={handleRoleSelect}>
            Student
          </button>
        </div>
      </div>
    </>
  );
}
