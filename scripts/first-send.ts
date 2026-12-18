import Courier, { APIError } from "@trycourier/courier";

const email = process.env.DEMO_EMAIL?.trim();
if (!email || email === "YOUR_EMAIL") {
  console.error("Set DEMO_EMAIL in .env to your own email address, then run this again.");
  process.exit(1);
}
const courier = new Courier({ apiKey: process.env.COURIER_API_KEY });

try {
  const { requestId } = await courier.send.message({
    message: {
      to: { email },
      content: { title: "Hello from Courier", body: "Your Node.js app can send email." },
      routing: { method: "single", channels: ["email"] },
    },
  });
  // The SDK throws unless Courier accepted the request, so this line means it did.
  console.log(`Sent to ${email}. Request id: ${requestId}`);
} catch (error) {
  if (!(error instanceof APIError)) throw error;
  console.error(`Not sent. Courier didn't accept the request${error.status ? ` (${error.status})` : ""}: ${error.message}`);
  process.exit(1);
}
