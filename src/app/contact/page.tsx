"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

const formSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  phone: z
    .string()
    .regex(
      /^[0-9]{10}$/,
      "Phone number must be exactly 10 digits"
    ),

  email: z
    .string()
    .email("Enter a valid email"),

  budget: z
    .string()
    .min(1, "Budget is required"),

  propertyType: z
    .string()
    .min(1, "Please select a project"),

  plotSize: z
    .string()
    .min(1, "Please select a plot size"),

  preferredContactTime: z
    .string()
    .min(
      1,
      "Please select a preferred contact time"
    ),

  message: z
    .string()
    .min(
      10,
      "Message must be at least 10 characters"
    ),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (
  data: FormData
) => {
  try {
    const {
      data: lead,
      error,
    } = await supabase
      .from("leads")
      .insert([
        {
          name: data.name,
          phone: data.phone,
          email: data.email,
          budget: data.budget,

          property_type:
            data.propertyType,

          project_interested:
            data.propertyType,

          plot_size:
            data.plotSize,

          preferred_contact_time:
            data.preferredContactTime,

          message: data.message,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error(error);

      alert(
        "Failed to submit inquiry"
      );

      return;
    }

    try {
      const response =
        await fetch(
          "/api/call-lead",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              leadId: lead.id,

              name: lead.name,

              phone:
                "+91" +
                lead.phone,

              project:
                lead.project_interested,
            }),
          }
        );

      const result =
        await response.json();

      console.log(
        "AI CALL RESULT:",
        result
      );

      await supabase
        .from("leads")
        .update({
          ai_called: true,
          ai_call_time:
            new Date().toISOString(),
        })
        .eq("id", lead.id);
    } catch (callError) {
      console.error(
        "AI Call Failed:",
        callError
      );
    }

    alert(
      "Inquiry Submitted Successfully!"
    );

    reset();
  } catch (err) {
    console.error(err);

    alert(
      "Something went wrong. Please try again."
    );
  }
};

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F8F5F2] px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-5xl font-bold text-[#8B4E34]">
              Contact Titan Properties
            </h1>

            <p className="text-lg text-gray-600">
              Let's help you find the
              perfect investment
              opportunity.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h2 className="mb-8 text-3xl font-bold text-[#8B4E34]">
                Get In Touch
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="mb-2 font-semibold text-[#8B4E34]">
                    Office Address
                  </h3>

                  <p className="text-gray-600">
                    #123, 4th Floor,
                    Satellite Complex
                    <br />
                    Koppikar Road
                    <br />
                    Hubballi - 580023
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-[#8B4E34]">
                    Phone
                  </h3>

                  <p className="text-gray-600">
                    +91 9060040007
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-[#8B4E34]">
                    Email
                  </h3>

                  <p className="text-gray-600">
                    info@titanpropertiesindia.com
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold text-[#8B4E34]">
                    Working Hours
                  </h3>

                  <p className="text-gray-600">
                    Monday - Saturday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <form
              onSubmit={handleSubmit(
                onSubmit
              )}
              className="rounded-2xl bg-white p-8 shadow-lg"
            >
              <h2 className="mb-8 text-3xl font-bold text-[#8B4E34]">
                Send Inquiry
              </h2>

              <div className="space-y-5">
                <div>
                  <input
                    {...register("name")}
                    placeholder="Full Name"
                    className="w-full rounded-md border p-3"
                  />

                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.name
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <input
                    {...register("phone")}
                    placeholder="Phone Number"
                    className="w-full rounded-md border p-3"
                  />

                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.phone
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <input
                    {...register("email")}
                    placeholder="Email Address"
                    className="w-full rounded-md border p-3"
                  />

                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.email
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <input
                    {...register("budget")}
                    placeholder="Budget"
                    className="w-full rounded-md border p-3"
                  />

                  {errors.budget && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.budget
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <select
                    {...register(
                      "propertyType"
                    )}
                    className="w-full rounded-md border p-3"
                  >
                    <option value="">
                      Select Project
                    </option>

                    <option value="Titan Park">
                      Titan Park
                    </option>

                    <option value="Titan Estate">
                      Titan Estate
                    </option>

                    <option value="Commercial Project">
                      Commercial
                      Project
                    </option>

                    <option value="Upcoming Keshwapur Layout">
                      Upcoming
                      Keshwapur Layout
                    </option>

                    <option value="General Inquiry">
                      General Inquiry
                    </option>
                  </select>

                  {errors.propertyType && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors
                          .propertyType
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <select
                    {...register(
                      "plotSize"
                    )}
                    className="w-full rounded-md border p-3"
                  >
                    <option value="">
                      Preferred Plot
                      Size
                    </option>

                    <option value="30x40">
                      30 x 40
                    </option>

                    <option value="30x50">
                      30 x 50
                    </option>

                    <option value="Custom">
                      Custom
                      Requirement
                    </option>
                  </select>

                  {errors.plotSize && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors
                          .plotSize
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <select
                    {...register(
                      "preferredContactTime"
                    )}
                    className="w-full rounded-md border p-3"
                  >
                    <option value="">
                      Preferred
                      Contact Time
                    </option>

                    <option value="Morning">
                      Morning
                    </option>

                    <option value="Afternoon">
                      Afternoon
                    </option>

                    <option value="Evening">
                      Evening
                    </option>

                    <option value="Anytime">
                      Anytime
                    </option>
                  </select>

                  {errors.preferredContactTime && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors
                          .preferredContactTime
                          .message
                      }
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    {...register(
                      "message"
                    )}
                    placeholder="Tell us about your requirements..."
                    className="h-40 w-full rounded-md border p-3"
                  />

                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.message
                          .message
                      }
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    isSubmitting
                  }
                  className="w-full rounded-md bg-[#8B4E34] py-4 text-white transition hover:bg-[#6d3b28]"
                >
                  {isSubmitting
                    ? "Submitting..."
                    : "Submit Inquiry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}