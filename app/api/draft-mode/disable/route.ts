import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export const GET = async (request: NextRequest) => {
  (await draftMode()).disable();
  return NextResponse.redirect(new URL("/", request.url));
};
