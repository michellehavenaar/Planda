export type Level =
  | "pro"
  | "vmboBasis"
  | "vmboKader"
  | "vmboGl"
  | "vmboTl"
  | "havo"
  | "vwo";

export type Subject = {
  name: string;
  id: string;
  level: Level;
  grade: number;
};

export const subjects: Subject[] = [
  {
    name: "English",
    id: "sub1",
    level: "havo",
    grade: 0,
  },
  {
    name: "Mathematics",
    id: "sub2",
    level: "havo",
    grade: 0,
  },
  {
    name: "Geography",
    id: "sub3",
    level: "havo",
    grade: 0,
  },
  {
    name: "French",
    id: "sub4",
    level: "havo",
    grade: 0,
  },
  {
    name: "Art",
    id: "sub5",
    level: "havo",
    grade: 0,
  },
];
