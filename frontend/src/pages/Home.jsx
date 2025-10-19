import React, { useState } from "react";
import foodRecipe from "../assets/foodRecipe.png";
import RecipeItems from "../components/RecipeItems";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";

export default function Home() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const addRecipe = () => {
    let token = localStorage.getItem("token");
    if (token) navigate("/addRecipe");
    else setIsOpen(true);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-12 bg-gradient-to-b from-green-50 to-white">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Food Recipe
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using 'Content here, content
            here', making it look like readable English.
          </p>
          <button
            onClick={addRecipe}
            className="px-6 py-3 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition"
          >
            Share Your Recipe
          </button>
        </div>
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img
            src={foodRecipe}
            alt="Food Recipe"
            className="w-80 h-72 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Modal for Login */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}

      {/* Recipe Items */}

      <section className="py-12 px-6 md:px-20 bg-white">
        <div class="text-4xl md:text-5xl font-extrabold text-center my-8">
          List of Recipes
        </div>

        <RecipeItems />
      </section>
    </>
  );
}
