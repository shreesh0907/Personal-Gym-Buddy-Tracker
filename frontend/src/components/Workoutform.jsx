import { useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import { useAuthContext } from "../hooks/useAuthContext";
import { apiUrl } from "../utils/api";

const Workoutform = () => {
  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();
  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user?.token) {
      setError("Please log in before adding a workout.");
      return;
    }

    const cleanTitle = title.trim();
    const numericLoad = Number(load);
    const numericReps = Number(reps);

    if (!cleanTitle || load === "" || reps === "" ||
        !Number.isFinite(numericLoad) || numericLoad < 0 ||
        !Number.isInteger(numericReps) || numericReps < 1) {
      setError("Enter an exercise title, a non-negative load, and a positive whole-number rep count.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(apiUrl("/api/workouts"), {
        method: "POST",
        body: JSON.stringify({
          title: cleanTitle,
          load: numericLoad,
          reps: numericReps,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(json.error || json.message || "Unable to add workout");
      }

      dispatch({ type: "CREATE_WORKOUT", payload: json.data });
      setTitle("");
      setLoad("");
      setReps("");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-md"
      onSubmit={handleSubmit}
    >
      <h3 className="mb-2 text-2xl font-bold text-gray-800">Add a New Workout</h3>

      <div>
        <label htmlFor="workout-title" className="mb-1 block font-medium text-gray-700">
          Exercise Title
        </label>
        <input
          id="workout-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label htmlFor="workout-load" className="mb-1 block font-medium text-gray-700">
          Load (kg)
        </label>
        <input
          id="workout-load"
          type="number"
          min="0"
          step="any"
          value={load}
          onChange={(event) => setLoad(event.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label htmlFor="workout-reps" className="mb-1 block font-medium text-gray-700">
          Reps
        </label>
        <input
          id="workout-reps"
          type="number"
          min="1"
          step="1"
          value={reps}
          onChange={(event) => setReps(event.target.value)}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting ? "Adding..." : "Add Workout"}
      </button>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-100 p-3 text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  );
};

export default Workoutform;
