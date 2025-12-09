"use server";
import { revalidatePath } from "next/cache";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { getSession } from "../_components/_lib/session";
import { ContactType } from "../_types/contact";

type FormState = {
  success: boolean;
  error?: string;
  message?: string;
};

export const createContactAction = async (
 
  prevState: FormState,
  formData: FormData
  ): Promise<FormState> => {
    if(!formData.get("name") || !formData.get("email")){
        return {success: false, error: "name is missing"};
    }
    const user = await getSession();
    const newContact = {
        name: formData.get("name") as string,
        email: formData.get("email") as string, 
        userId: user?.id as string,
    };

    try {
        await createContact(newContact);
        revalidatePath("/contact");
        return { success: true, message: "Contact created successfully" };
    } catch (error) {
        console.log("Error creating contact:", error);
        return { success: false, error: "Failed to create contact" };
    }
};

export const updateContactAction = async (
 
  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
    const id = formData.get("id") as string;
    const user = await getSession();

    const newContact: ContactType = {
        name: formData.get("name") as string,
        email: formData.get("email") as string, 
        userId: user?.id as string,
    };

    try {
        await updateContact(id, newContact);
        revalidatePath("/contact");
        return { success: true, message: "Contact updated successfully" };
    } catch (error) {
        console.log("Error updating contact:", error);
        return { success: false, error: "Failed to update contact" };
    }
};


export const deleteContactAction = async (

  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const id = formData.get("id") as string;
  try {
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error deleting contact:", error);
    return { success: false, error: "Failed to delete contact" };
  }
};

