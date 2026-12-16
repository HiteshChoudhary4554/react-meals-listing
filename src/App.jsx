import { useState, useEffect } from "react";
import MealCard from "./components/MealCard";

function App() {
  const [loading, setLoading] = useState(true);
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const response = await fetch(
        "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/meals?page=1&limit=10&query=rice",
      );
      const data = await response.json();
      setMeals(data.data.data);
      setLoading(false);
    }
    fetchData();
  }, []);

  return loading ? (
    <div>loading...</div>
  ) : (
    <>
      <div style={{ padding: 24 }}>
        {meals.length && meals.map((meal) => <MealCard meal={meal} />)}
      </div>
    </>
  );
}

export default App;
