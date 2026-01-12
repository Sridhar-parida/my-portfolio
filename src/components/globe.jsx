import IconCloud from "./ui/icon-cloud";

const slugs = [
  "javascript",
  "react",
  "html5",
  "css3",
  "java",
  "postgresql",
  "hibernate",
  "git",
  "springboot",
  "github",
  "spring",
  "visualstudiocode",
  "eclipseide",
  "mysql",
  "maven",
"bootstrap"];

function IconCloudDemo() {
  return (
    <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg  px-20 pb-20 pt-8 bg-transparent">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}

export default IconCloudDemo;
