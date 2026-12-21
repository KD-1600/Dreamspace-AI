import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "../../../../lib/prisma";
import { createSession } from "../../../../lib/auth";



export async function POST(request: NextRequest) {
try {
if (!process.env.AUTH_SECRET) {
  return NextResponse.json(
    { error: "Login service is not configured yet. Please contact the site administrator (AUTH_SECRET is missing)." },
    { status: 503 }
  );
}
if (!process.env.DATABASE_URL) {
  return NextResponse.json(
    { error: "Login service cannot reach its database. Please contact the site administrator (DATABASE_URL is missing)." },
    { status: 503 }
  );
}
const body = await request.json();


const email =
  typeof body.email === "string"
    ? body.email.trim().toLowerCase()
    : "";

const password =
  typeof body.password === "string" ? body.password : "";

if (!email || !password) {
  return NextResponse.json(
    { error: "Email and password are required." },
    { status: 400 }
  );
}

// Find the registered user
const user = await prisma.user.findUnique({
  where: { email },
});

// Use the same message for both cases
if (!user) {
  return NextResponse.json(
    { error: "Invalid email or password." },
    { status: 401 }
  );
}

// Compare entered password with stored password hash
const passwordMatches = await bcrypt.compare(
  password,
  user.passwordHash
);

if (!passwordMatches) {
  return NextResponse.json(
    { error: "Invalid email or password." },
    { status: 401 }
  );
}

// Create a secure login session
await createSession(user.id);

return NextResponse.json({
  message: "Login successful!",
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
});


} catch (error) {
console.error("Login error:", error);


return NextResponse.json(
  { error: "Something went wrong while logging in." },
  { status: 500 }
);


}
}
