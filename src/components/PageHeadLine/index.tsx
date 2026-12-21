import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import React from "react";

import styles from "./styles.module.css";

const ColoredText = ({ text }) => <span className={styles.ColoredWords}>{text}</span>;
const UnColoredText = ({ text }) => <span>{text}</span>;

const GetStartedButton = () => (
  <div className={styles.GetStartButton}>
    <Link to={useBaseUrl("docs")}>READ THE DOCS</Link>
  </div>
);

const Badges = () => (
  <div className={styles.Badges}>
    <a href="https://github.com/console-table-printer/console-table-printer">
      <img
        alt="GitHub stars"
        src="https://img.shields.io/github/stars/console-table-printer/console-table-printer?style=for-the-badge&logo=github"
      />
    </a>
    <a href="https://www.npmjs.com/package/console-table-printer">
      <img
        alt="npm downloads per week"
        src="https://img.shields.io/npm/dw/console-table-printer?style=for-the-badge&logo=npm"
      />
    </a>
  </div>
);

const FeatureDemo = () => (
  <img
    className={styles.FeatureDemo}
    width={1360}
    height={560}
    alt="Animated tour of console-table-printer features"
    src={useBaseUrl("img/features-demo-v4.gif")}
  />
);

const PageHeadLine = () => {
  return (
    <>
      <div className={styles.Headline}>
        <div className={styles.HeadlineSub}>
          <div className={styles.HeadlineIntro}>
            <h1 className={styles.HeadlineText}>
              <UnColoredText text="Print" />
              <ColoredText text=" colorful Tables" />
              <UnColoredText text=" on Console, directly from" />
              <ColoredText text=" JSON string" />
            </h1>
            <GetStartedButton />
            <Badges />
          </div>
        </div>
      </div>
      <div className={styles.DemoRow}>
        <FeatureDemo />
      </div>
    </>
  );
};

export default PageHeadLine;
