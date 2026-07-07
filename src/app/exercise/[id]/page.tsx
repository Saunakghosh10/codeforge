import { notFound } from "next/navigation";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { ExerciseWorkspace } from "@/components/exercise/exercise-workspace";
import { getExercise } from "@/data/exercises";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ExercisePage({ params }: PageProps) {
  const { id } = await params;
  const exerciseData = getExercise(id);

  if (!exerciseData) {
    notFound();
  }

  return (
    <>
      <DashboardNav />
      <ExerciseWorkspace exerciseData={exerciseData} />
    </>
  );
}
