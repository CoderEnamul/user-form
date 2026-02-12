'use server'

import { revalidatePath } from "next/cache";
import { createUser } from "../lib/users";

const addUser = async (formData) =>  {

  const userData = {
    name: formData.get("name"),
    email: formData.get("email"),
  }

 try{
  const user = await createUser(userData);
  
  // revalidation path
  revalidatePath("/");
  
 }catch(error){
  console.log(error);
 }
  
}

export default addUser;