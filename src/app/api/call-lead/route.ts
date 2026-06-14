import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      phone,
      name,
      project,
    } = body;

    console.log(
      "ASSISTANT ID:",
      process.env.VAPI_ASSISTANT_ID
    );

    console.log(
      "PHONE NUMBER ID:",
      process.env.VAPI_PHONE_NUMBER_ID
    );

    const response = await axios.post(
      "https://api.vapi.ai/call",
      {
        assistantId:
          process.env.VAPI_ASSISTANT_ID,

        phoneNumberId:
          process.env
            .VAPI_PHONE_NUMBER_ID,

        customer: {
          number: phone,
          name: name,
        },

        assistantOverrides: {
          variableValues: {
            customerName:
              name,

            projectInterested:
              project,
          },
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.VAPI_API_KEY}`,
          "Content-Type":
            "application/json",
        },
      }
    );

    return NextResponse.json({
      success: true,
      call: response.data,
    });
  } catch (error: any) {
    console.error(
      "VAPI ERROR:",
      error?.response?.data ||
        error.message
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.response?.data ||
          error.message,
      },
      {
        status: 500,
      }
    );
  }
}