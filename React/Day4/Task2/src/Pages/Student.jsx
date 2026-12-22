
import { useParams } from "react-router-dom";

function Student() {
  const { id } = useParams();

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">
        Student Details
      </h1>

      <p>Student ID: {id}</p>
    </div>
  );
}

export default Student;
