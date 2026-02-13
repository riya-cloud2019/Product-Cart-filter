import ProductCard from "./components/ProductCard";

import laptop from "./images/laptop.jpg";
import headphones from "./images/headphones.jpg";
import keyboard from "./images/keyboard.jpg";

function App() {
  return (
    <div>
      <h1>Product List</h1>

      <div className="products-container">
        <ProductCard
          name="Laptop"
          price={55000}
          inStock={true}
          image={laptop}
        />

        <ProductCard
          name="Headphones"
          price={2999}
          inStock={false}
          image={headphones}
        />

        <ProductCard
          name="Keyboard"
          price={1499}
          inStock={true}
          image={keyboard}
        />
      </div>
    </div>
  );
}

export default App;
