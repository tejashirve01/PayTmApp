import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";

type Props = Omit<ImageProps, "src"> & {
  srcLight: string;
  srcDark: string;
};

const ThemeImage = (props: Props) => {
  const { srcLight, srcDark, ...rest } = props;

  return (
    <>
      <Image {...rest} src={srcLight} className="imgLight" />
      <Image {...rest} src={srcDark} className="imgDark" />
    </>
  );
};
export default function Home() {
  return (
    <div className={`${styles.page} bg-black text-white min-h-screen`}>
      <main className={styles.main}>
        <ThemeImage
          className={styles.logo}
          srcLight="turborepo-dark.svg"
          srcDark="turborepo-light.svg"
          alt="Turborepo logo"
          width={180}
          height={38}
          priority
        />

        <h1 className="text-4xl font-bold text-green-400 mb-4">
          Tailwind Test: If this is green & big, Tailwind works ✅
        </h1>

        <ol>
          <li>
            Get started by editing <code>apps/web/app/page.tsx</code>
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className={styles.ctas}>
          <Button appName="web" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
            Tailwind Button Test
          </Button>
        </div>
      </main>
    </div>
  );
}