import React from 'react'

const Card = (props) => {

  const handleIncrease = () => {
    if (!props.available) {
      alert("Item is unavailable!")
      return
    }

    props.increase()
  }

  const addToBucket = () => {

    if (props.value === 0) {
      alert("Please select at least one item.")
      return
    }

    if (!props.available) {
      alert("Item is unavailable!")
      return
    }

    props.addToCart()
    
  }

  return (
    <div className="w-80 bg-white rounded-xl p-4 shadow border-2 border-gray-300 flex flex-col items-center">

      <img
        src={props.companyImage}
        alt={props.companyName}
        className="w-16 h-16 rounded-full"
      />

      <h2 className="text-xl font-bold mt-2">
        {props.companyName}
      </h2>

      <h3 className="text-lg text-center">
        {props.foodName}
      </h3>

      <p>Price: {props.price}</p>
      <p>Delivery Time: {props.deliveryTime}</p>
      <p>Type: {props.type}</p>

      <p>
        Status: {props.available ? (
          <span className="text-green-500 font-bold">
            Available
          </span>
        ) : (
          <span className="text-red-500 font-bold">
            Unavailable
          </span>
        )}
      </p>

      <div className="flex gap-4 mt-3 items-center">

        <button
          onClick={handleIncrease}
          className="bg-black text-white px-4 py-2 rounded active:scale-95"
        >
          +
        </button>

        <span className="text-xl font-bold min-w-[30px] text-center">
          {props.value}
        </span>

        <button
          onClick={props.decrease}
          className="bg-black text-white px-4 py-2 rounded active:scale-95"
        >
          -
        </button>

      </div>

      <button
        onClick={addToBucket}
        className="bg-green-600 text-white px-5 py-2 rounded mt-4 active:scale-95"
      >
        Add To Bucket
      </button>

    </div>
  )
}

export default Card