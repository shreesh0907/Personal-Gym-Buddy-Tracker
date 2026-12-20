import { useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkoutContext";
import { useAuthContext } from "../hooks/useAuthContext";
import { apiUrl } from "../utils/api";

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!user?.token) {
      setError("Please log in before deleting a workout.");
      return;
    }

    setError("");
    setIsDeleting(true);

    try {
      const response = await fetch(apiUrl(`/api/workouts/${workout._id}`), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const json = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(json.error || json.message || "Unable to delete workout");
      }

      // The API wraps the deleted document in its data property.
      dispatch({ type: "DELETE_WORKOUT", payload: json.data });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article className="m-5 rounded-xl border border-gray-200 bg-white p-5 shadow-md transition-shadow duration-300 hover:shadow-lg">
      <h2 className="mb-3 text-xl font-bold text-yellow-800"><u>{workout.title}</u></h2>
      <p className="mb-2 text-gray-700"><strong>Load (kg): </strong>{workout.load}</p>
      <p className="mb-2 text-gray-700"><strong>Reps: </strong>{workout.reps}</p>
      <p className="text-sm text-gray-500">{new Date(workout.createdAt).toLocaleString()}</p>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="mt-3 rounded-lg bg-red-500 px-4 py-2 font-medium text-white transition-colors hover:bg-red-600 disabled:cursor-wait disabled:opacity-60"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>

      {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
    </article>
  );
};

export default WorkoutDetails;
