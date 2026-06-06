import React, { useState } from 'react'
import Card from './Card'
import Navbar from './Navbar'

const App = () => {

  const [cart, setCart] = useState({})
  const [bucket, setBucket] = useState([])

  const foodData = [
    {
      id: 1,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
      companyName: "Burger King",
      foodName: "Whopper Burger",
      price: "₹249",
      available: true,
      deliveryTime: "25 mins",
      type: "Non-Veg"
    },
    {
      id: 2,
      companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
      companyName: "Pizza Hut",
      foodName: "Veggie Supreme Pizza",
      price: "₹399",
      available: true,
      deliveryTime: "30 mins",
      type: "Veg"
    },
    {
      id: 3,
      companyImage: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
      companyName: "Domino's",
      foodName: "Chicken Dominator",
      price: "₹549",
      available: false,
      deliveryTime: "35 mins",
      type: "Non-Veg"
    },
    {
      id: 4,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
      companyName: "Subway",
      foodName: "Paneer Tikka Sub",
      price: "₹199",
      available: true,
      deliveryTime: "20 mins",
      type: "Veg"
    },
    {
      id: 5,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
      companyName: "KFC",
      foodName: "Hot & Crispy Chicken",
      price: "₹329",
      available: true,
      deliveryTime: "28 mins",
      type: "Non-Veg"
    },
    {
      id: 6,
      companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
      companyName: "Haldiram's",
      foodName: "Raj Kachori",
      price: "₹149",
      available: false,
      deliveryTime: "15 mins",
      type: "Veg"
    },
        {
      id: 1,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
      companyName: "Burger King",
      foodName: "Whopper Burger",
      price: "₹249",
      available: true,
      deliveryTime: "25 mins",
      type: "Non-Veg"
    },
    {
      id: 2,
      companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
      companyName: "Pizza Hut",
      foodName: "Veggie Supreme Pizza",
      price: "₹399",
      available: true,
      deliveryTime: "30 mins",
      type: "Veg"
    },
    {
      id: 3,
      companyImage: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
      companyName: "Domino's",
      foodName: "Chicken Dominator",
      price: "₹549",
      available: false,
      deliveryTime: "35 mins",
      type: "Non-Veg"
    },
    {
      id: 4,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
      companyName: "Subway",
      foodName: "Paneer Tikka Sub",
      price: "₹199",
      available: true,
      deliveryTime: "20 mins",
      type: "Veg"
    },
    {
      id: 5,
      companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
      companyName: "KFC",
      foodName: "Hot & Crispy Chicken",
      price: "₹329",
      available: true,
      deliveryTime: "28 mins",
      type: "Non-Veg"
    },
    {
      id: 6,
      companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
      companyName: "Haldiram's",
      foodName: "Raj Kachori",
      price: "₹149",
      available: false,
      deliveryTime: "15 mins",
      type: "Veg"
    },
    {
  id: 7,
  companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
  companyName: "McDonald's",
  foodName: "McAloo Tikki Burger",
  price: "₹129",
  available: true,
  deliveryTime: "20 mins",
  type: "Veg"
},
{
  id: 8,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
  companyName: "Domino's",
  foodName: "Pepper Barbecue Pizza",
  price: "₹459",
  available: true,
  deliveryTime: "30 mins",
  type: "Non-Veg"
},
{
  id: 9,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
  companyName: "Burger King",
  foodName: "Chicken Fries",
  price: "₹199",
  available: false,
  deliveryTime: "22 mins",
  type: "Non-Veg"
},
{
  id: 10,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
  companyName: "Subway",
  foodName: "Chicken Teriyaki Sub",
  price: "₹279",
  available: true,
  deliveryTime: "18 mins",
  type: "Non-Veg"
},
{
  id: 11,
  companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
  companyName: "Haldiram's",
  foodName: "Chole Bhature",
  price: "₹179",
  available: true,
  deliveryTime: "15 mins",
  type: "Veg"
},
{
  id: 12,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
  companyName: "KFC",
  foodName: "Zinger Burger",
  price: "₹299",
  available: true,
  deliveryTime: "25 mins",
  type: "Non-Veg"
},
{
  id: 13,
  companyImage: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  companyName: "Pizza Hut",
  foodName: "Cheese Burst Pizza",
  price: "₹499",
  available: true,
  deliveryTime: "35 mins",
  type: "Veg"
},
{
  id: 14,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
  companyName: "Burger King",
  foodName: "Veg Crunch Burger",
  price: "₹149",
  available: true,
  deliveryTime: "20 mins",
  type: "Veg"
},
{
  id: 15,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
  companyName: "Subway",
  foodName: "Veggie Delight Sub",
  price: "₹189",
  available: false,
  deliveryTime: "17 mins",
  type: "Veg"
},
{
  id: 16,
  companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
  companyName: "Haldiram's",
  foodName: "Pav Bhaji",
  price: "₹159",
  available: true,
  deliveryTime: "14 mins",
  type: "Veg"
},
{
  id: 17,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
  companyName: "KFC",
  foodName: "Chicken Popcorn",
  price: "₹249",
  available: true,
  deliveryTime: "24 mins",
  type: "Non-Veg"
},
{
  id: 18,
  companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
  companyName: "McDonald's",
  foodName: "McVeggie Burger",
  price: "₹149",
  available: true,
  deliveryTime: "18 mins",
  type: "Veg"
},
{
  id: 19,
  companyImage: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  companyName: "Domino's",
  foodName: "Farmhouse Pizza",
  price: "₹429",
  available: true,
  deliveryTime: "28 mins",
  type: "Veg"
},
{
  id: 20,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
  companyName: "Burger King",
  foodName: "Double Chicken Burger",
  price: "₹349",
  available: false,
  deliveryTime: "27 mins",
  type: "Non-Veg"
},
{
  id: 21,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
  companyName: "Subway",
  foodName: "Mexican Patty Sub",
  price: "₹219",
  available: true,
  deliveryTime: "19 mins",
  type: "Veg"
},
{
  id: 22,
  companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
  companyName: "Haldiram's",
  foodName: "Masala Dosa",
  price: "₹139",
  available: true,
  deliveryTime: "12 mins",
  type: "Veg"
},
{
  id: 23,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
  companyName: "KFC",
  foodName: "Chicken Bucket",
  price: "₹599",
  available: true,
  deliveryTime: "30 mins",
  type: "Non-Veg"
},
{
  id: 24,
  companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
  companyName: "McDonald's",
  foodName: "McSpicy Chicken",
  price: "₹229",
  available: false,
  deliveryTime: "21 mins",
  type: "Non-Veg"
},
{
  id: 25,
  companyImage: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
  companyName: "Pizza Hut",
  foodName: "Margherita Pizza",
  price: "₹299",
  available: true,
  deliveryTime: "25 mins",
  type: "Veg"
},
{
  id: 26,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
  companyName: "Burger King",
  foodName: "Crispy Veg Burger",
  price: "₹119",
  available: true,
  deliveryTime: "18 mins",
  type: "Veg"
},
{
  id: 27,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3595/3595455.png",
  companyName: "Subway",
  foodName: "Paneer Tikka Sub Large",
  price: "₹269",
  available: true,
  deliveryTime: "20 mins",
  type: "Veg"
},
{
  id: 28,
  companyImage: "https://cdn-icons-png.flaticon.com/512/706/706164.png",
  companyName: "Haldiram's",
  foodName: "Samosa Plate",
  price: "₹99",
  available: true,
  deliveryTime: "10 mins",
  type: "Veg"
},
{
  id: 29,
  companyImage: "https://cdn-icons-png.flaticon.com/512/3480/3480823.png",
  companyName: "KFC",
  foodName: "Smoky Grilled Chicken",
  price: "₹379",
  available: false,
  deliveryTime: "29 mins",
  type: "Non-Veg"
},
{
  id: 30,
  companyImage: "https://cdn-icons-png.flaticon.com/512/5787/5787016.png",
  companyName: "McDonald's",
  foodName: "McFlurry Oreo",
  price: "₹109",
  available: true,
  deliveryTime: "12 mins",
  type: "Dessert"
}
  ]

  const increase = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }))
  }

  const decrease = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0)
    }))
  }

  const addToBucket = (item) => {
    const quantity = cart[item.id] || 0

    const existingItem = bucket.find(
      (food) => food.id === item.id
    )

    if (existingItem) {
      setBucket(
        bucket.map((food) =>
          food.id === item.id
            ? { ...food, quantity }
            : food
        )
      )
    } else {
      setBucket([
        ...bucket,
        {
          ...item,
          quantity
        }
      ])
    }
  }

  const totalAmount = bucket.reduce((total, item) => {
    const price = parseInt(item.price.replace("₹", ""))
    return total + price * item.quantity
  }, 0)

  const orderNow = () => {

    if (bucket.length === 0) {
      alert("Cart is Empty!")
      return
    }

    let message = "Order Placed Successfully!\n\n"

    bucket.forEach((item) => {
      message += `${item.foodName} x ${item.quantity}\n`
    })

    message += `\nTotal Amount: ₹${totalAmount}`

    alert(message)

    setBucket([])
    setCart({})
  }

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-gray-500 flex flex-wrap justify-center gap-6 p-6">

        {foodData.map((item) => (
          <Card
            key={item.id}
            {...item}
            value={cart[item.id] || 0}
            increase={() => increase(item.id)}
            decrease={() => decrease(item.id)}
            addToCart={() => addToBucket(item)}
          />
        ))}

      </div>

      <div className="bg-white p-6 m-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-4">
          🛒 Bucket
        </h2>

        {bucket.length === 0 ? (
          <p className="text-gray-500 font-semibold">
            No Items
          </p>
        ) : (
          <>
            {bucket.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b py-3"
              >
                <div>
                  <p className="font-semibold">
                    {item.foodName}
                  </p>

                  <p>
                    Qty: {item.quantity}
                  </p>
                </div>

                <div className="font-semibold">
                  ₹{parseInt(item.price.replace("₹", "")) * item.quantity}
                </div>
              </div>
            ))}

            <div className="flex justify-between mt-4 text-xl font-bold">
              <span>Total Amount:</span>
              <span>₹{totalAmount}</span>
            </div>
          </>
        )}

        <button
          onClick={orderNow}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 active:scale-95"
        >
          Order Now
        </button>

      </div>
    </div>
  )
}

export default App