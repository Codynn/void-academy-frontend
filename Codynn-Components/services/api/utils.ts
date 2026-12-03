import baseUrl from "../baseUrl";

export async function getLatestBundle() {
  try {
    const res = await fetch(
      `${baseUrl}/challengeBundle/latest?sortBy=index&sortOrder=asc`,
    );

    if (!res.ok) {
      throw new Error(res.statusText);
    }
    return res.json();
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Error occured while fetching latest bundle");
  }
}

export async function getMostEnrolledBundle() {
  try {
    const res = await fetch(
      `${baseUrl}/challengeBundle/mostEnrolled?sortBy=index&sortOrder=asc`,
    );

    if (!res.ok) {
      throw new Error(res.statusText);
    }

    return res.json();
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }

    throw new Error("Error occurred while fetching the most enrolled bundle");
  }
}

export async function getFilteredChallenges(
  page: number,
  filters: any,
  complexity: number,
) {
  try {
    let filteredUrl = `${baseUrl}/challengesPaginated?page=${page}&q=${filters.query}&category=${filters.category}`;

    filteredUrl = filteredUrl.replace(/&complexity=[^&]*/, "");
    filteredUrl = filteredUrl.replace(/&q=[^&]*/, "");

    if (complexity !== 0) {
      filteredUrl += `&complexity=${complexity}`;
    }
    if (filters.query) {
      filteredUrl += `&q=${filters.query}`;
    }

    const res = await fetch(filteredUrl);

    if (res.ok) {
      return res.json();
    }
    return { data: [] };
  } catch (err) {
    return { data: [] };
  }
}
