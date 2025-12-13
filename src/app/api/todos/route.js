import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET(request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      // If user logs in but not in DB yet (rare but possible with race conditions), return empty
      return NextResponse.json([]); 
    }

    const userId = user.id;

    const todos = await prisma.todo.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(todos);
  } catch(err) {
    console.error("GET /api/todos Error:", err);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  console.log("POST /api/todos - Session:", JSON.stringify(session, null, 2));
  
  if (!session?.user?.email) {
    console.log("POST /api/todos - No user email in session");
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    // Robust User Lookup: Resolve ID from email to ensure we have the DB ID, not just the Token ID.
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found in database" }, { status: 404 });
    }

    const userId = user.id; // Correct DB ID (CUID)
    console.log("POST /api/todos - Resolved DB User ID:", userId);

    const { title, description } = await request.json();
    if (!title) {
      return NextResponse.json(
        { message: "Title is required" },
        { status: 400 }
      );
    }

    const newTodo = await prisma.todo.create({
      data: {
        title,
        description: description || null,
        userId,
      },
    });

    console.log("POST /api/todos - Created Todo:", JSON.stringify(newTodo, null, 2));

    return NextResponse.json(newTodo, { status: 201 });
  } catch (err) {
    console.error("POST /api/todos - Error:", err);
    
    // Handle Prisma Foreign Key Constraint Failure (User not found)
    if (err.code === 'P2003') {
       return NextResponse.json(
         { message: "Sesi tidak valid. Silakan logout dan login kembali." },
         { status: 500 }
       );
    }

    return NextResponse.json(
      { message: `Error creating todo: ${err.message}` },
      { status: 500 }
    );
  }
}
