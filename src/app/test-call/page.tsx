"use client";

export default function TestCall() {
  const makeCall =
    async () => {
      const res =
        await fetch(
          "/api/call-lead",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              name: "Pratham",

              phone:
                "+918277777747",

              project:
                "Titan Park",
            }),
          }
        );

      const data =
        await res.json();

      console.log(data);

      alert(
        JSON.stringify(data)
      );
    };

  return (
    <div className="p-20">
      <button
        onClick={makeCall}
        className="rounded-lg bg-green-600 px-8 py-4 text-white"
      >
        Test AI Call
      </button>
    </div>
  );
}