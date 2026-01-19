import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
    name: string;
    email: string;
    phone?: string;
    projectType: string;
    message: string;
}

export async function POST(request: NextRequest) {
    try {
        const data: ContactFormData = await request.json();

        // Validate required fields
        if (!data.name || !data.email || !data.projectType || !data.message) {
            return NextResponse.json(
                { error: "Please fill in all required fields." },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            return NextResponse.json(
                { error: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        // Log the submission (in production, you would send an email or store in database)
        console.log("Contact form submission received:", {
            name: data.name,
            email: data.email,
            phone: data.phone || "Not provided",
            projectType: data.projectType,
            message: data.message,
            timestamp: new Date().toISOString(),
        });

        // Simulate processing delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        return NextResponse.json(
            {
                success: true,
                message: "Thank you for your inquiry. We will contact you shortly.",
            },
            { status: 200 }
        );
    } catch {
        console.error("Error processing contact form:");
        return NextResponse.json(
            { error: "An error occurred. Please try again later." },
            { status: 500 }
        );
    }
}
