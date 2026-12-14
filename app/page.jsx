import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

//components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";

const Home = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/*---text---*/}
          <div className="text-center xl:text-left order-2 xl:order-none ">
            <span className="text-xl">B.Tech CSE Graduate · Aspiring Java Full Stack Developer</span>
            <h1 className="h1">
              Hello I&#39;m <br /> <span className="text-accent">Musthaq</span>
            </h1>
            <p className="max-w-[500px] mb-9 mt-[20px] text-white/80">
              I&#39;m a 2026 Computer Science and Engineering graduate interested in Java, Spring Boot, REST APIs and responsive web applications. I am open to entry-level software development opportunities.
            </p>
            {/*---btn and socials---*/}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <a
                href="/resume"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="uppercase flex items-center gap-2"
                >
                  <span>View résumé</span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>

              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-11 h-11 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500 "
                />
              </div>
            </div>
          </div>

          {/*---photo---*/}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
      <div className="container mx-auto pb-10 text-center"><a className="underline text-white/70 hover:text-accent" href="https://mustaq-dev.vercel.app/">View alternate one-page portfolio</a></div>
    </section>
  );
};

export default Home;
