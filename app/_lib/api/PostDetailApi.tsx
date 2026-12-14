import { BASE_URL } from "@/app/constans";
import type { PostDetail } from "@/app/types/Post";

export const getPostDetailApi = async (id: string): Promise<PostDetail> => {

  const res = await fetch(`${BASE_URL}/dev/posts/${id}`);

  if(!res.ok) throw new Error("API request failed");

  return res.json();

}