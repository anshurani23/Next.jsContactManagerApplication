import { UserType } from "@/app/_types/user";
import { cookies } from "next/headers";

//Set session cookie
export const setSession = async(user: UserType) => {
    (await cookies()) .set("session", JSON.stringify(user),{
        httpOnly: true, 
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24, //1 day   
        path: "/",
    });
};
//Get session cookie
export const getSession = async(): Promise<UserType | null> => {
    const session = (await cookies()).get("session")?.value;    ;
    if (!session) {
        return null;
    }
   const user: UserType = JSON.parse(session);
   return user;
};
//Clear or Delete session cookie
export const deleteSession = async() => {
    const cookieStore = await cookies();
    cookieStore.delete("session");   
};
