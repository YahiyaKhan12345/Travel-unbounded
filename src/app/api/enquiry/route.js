import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

/**
 * Server-side validation for enquiry data
 */
function validateEnquiry(data) {
  const errors = {};

  // Full Name
  if (!data.fullName || !data.fullName.trim()) {
    errors.fullName = "Full name is required";
  }

  // Contact Number
  if (!data.contactNumber || !data.contactNumber.trim()) {
    errors.contactNumber = "Contact number is required";
  } else if (!/^\d{7,15}$/.test(data.contactNumber.trim())) {
    errors.contactNumber = "Enter a valid phone number (7-15 digits)";
  }

  // Email
  if (!data.email || !data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  // Date of Travel
  if (!data.dateOfTravel) {
    errors.dateOfTravel = "Travel date is required";
  } else {
    const selectedDate = new Date(data.dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (isNaN(selectedDate.getTime())) {
      errors.dateOfTravel = "Invalid date format";
    } else if (selectedDate <= today) {
      errors.dateOfTravel = "Travel date must be in the future";
    }
  }

  // Number of People
  const numPeople = parseInt(data.numberOfPeople);
  if (!data.numberOfPeople || isNaN(numPeople) || numPeople < 1) {
    errors.numberOfPeople = "At least 1 person is required";
  }

  // Hotel Category
  const allowedCategories = ["Standard", "Deluxe", "Luxury"];
  if (!data.hotelCategory) {
    errors.hotelCategory = "Hotel category is required";
  } else if (!allowedCategories.includes(data.hotelCategory)) {
    errors.hotelCategory = "Hotel category must be Standard, Deluxe, or Luxury";
  }

  // Number of Children
  const numChildren = parseInt(data.numberOfChildren) || 0;
  if (numChildren < 0) {
    errors.numberOfChildren = "Number of children cannot be negative";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * POST /api/enquiry
 * Accepts booking form payload, validates server-side, saves to MongoDB
 */
export async function POST(request) {
  try {
    // Parse request body
    const body = await request.json();

    // Server-side validation
    const { isValid, errors } = validateEnquiry(body);

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid enquiry data",
          errors,
        },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Normalize and create enquiry
    const enquiryData = {
      fullName: body.fullName.trim(),
      countryCode: body.countryCode || "+91",
      contactNumber: body.contactNumber.trim(),
      email: body.email.trim().toLowerCase(),
      dateOfTravel: body.dateOfTravel,
      numberOfPeople: parseInt(body.numberOfPeople),
      hotelCategory: body.hotelCategory,
      numberOfChildren: parseInt(body.numberOfChildren) || 0,
    };

    const enquiry = await Enquiry.create(enquiryData);

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully",
        data: { id: enquiry._id },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry API Error:", error);

    // Handle JSON parse errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request body",
        },
        { status: 400 }
      );
    }

    // Handle database/server errors
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/enquiry (Optional/Bonus)
 * Returns all stored enquiries
 */
export async function GET() {
  try {
    await connectDB();
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json(
      {
        success: true,
        data: enquiries,
        count: enquiries.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Enquiries Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch enquiries",
      },
      { status: 500 }
    );
  }
}
