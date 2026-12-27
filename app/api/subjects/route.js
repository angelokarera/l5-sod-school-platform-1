import { NextResponse } from "next/server";
import { subjects } from "../../../data/subjects";

// Optional Route Handler: app/api/subjects/route.js
// Visiting http://localhost:3000/api/subjects returns our subjects as JSON.
// This does NOT use a database. It only reads our local data/subjects.js file.

export async function GET() {
  return NextResponse.json({
    count: subjects.length,
    subjects: subjects.map((subject) => ({
      id: subject.id,
      name: subject.name,
      description: subject.description,
      topics: subject.topics.length,
    })),
  });
}
