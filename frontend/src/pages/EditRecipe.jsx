import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditRecipe() {
    const [recipeData, setRecipeData] = useState({})
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const getData = async () => {
            const response = await axios.get(`http://localhost:5000/recipe/${id}`)
            const res = response.data
            setRecipeData({
                title: res.title,
                ingredients: res.ingredients.join(","),
                instructions: res.instructions,
                time: res.time
            })
        }
        getData()
    }, [id])

    const onHandleChange = (e) => {
        let val = (e.target.name === "ingredients") 
            ? e.target.value.split(",") 
            : (e.target.name === "file") 
            ? e.target.files[0] 
            : e.target.value
        setRecipeData(pre => ({ ...pre, [e.target.name]: val }))
    }

    const onHandleSubmit = async (e) => {
        e.preventDefault()
        await axios.put(`http://localhost:5000/recipe/${id}`, recipeData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'authorization': 'bearer ' + localStorage.getItem("token")
            }
        })
        navigate("/myRecipe")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 bg-[url(../a.jpg)] bg-cover">
            <form 
                className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-6"
                onSubmit={onHandleSubmit}
            >
                <h2 className="text-2xl font-bold text-gray-800 text-center">Edit Recipe</h2>

                <div className="flex flex-col">
                    <label className="mb-2 font-medium text-gray-700">Title</label>
                    <input 
                        type="text" 
                        name="title" 
                        value={recipeData.title} 
                        onChange={onHandleChange}
                        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="mb-2 font-medium text-gray-700">Time</label>
                    <input 
                        type="text" 
                        name="time" 
                        value={recipeData.time} 
                        onChange={onHandleChange}
                        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    />
                </div>

                <div className="flex flex-col">
                    <label className="mb-2 font-medium text-gray-700">Ingredients</label>
                    <textarea
                        name="ingredients"
                        rows="4"
                        value={recipeData.ingredients}
                        onChange={onHandleChange}
                        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none resize-none"
                    ></textarea>
                </div>

                <div className="flex flex-col">
                    <label className="mb-2 font-medium text-gray-700">Instructions</label>
                    <textarea
                        name="instructions"
                        rows="4"
                        value={recipeData.instructions}
                        onChange={onHandleChange}
                        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none resize-none"
                    ></textarea>
                </div>

                <div className="flex flex-col">
                    <label className="mb-2 font-medium text-gray-700">Recipe Image</label>
                    <input 
                        type="file" 
                        name="file" 
                        onChange={onHandleChange}
                        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    />
                </div>

                <button 
                    type="submit"
                    className="w-full bg-indigo-500 text-white font-semibold py-2 rounded-md hover:bg-indigo-600 transition-colors"
                >
                    Edit Recipe
                </button>
            </form>
        </div>
    )
}
