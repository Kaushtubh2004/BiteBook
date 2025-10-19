import React from 'react'
import profileImg from '../assets/profile.png'
import { useLoaderData } from 'react-router-dom'

export default function RecipeDetails() {
  const recipe = useLoaderData()

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-3xl shadow-lg mt-10">
      
      {/* Profile */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={profileImg}
          alt="Profile"
          className="w-12 h-12 rounded-full border-2 border-indigo-400"
        />
        <h5 className="font-semibold text-gray-700">{recipe.email}</h5>
      </div>

      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 text-center">
        {recipe.title}
      </h2>

      {/* Recipe Image */}
      <div className="flex justify-center mb-6">
        <img
          src={`http://localhost:5000/images/${recipe.coverImage}`}
          alt={recipe.title}
          className="w-full max-w-xl h-64 object-cover rounded-xl shadow-md"
        />
      </div>

      {/* Recipe Details */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Ingredients */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Ingredients</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Instructions</h3>
          <p className="text-gray-600 whitespace-pre-line">{recipe.instructions}</p>
        </div>
      </div>
    </div>
  )
}

