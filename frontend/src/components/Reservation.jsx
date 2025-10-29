import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Reservation = () => {
  const [studentName, setStudentName] = useState("");
  const [snackName, setSnackName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();

  const handleOrder = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/order",
        {
          studentName,
          items: [
            {
              snack: snackName, // (in real app, this would be a snack ID from DB)
              quantity,
            },
          ],
          totalPrice,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(data.message);
      setStudentName("");
      setSnackName("");
      setQuantity(1);
      setTotalPrice(0);
      navigate("/success");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to place order. Try again!"
      );
    }
  };

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <div className="banner">
          <img src="/snacks.png" alt="snacks" />
        </div>
        <div className="banner">
          <div className="reservation_form_box">
            <h1>ORDER YOUR NIGHT SNACKS</h1>
            <p>Late-night cravings? Order now and we’ll serve you hot & quick!</p>

            <form onSubmit={handleOrder}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Snack Name (e.g., Lays,moongdal)"
                  value={snackName}
                  onChange={(e) => setSnackName(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>

              <div>
                <input
                  type="number"
                  placeholder="Total Price ₹"
                  value={totalPrice}
                  onChange={(e) => setTotalPrice(e.target.value)}
                />
              </div>

              <button type="submit">
                ORDER NOW{" "}
                <span>
                  <HiOutlineArrowNarrowRight />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
