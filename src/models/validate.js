const Listing = require("./listingSchema");

async function runTest(testName, data, expectedResult) {
    let actualResult;
    let errorMessage = null;

    try {
        const listing = new Listing(data);
        await listing.validate();
        actualResult = "Valid";
    } catch (err) {
        actualResult = "Invalid";
        errorMessage = err.message;
    }

    const status = actualResult === expectedResult ? "MATCH" : "MISMATCH";
    const result = actualResult ? "PASS" : "FAIL";

    console.log("--------------------------------");
    console.log("Test:", testName);
    console.log("Input:", JSON.stringify(data));
    console.log("Expected:", expectedResult);
    console.log("Observed:", actualResult, `(${status})`);
    console.log("Result:", result);

    if (errorMessage) {
        console.log("Error:", errorMessage);
    }

    console.log("--------------------------------");
}

// Test 1: Normal valid input
runTest(
    "Normal Input",
    {
        listing_id: "LISTING-0001",
        provider: "Provider C",
        category: "Electronics",
        price: 352,
        status: "open"
    },
    "Valid"
);

// Test 2: Missing provider
runTest(
    "Missing Provider",
    {
        listing_id: "LISTING-9001",
        category: "Home",
        price: 300,
        status: "open"
    },
    "Invalid"
);

// Test 3: Negative price
runTest(
    "Negative Price",
    {
        listing_id: "LISTING-9002",
        provider: "Provider B",
        category: "Office",
        price: -100,
        status: "pending"
    },
    "Invalid"
);

// Test 4: Invalid category
runTest(
    "Invalid Category",
    {
        listing_id: "LISTING-9003",
        provider: "Provider C",
        category: "Carpenter",
        price: 200,
        status: "open"
    },
    "Invalid"
);

// Test 5: Invalid listing ID format
runTest(
    "Invalid Listing ID Format",
    {
        listing_id: "Test-9004",
        provider: "Provider C",
        category: "Electronics",
        price: 352,
        status: "open"
    },
    "Invalid"
);
