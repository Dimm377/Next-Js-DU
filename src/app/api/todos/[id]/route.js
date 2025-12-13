import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  
  const userId = session.user.id;
  const { id } = await params;
  const todoId = parseInt(id);

  try {
    const { title, description, completed } = await request.json();
    console.log("PUT /api/todos/[id] - ID:", todoId);
    console.log("PUT /api/todos/[id] - Todo:", { title, description, completed });
    
    const existing = await prisma.todo.findUnique({ where: { id: todoId } });
    if (!existing || existing.userId !== userId) {
        return NextResponse.json({ message: "Not found or forbidden" }, { status: 404 });
    }

    const updatedTodo = await prisma.todo.update({
      where: { id: todoId },
      data: {
        title: title !== undefined ? title : undefined,
        description: description !== undefined ? description : undefined,
        completed: completed !== undefined ? completed : undefined,
      },
    });

    return NextResponse.json(updatedTodo);
  } catch (err) {
    return NextResponse.json({ message: "Error updating todo" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;
  const { id } = await params;
  const todoId = parseInt(id);

  try {
    const existing = await prisma.todo.findUnique({ where: { id: todoId } });
    if (!existing || existing.userId !== userId) {
        return NextResponse.json({ message: "Not found or forbidden" }, { status: 404 });
    }

    await prisma.todo.delete({
      where: { id: todoId },
    });

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (err) {
    return NextResponse.json({ message: "Error deleting todo" }, { status: 500 });
  }
}
