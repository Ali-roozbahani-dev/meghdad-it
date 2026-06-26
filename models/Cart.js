import { model, models, Schema } from "mongoose";

const cartSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

       quantity: {
        type: Number,
        min: 1,
        validate: {
            validator: Number.isInteger,
            message: "Quantity must be an integer",
        },
        },

        color: {
          type: String,
          trim: true,
        },

        price: {
          type: Number,
          required: true,
        },
      },
    ],

    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Cart = models.Cart || model("Cart", cartSchema);

export default Cart;