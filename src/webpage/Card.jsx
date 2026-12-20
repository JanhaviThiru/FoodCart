import React, { useState } from "react";
import './Card.css'

let Card = ({ data, addToCart }) =>{
    const [addedId, setAddedId] = useState(null)

    const handleAdd = (item) => {
        addToCart()
        setAddedId(item.id)
        window.setTimeout(() => setAddedId(null), 900)
    }

    return<>
        {
            data.map((item) =>{
                return<div className="container" key={item.id}>
                    <img src={item.img} alt="" />
                    <h3 className="food_name">{item.name}</h3>
                    <p className="price">&#8377;{item.price}</p>
                    <p className="desc">
                        Pet-friendly cafe at Mumbai
                    </p>
                    <button onClick={() => handleAdd(item)}>
                        {addedId === item.id ? "Added ✓" : "Add to cart"}
                    </button>
                </div>
            })
        }
    </>
}
export default Card