import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart, FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios";

export default function RecipeItems() {
  const recipes = useLoaderData();
  const [allRecipes, setAllRecipes] = useState([]);
  const navigate = useNavigate();

  let path = window.location.pathname === "/myRecipe";
  let favItems = JSON.parse(localStorage.getItem("fav")) ?? [];
  const [isFavRecipe, setIsFavRecipe] = useState(false);

  useEffect(() => {
    setAllRecipes(recipes);
  }, [recipes]);

  const onDelete = async (id) => {
    await axios.delete(`http://localhost:5000/recipe/${id}`);
    setAllRecipes((recipes) => recipes.filter((recipe) => recipe._id !== id));
    let filterItem = favItems.filter((recipe) => recipe._id !== id);
    localStorage.setItem("fav", JSON.stringify(filterItem));
  };

  const favRecipe = (item) => {
    let filterItem = favItems.filter((recipe) => recipe._id !== item._id);
    favItems =
      favItems.filter((recipe) => recipe._id === item._id).length === 0
        ? [...favItems, item]
        : filterItem;
    localStorage.setItem("fav", JSON.stringify(favItems));
    setIsFavRecipe((pre) => !pre);
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-6">
      
      {allRecipes?.map((item, index) => (
        <div
          key={index}
          onDoubleClick={() => navigate(`/recipe/${item._id}`)}
          className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer border border-gray-100"
        >
          {/* Image */}
          <img
            src={`http://localhost:5000/images/${item.coverImage}`}
            alt={item.title}
            className="w-full h-40 object-cover"
          />

          {/* Body */}
          <div className="p-4">
            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-800 truncate">
              {item.title}
            </h3>

            {/* Icons Row */}
            <div className="mt-3 flex items-center justify-between">
              {/* Timer */}
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <BsStopwatchFill className="text-gray-500" />
                {item.time}
              </div>

              {/* Actions */}
              {!path ? (
                <FaHeart
                  onClick={() => favRecipe(item)}
                  className={`cursor-pointer text-lg transition ${
                    favItems.some((res) => res._id === item._id)
                      ? "text-red-500"
                      : "text-gray-400 hover:text-red-500"
                  }`}
                />
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to={`/editRecipe/${item._id}`}
                    className="text-blue-500 hover:text-blue-700 transition"
                  >
                    <FaEdit />
                  </Link>
                  <MdDelete
                    onClick={() => onDelete(item._id)}
                    className="text-red-500 hover:text-red-700 cursor-pointer transition"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


