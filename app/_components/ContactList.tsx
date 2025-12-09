import React from "react";
import { ContactType } from "../_types/contact";
import { FiEdit } from "react-icons/fi";
import Link from "next/link";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";


const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
  return (
    <div className="space-y-4 ">
      {contacts.map((contact) => (
        <div key={contact.id} className="p-4 border rounded lg">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">{contact.name}</h2>
              <p>{contact.email}</p>
            </div>
            <div className="flex items-center self-center gap-2">
              <Link
                href={`/contact/edit/${contact.id}`}
                className="flex items-center gap-2 text-sm hover:text-blue-600 px-3 py-2 border rounded-lg hover:bg-gray-100"
              >
                <FiEdit className="text-blue-600" />
                Edit
              </Link>
              <DeleteButton action={deleteContactAction} contact={contact} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
