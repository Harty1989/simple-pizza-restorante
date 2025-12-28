import React from "react";
import ItemList from "./ItemList";
import pizzaData from "../data";

function Items() {
  return (
    <div className="flex flex-col justify-center">
      <p className="text-center text-gray-700 mx-110">
        Authentic Italian cuisine. Six creative dishes to choose from. All from
        our stone oven, all organic, all delicious.
      </p>
      <div className="grid grid-cols-2 my-12 gap-4 mx-60 w-fit">
        {pizzaData.map((pizza, index) => (
          <ItemList key={index} pizza={pizza} />
        ))}
      </div>
    </div>
  );
}

export default Items;
