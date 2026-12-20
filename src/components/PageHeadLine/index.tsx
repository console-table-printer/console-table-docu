import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import React from "react";

import styles from "./styles.module.css";

const ColoredText = ({ text }) => <span className={styles.ColoredWords}>{text}</span>;
const UnColoredText = ({ text }) => <span>{text}</span>;

const GetStartedButton = () => (
  <div className={styles.GetStartButton}>
    <Link to={useBaseUrl("docs")}>GET STARTED</Link>
  </div>
);

const FeatureDemo = () => (
  <img
    className={styles.FeatureDemo}
    width={660}
    height={660}
    alt="Animated tour of console-table-printer features"
    src={useBaseUrl("img/features-demo-v3.gif")}
  />
);

const PageHeadLine = () => {
  return (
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
        </div>
        <FeatureDemo />
      </div>
    </div>
  );
};

export default PageHeadLine;
