import { Link, useSearchParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";

const projects = {
  markaz: {
    title: "Markaz AI",
    category: "AI-powered multimodal marketplace",
    image: "/assets/imgs/pages/project-markaz.png",
    description: "A containerized e-commerce marketplace for intelligent product discovery. Shoppers can search with natural language or images, while semantic retrieval and multimodal embeddings surface relevant products and sellers.",
    skills: "React 19, Vite, Node.js, Express, MongoDB Atlas, Socket.IO, Redis, Pinecone, CLIP, BGE embeddings, Docker, Kubernetes",
    live: "https://markaz-ecommers.vercel.app/",
  },
  insightstream: {
    title: "InsightStream",
    category: "RAG-based news intelligence",
    image: "/assets/imgs/pages/project-insightstream.png",
    description: "A news intelligence platform that turns unstructured articles into searchable knowledge. It uses embeddings and semantic retrieval to find relevant context, answer questions, and summarize news.",
    skills: "Python, LangChain, embeddings, semantic retrieval, RAG, NLP, LLMs",
    live: "https://insight-stream-news.vercel.app/",
  },
  medcura: {
    title: "Medcura",
    category: "Healthcare appointment and consultation platform",
    image: "/assets/imgs/pages/project-medcura.png",
    description: "A full-stack healthcare platform for doctor discovery, appointment scheduling, online payments, and video consultations, with role-based dashboards and a medical-focused AI assistant.",
    skills: "React, Node.js, Express, MongoDB, Stripe, Jitsi API, Cloudinary, JWT, bcrypt, Groq API",
    live: "https://medcura-patient.vercel.app/",
  },
  detector: {
    title: "AI Content Detector",
    category: "Hybrid machine learning and deep learning",
    image: "/assets/imgs/pages/project-ai-content-detector.jpg",
    description: "A hybrid AI content detection system combining fine-tuned RoBERTa with Random Forest and K-Nearest Neighbors. It includes weighted voting, calibrated probabilities, sentence-level highlighting, and PDF/DOCX support, and is containerized for AWS deployment.",
    skills: "RoBERTa, Random Forest, KNN, Python, Flask, React, Vite, Docker, AWS ECS Fargate, EC2, GitHub Actions",
    live: "https://lnkd.in/dqAWsfqH",
  },
  wearly: {
    title: "Wearly",
    category: "Fashion e-commerce · Full-stack development",
    image: "/assets/imgs/pages/project-wearly.png",
    description: "A custom fashion e-commerce experience built from scratch, with responsive shopping flows, product browsing, cart management, and smooth user sessions.",
    skills: "MongoDB, Express, React, Node.js, Redux, Tailwind CSS",
    live: "https://lnkd.in/du9-MNb7",
  },
};

export default function PortfolioDetails2Page() {
  const [params] = useSearchParams();
  const project = projects[params.get("project") as keyof typeof projects] ?? projects.markaz;

  return (
    <>
      <PageMeta title={`${project.title} - Project Details`} />
      <main className="container pt-150 pb-130">
        <p className="text-uppercase fw-600">{project.category}</p>
        <h1 className="fz-ds-1 lh-1 fw-600">{project.title}</h1>
        <a href={project.live} target="_blank" rel="noreferrer" className="at-btn mt-20">Open live project ↗</a>
        <img src={project.image} alt={`${project.title} interface`} className="w-100 rounded-4 mt-50" />
        <div className="row mt-50 g-5">
          <section className="col-lg-7"><h2>Project overview</h2><p className="fz-font-lg">{project.description}</p></section>
          <section className="col-lg-5"><h2>Skills and tools</h2><p className="fz-font-lg">{project.skills}</p></section>
        </div>
        <Link to="/home-3" className="d-inline-block mt-30">← Back to projects</Link>
      </main>
    </>
  );
}
