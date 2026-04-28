import type { Route } from "./+types/home";
//import { Welcome } from "../welcome/welcome";
import Navbar from "~/components/Navbar";
import { resumes } from "../../constants";
import ResumeCard from "~/components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResumeTune" },
    { name: "description", content: "Smartly check your resume for job!" },
  ];
}

export default function Home() {
  return <main className="bg-[url(./images/bg-main.svg)] bg-cover">
    <Navbar/>
    <section className="main-section">
          <div className="page-heading py-16">
            <h1>Track your Applications & Resume Ratings</h1>
            <h2>Review your submissions and check AI-Powered feedbacks</h2>
          </div>
      </section>

      {resumes.length > 0 &&(
        <div className="resumes-section">
          {resumes.map((resume)=>(
             <ResumeCard key={resume.id} resume={resume}></ResumeCard>
          ))}
        </div>
      )}

   </main>
}
