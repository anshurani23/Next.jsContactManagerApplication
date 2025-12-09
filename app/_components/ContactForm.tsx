"use client"; // lowercase is important

import { useActionState, useEffect } from "react";
import { ContactType } from "../_types/contact";
import { useRouter } from "next/navigation";

type FormState = {
  success: boolean;
  error?: string;
  message?: string; 
};

type ContactFormProps = {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  contact?: ContactType;
};

const ContactForm = ({ action, contact }: ContactFormProps) => {
  const router = useRouter();
  const initialState: FormState = { success: false };
  const [state, formAction] = useActionState(action, initialState);
  
  useEffect(() => {
    if (state?.success) {
      // Reset form or show success message
      if(state?.success){
        router.push("/contact");    
      }
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4">
        <input type="hidden" name="id" value={contact?.id} />
      <div>
        <label htmlFor="name" className="block text-sm font">
          Name
        </label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
          defaultValue={contact?.name|| ""}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div className="mt-3">
        <label htmlFor="email" className="block text-sm font">
          Email
        </label>
        <input
          type="email"
          name="email"
          required
          defaultValue={contact?.email || ""}
          placeholder="Enter your email"
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>
        {
           state?.error && (
            <div className="text-red-500 text-sm">{state.error}</div>
           ) 
        }
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Save Contact
      </button>
    </form>
  );
};

export default ContactForm;
