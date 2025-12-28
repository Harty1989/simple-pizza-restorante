import React from "react";

function ItemList({ pizza }) {
  return (
    <div className="flex">
      <img
        className={pizza.soldOut ? "h-40 grayscale brightness-120" : "h-40"}
        src={`./${pizza.photoName}`}
        alt={pizza.name}
      />
      <div className="flex flex-col gap-4 justify-center px-4">
        <h3 className={pizza.soldOut ? "text-2xl text-gray-500" : "text-2xl"}>
          {pizza.name}
        </h3>
        <p
          className={
            pizza.soldOut
              ? "text-gray-500 italic w-fit"
              : "italic text-gray-800 w-fit"
          }
        >
          {pizza.ingredients}
        </p>
        <h4 className={pizza.soldOut && "text-xl text-gray-500"}>
          {pizza.soldOut ? "SOLD OUT" : pizza.price}
        </h4>
      </div>
    </div>
  );
}
export default ItemList;
