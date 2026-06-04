
import { supabase } from "../app/lib/supabase";
import BentoGrid from "./components/BentoGrid";

async function getCourses() {
  const { data, error } = await supabase
    .from("courses")
    .select("*");

  if (error) throw error;

  return data;
}

export default async function Home() {
  const courses = await getCourses();

  return (
    <main>
      { <BentoGrid courses={courses} /> }
    </main>
  );
}