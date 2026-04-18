import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, businessName, phone, email, requirement } = body;

    // Basic validation
    if (!name || !phone || !email || !requirement) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("shree-radha-studio");

    const result = await db.collection("inquiries").insertOne({
      name,
      businessName,
      phone,
      email,
      requirement,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Inquiry submitted successfully.", id: result.insertedId },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
