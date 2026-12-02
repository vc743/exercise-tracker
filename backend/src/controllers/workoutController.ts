import { Request, Response } from "express";
import mongoose from "mongoose";
import Workout from "../models/workoutModel";

// get all workouts
const getWorkouts = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Request is not authorized" });
  }
  const user_id = req.user._id;

  const workouts = await Workout.find({ user_id }).sort({ createdAt: -1 });

  res.status(200).json(workouts);
};

// get a single workout
const getWorkout = async (req: Request, res: Response) => {
  const id = req.params.id as string;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "No such workout" });
  }

  const workout = await Workout.findById(id);

  if (!workout) {
    res.status(404).json({ error: "No such workout" });
  }

  res.status(200).json(workout);
};

// create a new workout
const createWorkout = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Request is not authorized" });
  }

  const { title, load, reps } = req.body;

  let emptyFields = [];

  if (!title) {
    emptyFields.push("title");
  }
  if (!load) {
    emptyFields.push("load");
  }
  if (!reps) {
    emptyFields.push("reps");
  }

  if (emptyFields.length > 0) {
    return res.status(400).json({ error: "Please fill in all the fields", emptyFields });
  }

  // add doc to db
  try {
    const user_id = req.user._id;
    const workout = await Workout.create({ title, load, reps, user_id });
    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
};

// delete a workout
const deleteWorkout = async (req: Request, res: Response) => {
  const id = req.params.id as string;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "No such workout" });
  }

  const workout = await Workout.findOneAndDelete({ _id: id });

  if (!workout) {
    res.status(400).json({ error: "No such workout" });
  }

  res.status(200).json(workout);
};

// update a workout
const updateWorkout = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ error: "Request is not authorized" });
  }

  const id = req.params.id as string;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No such workout" });
  }

  // Verify that the workout exists and belongs to the user
  const workout = await Workout.findOne({ _id: id });

  if (!workout) {
    return res.status(404).json({ error: "No such workout" });
  }

  // Verify that the workout belongs to the user
  if (workout.user_id !== req.user._id.toString()) {
    return res.status(403).json({ error: "Not authorized to update this workout" });
  }

  // Validate empty fields
  const { title, load, reps } = req.body;
  let emptyFields = [];

  if (title !== undefined && !title) {
    emptyFields.push("title");
  }
  if (load !== undefined && !load) {
    emptyFields.push("load");
  }
  if (reps !== undefined && !reps) {
    emptyFields.push("reps");
  }

  if (emptyFields.length > 0) {
    return res.status(400).json({ error: "Please fill in all the fields", emptyFields });
  }

  // Update the workout and return the updated version
  const updatedWorkout = await Workout.findOneAndUpdate(
    { _id: id },
    { ...req.body },
    { new: true } // Returns the updated document
  );

  res.status(200).json(updatedWorkout);
};

export { getWorkouts, getWorkout, createWorkout, deleteWorkout, updateWorkout };
