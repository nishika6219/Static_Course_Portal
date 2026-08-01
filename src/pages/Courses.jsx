import { Link } from "react-router-dom";
import reactjs from "../assets/reactjs.png";
import dsaImg from "../assets/dsa.png";
import mlImg from "../assets/ml.png";

const courses = [
  { id: 1, title: "React Basics", img: reactjs },
  { id: 2, title: "Data Structures", img: dsaImg },
  { id: 3, title: "Machine Learning Intro", img: mlImg }
];

function Courses() {
  return (
    <div className="courses">
      <h1>Available Courses</h1>
      <div className="course-grid">
        {courses.map(course => (
          <div className="course-card" key={course.id}>
            <img src={course.img} alt={course.title} />
            <h2>{course.title}</h2>
            <Link to={`/courses/${course.id}`} className="learn-link">
              Click here to learn more
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
