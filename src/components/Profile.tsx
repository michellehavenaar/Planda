import type { User } from "../data/users";

interface ProfileProps {
  user: User | undefined;
}

export default function Profile({ user }: ProfileProps) {
  return <div>Hello {user?.firstName}</div>;
}
