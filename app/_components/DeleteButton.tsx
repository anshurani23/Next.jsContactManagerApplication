"use client";

import React, { useActionState } from "react";
import { ContactType } from "../_types/contact";
import { FiTrash2 } from "react-icons/fi";

type DeleteState = {
  success: boolean;
  message?: string;
};

type DeleteButtonProps = {
  action: (prevState: DeleteState, formData: FormData) => Promise<DeleteState>;
  contact?: ContactType;
};

const DeleteButton = ({ action, contact }: DeleteButtonProps) => {
  const initialState: DeleteState = { success: false };
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={contact?.id} />

      <button
        type="submit"
        className="flex items-center gap-2 px-3 py-2 border border-red-600 rounded-lg hover:bg-gray-100 text-sm text-red-600"
        onClick={(e) => {
          if (!confirm(`Are you sure you want to delete ${contact?.name}?`)) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-600 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;

