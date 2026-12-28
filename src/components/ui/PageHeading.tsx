import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  subtitle: string;
  action?: ReactNode;
};

export default function PageHeading({
  title,
  subtitle,
  action,
}: PageHeadingProps) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
