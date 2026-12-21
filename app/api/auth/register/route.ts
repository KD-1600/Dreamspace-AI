import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "../../../../lib/prisma";
import { createSession } from "../../../../lib/auth";



export async function POST(request: NextRequest) {
try {
if (!process.env.AUTH_SECRET) {
  return NextResponse.json(
    { error: "Registration service is not configured yet. Please contact the site administrator (AUTH_SECRET is missing)." },
    { status: 503 }
  );
}
if (!process.env.DATABASE_URL) {
  return NextResponse.json(
    { error: "Registration service cannot reach its database. Please contact the site administrator (DATABASE_URL is missing)." },
    { status: 503 }
  );
}
// Read registration details
const body = await request.json();


const name =
  typeof body.name === "string" ? body.name.trim() : "";

const email =
  typeof body.email === "string"
    ? body.email.trim().toLowerCase()
    : "";

const password =
  typeof body.password === "string" ? body.password : "";

// Validate email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email) || email.length > 254) {
  return NextResponse.json(
    { error: "Please enter a valid email address." },
    { status: 400 }
  );
}

// Validate password
const passwordBytes = new TextEncoder().encode(password).length;

if (password.length < 8 || passwordBytes > 72) {
  return NextResponse.json(
    {
      error:
        "Password must contain at least 8 characters and no more than 72 bytes.",
    },
    { status: 400 }
  );
}

// Check whether the email is already registered
const existingUser = await prisma.user.findUnique({
  where: { email },
});

if (existingUser) {
  return NextResponse.json(
    { error: "An account with this email already exists." },
    { status: 409 }
  );
}

// Securely hash the password
const passwordHash = await bcrypt.hash(password, 12);

// Create the user in the database
const user = await prisma.user.create({
  data: {
    name: name || null,
    email,
    passwordHash,
  },
  select: {
    id: true,
    name: true,
    email: true,
    createdAt: true,
  },
});

// Automatically log in the new user
await createSession(user.id);

return NextResponse.json(
  {
    message: "Account created successfully!",
    user,
  },
  { status: 201 }
);


} catch (error) {
// Handle duplicate email attempts, including simultaneous requests
if (
typeof error === "object" &&
error !== null &&
"code" in error &&
error.code === "P2002"
) {
return NextResponse.json(
{ error: "An account with this email already exists." },
{ status: 409 }
);
}


console.error("Registration error:", error);

return NextResponse.json(
  { error: "Something went wrong while creating your account." },
  { status: 500 }
);


}
}
