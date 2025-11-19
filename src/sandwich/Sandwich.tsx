import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addIngredient, clear } from "./sandwichSlice";
import sandwichFoto from "/public/sandwichFoto.jpg"


export const Sandwich = () => {
  const sandwich = useAppSelector((state) => state.sandwich.value);
  const dispatch = useAppDispatch();

  return (

    <div className="w-full max-w-2xl bg-lime-50 rounded-lg shadow-lg p-9">
      <h1 className="text-5xl font-semibold mb-2" > Make an original sandwich: {""}
        <span className=" text-lg  font-normal text-gray-600">{sandwich}</span>
      </h1>
      <img src="/sandwichFoto.jpg" alt="FotoSandwich" />
      <div className="flex flex-wrap justify-center gap-2">
        <button
          className="mt-3 text-sm py-1 px-4 bg-orange-200 text-amber-700  rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(addIngredient("cheese"))}
        >
          Cheese
        </button>
        <button
          className="mt-3 text-sm py-1 px-4 bg-orange-200 text-amber-700 rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(addIngredient("salami"))}
        >
          Salami
        </button>
        <button
          className="mt-3 text-sm py-1 px-4 bg-orange-200  text-amber-700 rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(addIngredient("bread"))}
        >
          Bread
        </button>
        <button
          className="mt-3 text-sm py-1 px-4 bg-orange-200 text-amber-700 rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(addIngredient("ketchup"))}
        >
          Ketchup
        </button>
        <button
          className="mt-3 text-sm py-1 px-4 bg-orange-200 text-amber-700 rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(addIngredient("salad"))}
        >
          Salad
        </button>
        <button    
          className="mt-3 text-sm py-1 px-4 bg-orange-200 text-amber-700 rounded hover:bg-gray-300 transition"
          onClick={() => dispatch(clear())}
        >
          Clean
        </button>
      </div>
    </div>

  );
};