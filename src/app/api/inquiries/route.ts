import { NextResponse } from "next/server";
import clientPromise from "@/lib/db";

export async function POST(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      console.error("JSON Parse Error in Inquiries:", parseError);
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const { name, businessName, phone, email, requirement } = body;

    // Validation
    if (!name || !phone || !email || !requirement) {
      return NextResponse.json(
        { error: "Required fields are missing: name, phone, email, and requirement are mandatory." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("shree_radha_studio");

    const result = await db.collection("inquiries").insertOne({
      name: name.trim(),
      businessName: businessName?.trim() || "Not Specified",
      phone: phone.trim(),
      email: email.toLowerCase().trim(),
      requirement: requirement.trim(),
      createdAt: new Date(),
      status: "new"
    });

    return NextResponse.json(
      { message: "Inquiry submitted successfully. Our team will contact you soon.", id: result.insertedId },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Critical Inquiry Error:", error);

    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
