import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";

const contacts = [
  { title: "Email", label: "shaikmustaqahammed786@gmail.com", href: "mailto:shaikmustaqahammed786@gmail.com", icon: <FaEnvelope /> },
  { title: "GitHub", label: "mustaq888", href: "https://github.com/mustaq888", icon: <FaGithub /> },
  { title: "LinkedIn", label: "mustaq888", href: "https://www.linkedin.com/in/mustaq888/", icon: <FaLinkedinIn /> },
];

export default function Contact() {
  return (
    <section className="min-h-[80vh] py-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl bg-[#27272c] p-8">
          <p className="uppercase text-accent tracking-widest text-sm">Get in touch</p>
          <h1 className="text-4xl font-bold mt-4 mb-5">Open to fresher opportunities</h1>
          <p className="text-white/70 mb-6">I am interested in Java, backend and full stack development roles in Hyderabad, Bengaluru or remote India. Recruiters can contact me by email or LinkedIn.</p>
          <a className="rounded-full border border-accent text-accent px-5 py-3 inline-flex hover:bg-accent hover:text-primary" href="mailto:shaikmustaqahammed786@gmail.com">Compose email</a>
          <p className="text-sm text-white/60 mt-4">Opens your email app. This site does not collect or send messages itself.</p>
        </div>
        <div className="flex flex-col gap-4">
          {contacts.map(c => <a key={c.title} href={c.href} className="flex items-center gap-4 p-5 rounded-xl bg-[#232329] hover:border-accent border border-white/10"><span className="text-accent text-2xl">{c.icon}</span><span className="min-w-0"><span className="block text-white/60 text-sm">{c.title}</span><span className="block break-all">{c.label}</span></span></a>)}
        </div>
      </div>
    </section>
  );
}
