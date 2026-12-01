
export type User = {
    firstName: string
    lastName: string
    email: string
    id: string
}

export type Teacher = User & {
    subjectIds: string[]
}

export type Student = User & {
    classId: string
}

export const students: Student[] = [
    {
        firstName: "Bob",
        lastName: "Jansen",
        email: "bob.jansen@school.nl",
        id:"stu1",
        classId: "H1a",
    },
     {
        firstName: "Truus",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"stu2",
        classId: "H1b",
    },
     {
        firstName: "Toos",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"stu3",
        classId: "H1b",
    },
     {
        firstName: "Tonnie",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"stu4",
        classId: "H1b",
    },
     {
        firstName: "Tobias",
        lastName: "Pellikaan",
        email: "tobias.pellikaan@school.nl",
        id:"stu5",
        classId: "H1a",
    }
]

export const teachers: Teacher[] = [
    {
        firstName: "Joe",
        lastName: "de Vries",
        email: "Joe.deVries@school.nl",
        id:"tea1",
        subjectIds: ["sub1"],
    },
     {
        firstName: "Karin",
        lastName: "Drama",
        email: "Karin.drama@school.nl",
        id:"tea2",
        subjectIds: ["sub2", "sub3"],
    },
     {
        firstName: "Toos",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"tea3",
        subjectIds: ["sub3"],
    },
     {
        firstName: "Tonnie",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"tea4",
        subjectIds: ["sub4"],
    },
     {
        firstName: "Susan",
        lastName: "Bakker",
        email: "truus.bakker@school.nl",
        id:"tea5",
        subjectIds: ["sub5"],
    }
]