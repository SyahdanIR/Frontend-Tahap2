import "./App.css";
import Button from "./components/Button";
import Counter, { AddedNotification } from "./components/Counter";
import ProductCard from "./components/ProductCard";
import { useState } from "react";
import { ProductApp } from "./components/ProductApp";

function App() {
  const productName: string = "Cendol";
  const productPrice: number = 1000;
  const productImage: string =
    "https://www.unileverfoodsolutions.co.id/dam/global-ufs/mcos/SEA/calcmenu/recipes/ID-recipes/Cendol-Bango/Cendol%20Bango%20copy.jpg";
  const [count, setCount] = useState(0);
  const [isBuy, setIsBuy] = useState(false);
  const [addText, setAddText] = useState("Add to cart");
  return (
    <>
      <div style={{ padding: "1rem" }}>
        <ProductCard
          name={productName}
          price={productPrice}
          image={productImage}
        />
        <div className="counter" style={{ gap: "1rem" }}>
          <Button
            text={"-"}
            eventOnClick={() => {
              setCount(count - 1);
            }}
          />
          <Counter count={count} />
          <Button
            text={"+"}
            eventOnClick={() => {
              setCount(count + 1);
            }}
          />
          <Button text={addText} eventOnClick={() => {setAddText("Added"); setIsBuy(true);}} />
        </div>
        {isBuy && <AddedNotification text={`You added ${count} products to cart`}/>}
      </div>
      <ProductApp />
    </>
  );
}

export default App;
