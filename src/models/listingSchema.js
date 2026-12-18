const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema(
    {
        listing_id: {
            type: String,
            required: true,
            unique: true,
            match: [/^LISTING-\d{4}$/], // <-- fixes Test 5
        },
        provider: {
            type: String,
            required: true,
            
        },
        category: {
            type: String,
            required: true,
            trim: true,
            enum: {
                values: ["Electronics", "Office", "Home" ], 
                message: "{VALUE} is not a valid category",
            },
        },
        price: {
            type: Number,
            required: true,
            min: [0, "Price must be a non-negative number"], 
        },
        status: {
            type: String,
            required: true,
            trim: true,
            enum: ["open", "pending", "closed"],
        },
    },
    
);

module.exports = mongoose.model("Listing", listingSchema);
