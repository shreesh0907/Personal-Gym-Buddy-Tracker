import { useEffect, useState } from "react";
import WorkoutDetails from "../components/WorkoutDetails";
import Workoutform from "../components/Workoutform";
import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import { useAuthContext } from "../hooks/useAuthContext";
import { apiUrl } from "../utils/api";

const Home = () => {
  const { workouts, dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchWorkouts = async () => {
      if (!user?.token) {
        setIsLoading(false);
        return;
      }

      try {
        setError("");
        const response = await fetch(apiUrl("/api/workouts"), {
          headers: { Authorization: `Bearer ${user.token}` },
          signal: controller.signal,
        });
        const json = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(json.error || json.message || "Unable to load workouts");
        }

        dispatch({
          type: "SET_WORKOUTS",
          payload: Array.isArray(json.data) ? json.data : [],
        });
      } catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchWorkouts();
    return () => controller.abort();
  }, [dispatch, user]);

  return (
    <main className="mx-auto max-w-7xl p-4 sm:p-8">
      {error && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-800" role="alert">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2" aria-label="Your workouts">
          {isLoading ? (
            <p role="status">Loading workouts...</p>
          ) : workouts.length === 0 ? (
            <p role="status">No workouts yet. Add your first workout.</p>
          ) : (
            workouts.map((workout) => (
              <WorkoutDetails key={workout._id} workout={workout} />
            ))
          )}
        </section>
        <aside className="h-fit lg:sticky lg:top-6">
          <Workoutform />
        </aside>
      </div>
    </main>
  );
};

export default Home;
