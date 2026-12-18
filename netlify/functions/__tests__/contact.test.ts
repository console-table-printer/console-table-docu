/**
 * @jest-environment node
 */
import handler from "../contact";

const valid = {
  name: "Ada",
  email: "ada@example.com",
  message: "Hello, this is a test message.",
  turnstileToken: "token",
};

const post = (body: unknown) =>
  handler(new Request("http://localhost/api/contact", { method: "POST", body: JSON.stringify(body) }));

const env = {
  RESEND_API_KEY: "re_test",
  CONTACT_EMAIL: "inbox@example.com",
  RESEND_FROM_EMAIL: "onboarding@resend.dev",
  TURNSTILE_SECRET_KEY: "secret",
};

describe("contact function", () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    Object.assign(process.env, env);
    fetchMock.mockReset();
    global.fetch = fetchMock;
  });

  afterEach(() => {
    Object.keys(env).forEach((key) => delete process.env[key]);
  });

  it("rejects other methods", async () => {
    const response = await handler(new Request("http://localhost/api/contact"));
    expect(response.status).toBe(405);
  });

  it("rejects invalid JSON", async () => {
    const response = await handler(
      new Request("http://localhost/api/contact", { method: "POST", body: "{" }),
    );
    expect(response.status).toBe(400);
  });

  it.each([
    ["name", { name: "" }],
    ["email", { email: "not-an-email" }],
    ["message", { message: "short" }],
    ["token", { turnstileToken: "" }],
  ])("rejects a missing or invalid %s", async (_, override) => {
    const response = await post({ ...valid, ...override });
    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 503 when not configured", async () => {
    delete process.env.RESEND_API_KEY;
    expect((await post(valid)).status).toBe(503);
  });

  it("rejects a failed Turnstile check without sending mail", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ success: false }));
    expect((await post(valid)).status).toBe(400);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns 502 when Turnstile is unreachable", async () => {
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    expect((await post(valid)).status).toBe(502);
  });

  it("sends the message through Resend", async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ success: true }))
      .mockResolvedValueOnce(Response.json({ id: "1" }));

    const response = await post(valid);

    expect(response.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[1];
    expect(url).toBe("https://api.resend.com/emails");
    const sent = JSON.parse(init.body);
    expect(sent).toMatchObject({ to: ["inbox@example.com"], reply_to: "ada@example.com" });
    expect(sent.text).toContain(valid.message);
  });

  it("returns 502 when Resend fails", async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ success: true }))
      .mockResolvedValueOnce(new Response("", { status: 500 }));
    expect((await post(valid)).status).toBe(502);
  });
});
