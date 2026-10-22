import type { Metadata } from "next";
import SleepQuizClient from "./SleepQuizClient";

export const metadata: Metadata = {
  title: "Sleep Quiz | Find Your Sleep Score · MelloLeaf Wellness",
  description:
    "Answer 5 quick questions and get your personalised sleep score with science-backed recommendations. Free. Takes less than 2 minutes.",
};

export default function SleepQuizPage() {
  return <SleepQuizClient />;
}
