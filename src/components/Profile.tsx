import { teachers, type Student, type Teacher, type User } from "../data/users";
import { subjects } from "../data/subjects";
import { classes } from "../data/classes";
import Card from "./Card";
import type { Role } from "./UserSelect";

interface ProfileProps {
  user: User;
  role: Role;
}

export default function Profile({ user, role }: ProfileProps) {
  // Only teachers have subjectIds, so look up their subjects when the role is teacher
  const teacherSubjects =
    role === "teacher"
      ? subjects.filter((subject) =>
          (user as Teacher).subjectIds.includes(subject.id),
        )
      : [];

  // Only students have a classId, so look up their class, mentor and subjects when the role is student
  const studentClass =
    role === "student"
      ? classes.find((c) => c.id === (user as Student).classId)
      : undefined;
  const mentor = teachers.find((teacher) => teacher.id === studentClass?.mentorId);
  const classSubjects = subjects.filter((subject) =>
    studentClass?.subjectIds.includes(subject.id),
  );

  return (
    <>
      <Card title={`${user.firstName} ${user.lastName}`}>
        <ul>
          {Object.entries(user)
            .filter(([key]) => key !== "subjectIds" && key !== "classId")
            .map(([key, value]) => (
              <li key={key}>
                {key}: {value}
              </li>
            ))}
        </ul>
      </Card>

      {role === "teacher" && (
        <Card title="Subjects">
          <ul>
            {teacherSubjects.map((subject) => (
              <li key={subject.id}>{subject.name}</li>
            ))}
          </ul>
        </Card>
      )}

      {role === "student" && (
        <Card title="Class and Subjects">
          {studentClass ? (
            <ul>
              <li>Class: {studentClass.id}</li>
              <li>Level: {studentClass.level}</li>
              <li>
                Mentor:{" "}
                {mentor ? `${mentor.firstName} ${mentor.lastName}` : "No mentor"}
              </li>
              <li>
                Subjects:
                <ul className="ml-6 list-disc">
                  {classSubjects.map((subject) => (
                    <li key={subject.id}>{subject.name}</li>
                  ))}
                </ul>
              </li>
            </ul>
          ) : (
            <p>This student is not in a class.</p>
          )}
        </Card>
      )}
    </>
  );
}
