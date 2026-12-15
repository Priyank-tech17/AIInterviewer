import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// User schema
const userSchema = new mongoose.Schema(
    {
        // User name
        name: {
            type: String,
            required: true,
            trim: true
        },

        // User email
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        // Password is required only for normal users
        password: {
            type: String,
            required: function () {
                return !this.googleId;
            }
        },

        // Google login ID
        googleId: {
            type: String,
            unique: true,
            sparse: true
        },

        // User's preferred job role
        preferredRole: {
            type: String,
            default: "MERN Stack Developer"
        }
    },

    {
        timestamps: true
    }
);


// Hash password before saving user
userSchema.pre("save", async function (next) {

    // Don't hash if password was not changed
    // or if the user is a Google user
    if (!this.isModified("password") || !this.password) {
        return next();
    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(
        this.password,
        salt
    );

    next();
});


// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {

    if (!this.password) {
        return false;
    }

    return await bcrypt.compare(
        enteredPassword,
        this.password
    );
};


// Create User model
const User = mongoose.model("User", userSchema);

export default User;