
import FruitManagement from "./components/Array/FruitManagement";
import NumberManagement from "./components/Array/NumberManagement";
import ShoppingList from "./components/Array/ShoppingList";

import UserProfile from "./components/Object/UserProfile";
import ProductManagement from "./components/Object/ProductManagement";
import EmployeeProfile from "./components/Object/EmployeeProfile";

import StudentManagement from "./components/ArrayOfObjects/StudentManagement";
import EmployeeManagement from "./components/ArrayOfObjects/EmployeeManagement";
import ShoppingCart from "./components/ArrayOfObjects/ShoppingCart";

function App() {
  return (
    <div>
      <h1>React State Management Tasks</h1>

      <h2>Topic 1: Array</h2>
      <FruitManagement />
      <NumberManagement />
      <ShoppingList />

      <hr />

      <h2>Topic 2: Object</h2>
      <UserProfile />
      <ProductManagement />
      <EmployeeProfile />

      <hr />

      <h2>Topic 3: Array of Objects</h2>
      <StudentManagement />
      <EmployeeManagement />
      <ShoppingCart />
    </div>
  );
}

export default App;
