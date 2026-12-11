import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { analyticsBasePath, analyticsRepositoryUrl } from "@/lib/business-analytics";
import {
  decisionMap,
  guideGroups,
  overviewDocument,
  referenceDescription,
  referenceMetadata,
  referenceTitle,
} from "../reference";

const overviewPath = `${analyticsBasePath}/overview`;
const guideCount = guideGroups.reduce((total, group) => total + group.guides.length, 0);

export const metadata = referenceMetadata(referenceTitle, referenceDescription, overviewPath);

export default function AnalyticsOverviewPage() {
  return (
    <CoursePageFrame title={referenceTitle} href={overviewPath} showNavBar={false}>
      <CourseOverview
        eyebrow="Field reference"
        title={referenceTitle}
        description={referenceDescription}
        audience="AI scientists and business-school instructors"
        format="Public research and teaching reference"
        facts={[
          {
            label: "Structure",
            value: `Five decision questions and ${guideCount} guides in ${guideGroups.length} groups`,
          },
        ]}
        action={{ label: "Open the reference", href: analyticsBasePath }}
        outcomes={[
          "Match a business decision to measurement, prediction, testing, optimization, or verification.",
          "Find research and examples by business function, then check the strength and limits of the evidence.",
          "Use public datasets, runnable labs, and studio cases to practice or teach a method.",
        ]}
        curriculum={
          <>
            <p>
              Start with the decision you need to support. Each question opens a
              focused guide; you can then follow its references into the rest of
              the collection.
            </p>
            <ol className="mt-5 space-y-3">
              {decisionMap.map(({ label, question, method, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-semibold text-teal-800 underline underline-offset-4"
                  >
                    {label}: {question}
                  </Link>{" "}
                  <span className="text-slate-600">{method}</span>
                </li>
              ))}
            </ol>
          </>
        }
        resources={
          <>
            <p>
              Browse the <Link href={analyticsBasePath + "#guides"}>complete guide directory</Link>. {overviewDocument && (
                <>
                  Read the{" "}
                  <Link
                    href={overviewDocument.href}
                    className="font-semibold text-teal-800 underline underline-offset-4"
                  >
                    collection notes and recent picks
                  </Link>{" "}
                  for the collection&apos;s scope and recent selections. {" "}
                </>
              )}
              You can also inspect the{" "}
              <a
                href={analyticsRepositoryUrl}
                className="font-semibold text-teal-800 underline underline-offset-4"
              >
                source repository
              </a>
              .
            </p>
          </>
        }
      />
    </CoursePageFrame>
  );
}
