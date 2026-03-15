import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,
        default: ""
    },
    password: {
        type: String,
        required: true
    },
    subscriptionPlan: {
        type: String,
        default: "none"
    }
}, { timestamps: true })

const User = mongoose.model("User", userSchema)

export default User