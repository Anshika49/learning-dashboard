import HeroTile from "./HeroTile";
import ActivityTile from "./ActivityTile";
import CourseCard from "./CourseCard";
import Sidebar from "./SideBar";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
}

interface BentoGridProps {
  courses: Course[];
}

export default function BentoGrid({
  courses,
}: BentoGridProps) {
  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />

      <main className="flex-1 p-6">
        <section
          className="
            grid
            gap-4

            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          {/* Hero */}

          <div className="xl:col-span-2">
            <HeroTile />
          </div>

          {/* Dynamic Courses */}

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

          {/* Activity */}

          <div className="md:col-span-2">
            <ActivityTile />
          </div>
        </section>
      </main>
    </div>
  );
}