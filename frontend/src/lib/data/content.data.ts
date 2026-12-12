import type { TFunction } from "i18next";

export type TermsSection = {
  title: string;
  content: string[];
};

const termsOfServiceContentCounts = [1, 3, 4, 2, 3, 3, 1, 2, 3, 2, 2, 1];

export function getTermsOfService(t: TFunction): TermsSection[] {
  return termsOfServiceContentCounts.map((contentCount, sectionIndex) => ({
    title: t(`termsAndConditions.sections.${sectionIndex}.title`),
    content: Array.from({ length: contentCount }, (_, contentIndex) =>
      t(`termsAndConditions.sections.${sectionIndex}.content.${contentIndex}`),
    ),
  }));
}

export type PrivacyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type PrivacySection = {
  title: string;
  content: PrivacyBlock[];
};

type PrivacyBlockSpec = { type: "paragraph" } | { type: "list"; count: number };

const privacyPolicySpec: PrivacyBlockSpec[][] = [
  [{ type: "paragraph" }],
  [{ type: "paragraph" }],
  [{ type: "paragraph" }, { type: "list", count: 4 }],
  [{ type: "paragraph" }, { type: "list", count: 5 }],
  [{ type: "paragraph" }, { type: "list", count: 4 }],
  [{ type: "paragraph" }, { type: "list", count: 6 }],
  [{ type: "paragraph" }, { type: "list", count: 7 }, { type: "paragraph" }],
  [{ type: "paragraph" }],
  [{ type: "paragraph" }, { type: "list", count: 5 }],
  [{ type: "paragraph" }, { type: "paragraph" }],
];

export function getPrivacyPolicy(t: TFunction): PrivacySection[] {
  return privacyPolicySpec.map((blockSpecs, sectionIndex) => ({
    title: t(`privacyPolicy.sections.${sectionIndex}.title`),
    content: blockSpecs.map((blockSpec, blockIndex) => {
      const baseKey = `privacyPolicy.sections.${sectionIndex}.content.${blockIndex}`;

      if (blockSpec.type === "paragraph") {
        return { type: "paragraph", text: t(baseKey) } as const;
      }

      return {
        type: "list",
        items: Array.from({ length: blockSpec.count }, (_, itemIndex) =>
          t(`${baseKey}.${itemIndex}`),
        ),
      } as const;
    }),
  }));
}

export type RankingSection = {
  title: string;
  description: string;
  points: string[];
};

const rankingPointsCount = [3, 4, 3, 3];

export function getRankingSections(t: TFunction): RankingSection[] {
  return rankingPointsCount.map((pointCount, sectionIndex) => ({
    title: t(`howWeRank.sections.${sectionIndex}.title`),
    description: t(`howWeRank.sections.${sectionIndex}.description`),
    points: Array.from({ length: pointCount }, (_, pointIndex) =>
      t(`howWeRank.sections.${sectionIndex}.points.${pointIndex}`),
    ),
  }));
}

export type ReviewSection = {
  title: string;
  content: string[];
};

const reviewSectionsContentCounts = [2, 1, 1];

export function getHowDoILeaveAReviewSections(t: TFunction): ReviewSection[] {
  return reviewSectionsContentCounts.map((contentCount, sectionIndex) => ({
    title: t(`howDoILeaveAReview.sections.${sectionIndex}.title`),
    content: Array.from({ length: contentCount }, (_, contentIndex) =>
      t(`howDoILeaveAReview.sections.${sectionIndex}.content.${contentIndex}`),
    ),
  }));
}
