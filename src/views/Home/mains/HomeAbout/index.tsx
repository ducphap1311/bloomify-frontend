// libs
import Link from "next/link";
// dataSources
import { HOME_FAQ } from "@/dataSources/Home";
// others
import { SITE_NAME } from "@/constants/seo";

const HomeAbout = () => (
  <section
    aria-labelledby="home-about-title"
    className="bg-card flex flex-col gap-6 rounded-xl border p-4 md:p-6"
  >
    <div className="flex flex-col gap-1">
      <h2 id="home-about-title" className="text-lg font-bold sm:text-xl">
        Music streaming, all in one place
      </h2>
      <p className="text-muted-foreground text-sm sm:text-base">
        {SITE_NAME} is a music streaming web app. Search for songs, build
        playlists, save the tracks you love and pick up where you left off on
        any device.
      </p>
    </div>
    <div className="flex flex-col gap-4">
      <h3 className="font-semibold">Frequently asked questions</h3>
      <dl className="grid gap-4 sm:grid-cols-2 sm:gap-x-6">
        {HOME_FAQ.map(({ question, answer, link }) => (
          <div key={question} className="flex flex-col gap-1">
            <dt className="text-sm font-medium sm:text-base">{question}</dt>
            <dd className="text-muted-foreground text-sm">
              {answer}
              {link && (
                <>
                  {" "}
                  <Link
                    href={link.href}
                    className="font-medium text-blue-600 hover:text-blue-600/80"
                  >
                    {link.label}
                  </Link>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default HomeAbout;
