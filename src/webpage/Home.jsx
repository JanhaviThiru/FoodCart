import React, { useState } from "react";
import Card from "../webpage/card.jsx";
import Burger from '../assets/Burger.png'
import Dosa from '../assets/Dosa.png'
import Pizza from '../assets/Pizza.png'
import Vadapav from '../assets/Vadapav.png'
import Fries from '../assets/Fries.png'
import Samosa from '../assets/Samosa.jpg'
import Frankie from '../assets/Frankie.jpg'
import Dabeli from '../assets/Dabeli.webp'
import CholeBhature from '../assets/CholeBhature.png'
import Idli from '../assets/Idli.png'
import Chaat from '../assets/Chaat.png'
import Momos from '../assets/Momos.jpg'
import Rolls from '../assets/Rolls.png'
import Nachos from '../assets/Nachos.png'
import Kulche from '../assets/Kulche.png'
import Paratha from '../assets/Paratha.png'
import PavBhaji from '../assets/PavBhaji.png'
import './Card.css'

const Home = ({addToCart}) => {
let data = [
    {
        id:1,
        name: "Burger",
        img: Burger,
        price: 150,
        category: "Fast Food"
    },
    {
        id: 2,
        name: "Dosa",
        img: Dosa,
        price: 160,
        category: "South Indian"
    },
    {
        id: 3,
        name: "Pizza",
        img: Pizza,
        price: 260,
        category: "Fast Food"
    },
    {
        id: 4,
        name: "Vadapav",
        img: Vadapav,
        price: 25,
        category: "Street Food"
    },
    {
        id: 5,
        name: "Fries",
        img: Fries,
        price: 60,
        category: "Snacks"
    },
    {
        id: 6,
        name: "Samosa",
        img: Samosa,
        price: 30,
        category: "Street Food"
    },
    {
        id: 7,
        name: "Frankie",
        img: Frankie,
        price: 80,
        category: "Rolls"
    },
    {
        id: 8,
        name: "Dabeli",
        img: Dabeli,
        price: 50,
        category: "Street Food"
    },
    {
        id: 9,
        name: "Chole Bhature",
        img: CholeBhature,
        price: 120,
        category: "North Indian"
    },
    {
        id: 10,
        name: "Idli",
        img: Idli,
        price: 50,
        category: "South Indian"
    },
    {
        id: 11,
        name: "Chaat",
        img: Chaat,
        price: 60,
        category: "Street Food"
    },
    {
        id: 12,
        name: "Momos",
        img: Momos,
        price: 100,
        category: "Momos"
    },
    {
        id: 13,
        name: "Rolls",
        img: Rolls,
        price: 90,
        category: "Rolls"
    },
    {
        id: 14,
        name: "Nachos",
        img: Nachos,
        price: 50,
        category: "Snacks"
    },
    {
        id: 15,
        name: "Kulche",
        img: Kulche,
        price: 120,
        category: "North Indian"
    },
    {
        id: 16,
        name: "Paratha",
        img: Paratha,
        price: 70,
        category: "North Indian"
    },
    {
        id: 17,
        name: "Pav Bhaji",
        img: PavBhaji,
        price: 160,
        category: "Street Food"
    }
    ]

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("All")
    const [sort, setSort] = useState("default")
    const categories = ["All", ...new Set(data.map((item) => item.category))]

    let visibleData = data.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || item.category === category)
    )

    if (sort === "low") visibleData = [...visibleData].sort((a, b) => a.price - b.price)
    if (sort === "high") visibleData = [...visibleData].sort((a, b) => b.price - a.price)

    return(
        <main className="menu-page">
            <div className="menu-tools">
                <input
                    className="menu-search"
                    type="search"
                    placeholder="Search for food..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <select
                    className="menu-sort"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    aria-label="Sort food"
                >
                    <option value="default">Recommended</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>
            </div>
            <div className="category-filter">
                {categories.map((item) => (
                    <button
                        type="button"
                        className={category === item ? "active" : ""}
                        onClick={() => setCategory(item)}
                        key={item}
                    >
                        {item}
                    </button>
                ))}
            </div>
            {visibleData.length > 0 ? (
                <Card data={visibleData} addToCart={addToCart} />
            ) : (
                <p className="no-results">No food found. Try another search or category.</p>
            )}
        </main>
    )
}

export default Home
