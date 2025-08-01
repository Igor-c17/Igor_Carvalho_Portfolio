//Links
import Links from "next/link";

// icons
import {
  RiYoutubeLine,
  RiInstagramLine,
  RiLinkedinLine,
  RiGithubLine,
  RiPinterestLine,
} from "react-icons/ri";

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      <Links
        href={"https://www.instagram.com/i.guuu_c17/"}
        target="blank"
        className="hover:text-accent transition-all duration-300"
      >
        <RiInstagramLine />
      </Links>
      <Links
        href={"https://www.youtube.com/channel/UCqI3yHA1BHR2Pdn09Qu7VGA"}
        className="hover:text-accent transition-all duration-300"
        target="blank"
      >
        <RiYoutubeLine />
      </Links>
      <Links
        href={
          "https://www.linkedin.com/in/igor-cau%C3%A3-carvalho-reis-3336aa241/"
        }
        className="hover:text-accent transition-all duration-300"
        target="blank"
      >
        <RiLinkedinLine />
      </Links>
      <Links
        href={"https://github.com/Igor-c17"}
        className="hover:text-accent transition-all duration-300"
        target="blank"
      >
        <RiGithubLine />
      </Links>
    </div>
  );
};

export default Socials;
