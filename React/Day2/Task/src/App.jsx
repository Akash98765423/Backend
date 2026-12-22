
import Card from "./Card";
import ActionButton from "./ActionButton";

function App() {
  return (
    <div className="p-5 space-y-5">

      {/* Card 1 */}
      <Card title="Student Details">
        <p>Name: Akash</p>
        <p>Course: BCA</p>
      </Card>

      {/* Card 2 */}
      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

      {/* Buttons */}
      <div className="flex gap-3">
        <ActionButton variant="primary">
          Save
        </ActionButton>

        <ActionButton variant="danger">
          Delete
        </ActionButton>
      </div>

    </div>
  );
}

export default App;
