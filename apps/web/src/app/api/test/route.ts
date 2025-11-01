export async function GET() {
  return Response.json({
    message:
      "Hello, world! " +
      process.env.MY_ENV +
      " " +
      process.env.NEXT_PUBLIC_TEST,
  });
}
