
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import StatusDropdown from "@/components/dashboard/StatusDropdown";
import LogoutButton from "@/components/dashboard/LogoutButton";

export default async function LeadsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }


 const {
  data: leads,
  error,
} = await supabase
    .from("leads")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    return (
      <div className="p-10">
        Error loading leads
      </div>
    );
  }
  const totalLeads = leads?.length || 0;

const newLeads =
  leads?.filter(
    (lead) => lead.status === "New"
  ).length || 0;

const contactedLeads =
  leads?.filter(
    (lead) =>
      lead.status === "Contacted"
  ).length || 0;

const convertedLeads =
  leads?.filter(
    (lead) =>
      lead.status === "Converted"
  ).length || 0;

  return (
    <div className="min-h-screen bg-[#F8F5F2] p-10">
      <div className="mb-8 flex items-center justify-between">
  <h1 className="text-4xl font-bold text-[#8B4E34]">
    Leads Dashboard
  </h1>

  <LogoutButton />
</div>
      <div className="mb-8 grid gap-6 md:grid-cols-4">
  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-gray-500">
      Total Leads
    </p>

    <h2 className="text-3xl font-bold text-[#8B4E34]">
      {totalLeads}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-gray-500">
      New Leads
    </p>

    <h2 className="text-3xl font-bold text-green-600">
      {newLeads}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-gray-500">
      Contacted
    </p>

    <h2 className="text-3xl font-bold text-blue-600">
      {contactedLeads}
    </h2>
  </div>

  <div className="rounded-xl bg-white p-6 shadow">
    <p className="text-gray-500">
      Converted
    </p>

    <h2 className="text-3xl font-bold text-purple-600">
      {convertedLeads}
    </h2>
  </div>
</div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full">
          <thead className="bg-[#8B4E34] text-white">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Project
              </th>

              <th className="p-4 text-left">
                Plot Size
              </th>

              <th className="p-4 text-left">
                Contact Time
              </th>

              <th className="p-4 text-left">
                Budget
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Message
              </th>
            </tr>
          </thead>

          <tbody>
            {leads?.map((lead) => (
              <tr
                key={lead.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="p-4">
                  {lead.name}
                </td>

                <td className="p-4">
                  {lead.phone}
                </td>

                <td className="p-4">
                  {lead.email}
                </td>

                <td className="p-4">
                  {lead.project_interested}
                </td>

                <td className="p-4">
                  {lead.plot_size}
                </td>

                <td className="p-4">
                  {
                    lead.preferred_contact_time
                  }
                </td>

                <td className="p-4">
                  {lead.budget}
                </td>

                <td className="p-4">
  <StatusDropdown
    leadId={lead.id}
    currentStatus={
      lead.status || "New"
    }
  />
</td>

                <td className="p-4">
                  <details>
                    <summary className="cursor-pointer text-[#8B4E34]">
                      View
                    </summary>

                    <div className="mt-2 max-w-xs whitespace-normal text-sm text-gray-600">
                      {lead.message}
                    </div>
                  </details>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}