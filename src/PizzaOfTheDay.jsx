import { usePizzaOfTheDay } from "./usePizzaOfTheDay";
import { CartContext } from "./contexts.jsx";
import { useContext } from "react";
import { useLocation } from "@tanstack/react-router";

const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const PizzaOfTheDay = () => {
  const pizzaOfTheDay = usePizzaOfTheDay();
  const [cart, setCart] = useContext(CartContext);
  const addToCart = () => {
    setCart([...cart, { pizza: pizzaOfTheDay, size: "S" }]);
  };
  const location = useLocation();
  if (!pizzaOfTheDay) {
    return <div>Loading ...</div>;
  }
  return (
    <div className="pizza-of-the-day">
      <h2>Pitsa of the day</h2>
      <br />
      {location.pathname === "/order" ? (
        <div>
          <button onClick={addToCart}>Add to Cart Pizza of the Day</button>
        </div>
      ) : null}
      <div>
        <div className="pizza-of-the-day-info">
          <h3>{pizzaOfTheDay.name}</h3>
          <p>{pizzaOfTheDay.description}</p>
          <p className="pizza-of-the-day-price">
            From: {intl.format(pizzaOfTheDay.sizes.S)}
          </p>
        </div>
        <img
          className="pizza-of-the-day-image"
          src={pizzaOfTheDay.image}
          alt={pizzaOfTheDay.name}
        />
      </div>
    </div>
  );
};

export default PizzaOfTheDay;
