import { NextResponse } from "next/server";
import { dummySequences } from "@/lib/dummy-data";

export async function GET() {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    return NextResponse.json(dummySequences);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch sequences" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newSequence = {
      id: String(dummySequences.length + 1),
      ...body,
    };

    
    return NextResponse.json(newSequence, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create sequence" },
      { status: 500 }
    );
  }
}