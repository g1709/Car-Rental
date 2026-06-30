import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const bookingSchema = new mongoose.Schema( // FIX: carSchema -> bookingSchema
  {
    car: { type: ObjectId, ref: "Car", required: true },
    user: { type: ObjectId, ref: "User", required: true },
    owner: { type: ObjectId, ref: "User", required: true },
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    }, // FIX: colon add kiya
    price: { type: Number, required: true },
  },
  { timestamps: true },
);

const Booking = mongoose.model("Booking", bookingSchema); // FIX: bookingSchema

export default Booking;
