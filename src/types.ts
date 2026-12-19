export type Site = {
  /** Short name used in the header. */
  NAME: string;
  FULL_NAME: string;
  ROLE: string;
  EMAIL: string;
  NUM_POSTS_ON_HOMEPAGE: number;
  NUM_PROJECTS_ON_HOMEPAGE: number;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type SocialName = "github" | "linkedin" | "email";

export type Social = {
  NAME: SocialName;
  LABEL: string;
  HREF: string;
};

export type Socials = Social[];
