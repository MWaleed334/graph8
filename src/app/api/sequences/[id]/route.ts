import { NextResponse } from "next/server";
import { dummySequences } from "@/lib/dummy-data";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    await new Promise((resolve) => setTimeout(resolve, 300));

    const sequence = dummySequences.find((seq) => seq.id === id);

    if (!sequence) {
      return NextResponse.json(
        { error: `Sequence with id ${id} not found` },
        { status: 404 }
      );
    }

    return NextResponse.json(sequence);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch sequence" },
      { status: 500 }
    );
  }
}
