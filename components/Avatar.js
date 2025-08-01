// next img
import Image from "next/image";

const Avatar = () => {
  return (
    <div className="hidden xl:flex xl:max-w-none">
      <Image
        src={"/Igor Carvalho.png"}
        width={737}
        height={678}
        alt="Igor Carvalho"
        className="translate-z-0 w-full h-full"
      />
    </div>
  );
};

export default Avatar;
