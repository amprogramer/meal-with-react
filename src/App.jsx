import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/list.php?c=list"
        );
        const data = await res.json();
        setCategories(["All Categories", ...data.meals.map((c) => c.strCategory)]);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchMeals() {
      setLoading(true);
      try {
        let list = [];
        if (selectedCategory !== "All Categories") {
          const res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
          );
          const data = await res.json();
          list = (data.meals || []).map((m) => ({
            ...m,
            strCategory: selectedCategory,
          }));
        } else {
          const res = await fetch(
            "https://www.themealdb.com/api/json/v1/1/search.php?s="
          );
          const data = await res.json();
          list = data.meals || [];
        }
        setMeals(list);
      } catch (error) {
        console.error("Error fetching meals:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMeals();
  }, [selectedCategory]);

  return (
    <div>
      <header>
        <h1>Meal Explorer</h1>
        <p>Discover delicious recipes from around the world</p>
        <div className="controls">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat, index) => (
              <option key={index}>{cat}</option>
            ))}
          </select>
        </div>
      </header>

      <main>
        <div className="grid">
          {loading ? (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#888" }}>
              Loading...
            </p>
          ) : meals.length === 0 ? (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#888" }}>
              No meals found.
            </p>
          ) : (
            meals.map((meal) => (
              <div key={meal.idMeal} className="card">
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <div className="info">
                  <h3>{meal.strMeal}</h3>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
