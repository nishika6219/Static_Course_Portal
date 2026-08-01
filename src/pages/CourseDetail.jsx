import { useParams } from "react-router-dom";

const courseData = {
  1: { title: "React Basics", description: "Learn components, props, and state." },
  2: { title: "Data Structures", description: "Master linked lists, stacks, and queues." },
  3: { title: "Machine Learning Intro", description: "Understand ML concepts and algorithms." }
};

function CourseDetail() {
  const { id } = useParams();
  const course = courseData[id];

  if (!course) {
    return <h2>Course not found</h2>;
  }

  return (
    <div className="course-detail">
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </div>
  );
}

export default CourseDetail;
