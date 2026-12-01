import type { Level } from "./subjects";

export type Class = {
  id: string;
  mentorId: string;
  level: Level;
  grade: number;
  subjectIds: string[];
};

export const classes: Class[] = [
  {
    id: "H1a",
    mentorId: "tea1",
    level: "havo",
    grade: 0,
    subjectIds: ["sub1","sub2","sub3","sub4","sub5"],
  },
  {
    id: "H1b",
    mentorId: "tea2",
    level: "havo",
    grade: 0,
    subjectIds: ["sub1","sub3","sub4","sub5"],
  },
  
];
