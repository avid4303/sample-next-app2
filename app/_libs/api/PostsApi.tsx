import { BASE_URL } from "@/app/constans";
import { Respose } from "@/app/types/Post";

export const getPostApi = async(): Promise<Respose> => {
  const res = await fetch(`${BASE_URL}/dev/posts`);

  if(!res.ok){
    throw new Error("API request failed");
  }

  return res.json();
} 