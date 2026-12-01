import { createContext } from "react";
import type { User } from "./data/users";

export const UserContext = createContext<User | undefined>(undefined)