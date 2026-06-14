"use client";
export default function TestWebhook() {
  const testWebhook = async () => {
    const res = await fetch(
      "/api/vapi-webhook",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          test: true,
        }),
      }
    );

    const data =
      await res.json();

    alert(
      JSON.stringify(data)
    );
  };

  return (
    <button
      onClick={testWebhook}
    >
      Test Webhook
    </button>
  );
}