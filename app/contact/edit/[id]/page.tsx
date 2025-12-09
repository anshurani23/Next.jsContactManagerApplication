import ContactForm from "@/app/_components/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";
import React from "react";

const EditContactPage = async ({ params }: { params: Promise<{ id: string }>}) => {
  const { id } = await params;
  const contact = await getContactById(id); // Assume this function fetches contact details by ID
  console.log("Editing contact:=>", contact);
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Edit Contact</h1>
      <ContactForm action={updateContactAction} contact={contact} />
    </div>
  );
};

export default EditContactPage;

