import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error("JSON Parse Error in Register:", parseError);
      return NextResponse.json({ error: "Invalid JSON payload received." }, { status: 400 });
    }

    const { name, email, password, businessName, phone } = body;
    
    // Detailed validation logging
    if (!name || !email || !password || !phone) {
      console.warn("Registration missing fields:", { name: !!name, email: !!email, password: !!password, phone: !!phone });
      return NextResponse.json(
        { error: "Required fields are missing. Please provide name, email, password, and phone." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    // Timeout-safe DB selection
    const db = client.db("shree_radha_studio");

    // Check if user exists
    const existingUser = await db.collection("users").findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 400 }
      );
    }

    // Hash password with optimized rounds for performance/security balance
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await db.collection("users").insertOne({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      businessName: businessName?.trim() || "Independent",
      phone: phone.trim(),
      role: "buyer",
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "User created successfully", id: result.insertedId },
      { status: 201 }
    );
  } catch (error: any) {
    console.group("Registration API Failure");
    console.error("Error Message:", error.message);
    console.error("Error Code:", error.code);
    console.error("Error Name:", error.name);
    console.error("Full Trace:", error);
    console.groupEnd();

    // Specific error classification
    if (error.code === 11000) {
       return NextResponse.json({ error: "Email or phone number already registered." }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
