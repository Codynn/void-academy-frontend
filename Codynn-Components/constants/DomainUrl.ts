export const DomainUrl: string =
  process.env.NODE_ENV === "development"
    ? "http://localhost:9787"
    : "https://www.codynn.com";
