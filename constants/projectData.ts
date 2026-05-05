
export interface Project {
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  tech: string[];
  live: string;
  github: string;
  img: string;
}

export const projects: Project[] = [
  {
    slug: "echo-vision",
    title: "Echo-Vision: Multimodal AI Assistant (Viya)",
    description: "High-performance multimodal AI bridging Computer Vision and Voice Interaction for hands-free orchestration.",
    fullDescription: "Echo-Vision is a high-performance, Multimodal AI Assistant (codenamed Viya) that bridges the gap between Computer Vision and Natural Language Interaction. It enables a completely hands-free user experience by identifying multiple objects in real-time through a camera feed and narrating the environment. Beyond vision, it acts as a system orchestrator, allowing users to launch mobile and web applications through intuitive voice commands.",
    tech: ["React.js", "Tailwind v4", "TensorFlow.js", "Web Speech API", "Framer Motion", "Edge Computing"],
    live: "https://echo-vision-viya-assistant.vercel.app/",
    github: "https://github.com/divyaSharma310/Echo-Vision-Viya-Assistant.git",
    img: "/projects/echo-vision.png"
  },
  {
    slug: "documind-ai",
    title: "DocuMind AI: Intelligent Document RAG System",
    description: "Secure enterprise RAG application to interact with private PDFs using Llama 3.3 and FAISS.",
    fullDescription: "DocuMind AI is a full-stack Retrieval-Augmented Generation (RAG) application designed for secure enterprise knowledge retrieval. It allows users to upload private PDF documents and interact with them through an intelligent chat interface. The system uses semantic search to provide context-aware answers, ensuring 100% data grounding and zero hallucinations.",
    tech: ["React.js", "FastAPI", "Python", "LangChain", "Llama 3.3-70B", "Groq Cloud", "FAISS", "Docker"],
    live: "https://documind-ai-divya.vercel.app/",
    github: "https://github.com/divyaSharma310/DocuMind-AI.git",
    img: "/projects/documind.png"
  },
  {
    slug: "ai-ecommerce",
    title: "ShopMate: AI-Augmented E-commerce Ecosystem",
    description: "Full-stack ecosystem featuring NLP-driven Smart Search for natural language range queries.",
    fullDescription: "ShopMate is a full-stack, AI-augmented E-commerce ecosystem featuring a high-performance storefront and a centralized Admin Dashboard. The platform's standout feature is an Intelligent Smart Search engine that utilizes Natural Language Processing (NLP) to interpret user intent for range-based queries (e.g., 'laptops between $500 and $1200'). It replaces traditional rigid filters with a fluid, AI-driven search experience, all backed by a robust relational database architecture.",
    tech: ["React.js", "Node.js", "PostgreSQL", "Redux", "Express.js", "NLP Search", "REST API"],
    live: "https://ai-powered-e-commerce-webapp.netlify.app",
    github: "https://github.com/divyaSharma310/AI-Powered-E-commerce-website.git",
    img: "/projects/ecommerce.png"
  }
];