"use client";

import { motion } from "framer-motion";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";

const projects = [
  {
    "title": "Support Desk",
    "stack": "Java · Spring Boot · REST · JPA",
    "description": "Support ticket workflow with validation, optimistic locking and local H2 persistence. Live browser demo stores tickets locally.",
    "repo": "support-desk",
    "live": "https://support-desk-zeta-five.vercel.app/"
  },
  {
    "title": "Finora Ledger",
    "stack": "Java · JDBC · PostgreSQL",
    "description": "Virtual ledger practice project with transactional updates and idempotent requests. No real payments.",
    "repo": "finora-ledger",
    "live": "https://finora-mustaq888.vercel.app/"
  },
  {
    "title": "FreshTrack",
    "stack": "JavaScript · Local storage · CSV",
    "description": "Track job applications, avoid duplicates, filter status and export CSV; data stays in the browser.",
    "repo": "fresher-application-tracker",
    "live": "https://fresher-application-tracker.vercel.app/"
  },
  {
    "title": "Path Atlas",
    "stack": "JavaScript · Dijkstra · SVG",
    "description": "Interactive weighted graph visualizer showing shortest path algorithm steps.",
    "repo": "route-algorithm-visualizer",
    "live": "https://route-algorithm-visualizer.vercel.app/"
  },
  {
    "title": "API Workbench",
    "stack": "JavaScript · REST · JSON",
    "description": "Local simulated REST API with request templates, status codes and JSON inspection.",
    "repo": "api-workbench",
    "live": "https://api-workbench-iota.vercel.app/"
  },
  {
    "title": "DataLoom",
    "stack": "JavaScript · CSV · Data validation",
    "description": "Browser-based data profiling, duplicate detection, cleaning and CSV export.",
    "repo": "csv-data-quality-lab",
    "live": "https://csv-data-quality-lab.vercel.app/"
  },
  {
    "title": "ChapterCorner",
    "stack": "React · Vite",
    "description": "Fictional bookstore with catalog filters, persistent browser cart and simulated checkout.",
    "repo": "book-store",
    "live": "https://book-store-wine-iota.vercel.app/"
  },
  {
    "title": "MEDCONNECT",
    "stack": "React · Express · MongoDB",
    "description": "Healthcare-themed team project. Frontend demo; production database-backed workflows unavailable.",
    "repo": "MEDCONNECT",
    "live": "https://medconnect-vert.vercel.app/"
  },
  {
    "title": "Wish",
    "stack": "Java · Spring Boot · React · MongoDB",
    "description": "Wishlist and price-comparison project with mock AI features. Frontend loads; catalogue API unavailable while database connection is pending.",
    "repo": "wish",
    "live": "https://wish-wine-gamma.vercel.app/"
  },
  {
    "title": "My Deen Journey",
    "stack": "React · TypeScript · Vite",
    "description": "Personal spirituality and habit-tracking web application.",
    "repo": "my-deen-journey",
    "live": "https://my-deen-journey.vercel.app/"
  },
  {
    "title": "Mustaq Vision",
    "stack": "HTML · CSS · JavaScript",
    "description": "Educational eyewear storefront with product, cart and account page layouts.",
    "repo": "e-commerce-website",
    "live": "https://e-commerce-website-two-iota.vercel.app/"
  },
  {
    "title": "CrediKhaata",
    "stack": "React · Vite · Local storage",
    "description": "Credit ledger practice app with simulated login, repayment records and PDF statements.",
    "repo": "creditkhata",
    "live": "https://creditkhata-psi.vercel.app/"
  },
  {
    "title": "Nxt Assess",
    "stack": "React · React Router",
    "description": "Coursework assessment app; external course API requires appropriate access.",
    "repo": "nxt_assess",
    "live": "https://nxt-assess-mu.vercel.app/"
  },
  {
    "title": "Wishlist Academic Presentation",
    "stack": "React · TypeScript · Vite",
    "description": "Interactive team academic presentation on wishlist price comparison.",
    "repo": "shaik-ahammed",
    "live": "https://shaik-ahammed.vercel.app/"
  },
  {
    "title": "Marketplace UI Study",
    "stack": "HTML · CSS",
    "description": "Educational marketplace interface study; not an official marketplace.",
    "repo": "flipK-redesign",
    "live": "https://flip-k-redesign.vercel.app/"
  },
  {
    "title": "Wishlist Django Prototype",
    "stack": "Python · Django · SQLite",
    "description": "Earlier local-development Django apparel wishlist project; no verified public deployment.",
    "repo": "wish-list-product",
    "live": null
  }
];

export default function Work() {
  return (
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.4 } }} className="min-h-[80vh] py-12">
      <div className="container mx-auto px-4">
        <p className="text-accent uppercase tracking-widest text-sm">Project directory</p>
        <h1 className="text-4xl font-bold mt-2 mb-4">Projects &amp; live demonstrations</h1>
        <p className="text-white/60 max-w-3xl mb-8">Coursework, practice and AI-assisted portfolio projects. Explore all project repositories below. Each source link includes setup and scope; demos are educational, not production services.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p,i) => (
            <article key={p.repo} className="rounded-xl bg-[#232329] border border-white/10 p-7 flex flex-col gap-4">
              <span className="text-accent font-mono text-sm">{String(i+1).padStart(2,"0")} / PROJECT</span>
              <h2 className="text-2xl font-bold">{p.title}</h2>
              <p className="text-accent text-sm">{p.stack}</p>
              <p className="text-white/70 flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-3 mt-3">
                {p.live ? <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full border border-accent px-4 py-2 flex gap-2 items-center text-accent hover:bg-accent hover:text-primary"><BsArrowUpRight /> Live demo</a> : <span className="text-white/60 text-sm px-2 py-3">Local project only</span>}
                <a href={"https://github.com/mustaq888/"+p.repo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-4 py-2 flex gap-2 items-center hover:border-accent"><BsGithub /> Source code</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
