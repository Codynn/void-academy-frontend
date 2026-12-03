// Client-safe challenge services (no next/headers imports)
import baseUrl from "./baseUrl";

export async function getAllChallenges() {
  try {
    const res = await fetch(`${baseUrl}/challengeBundle`);
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}

export async function masterSearch(q: string, limit: number = 2) {
  try {
    const res = await fetch(
      `${baseUrl}/searchResources?q=${encodeURIComponent(q || "")}&limit=${limit}`,
    );
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}

export async function getAllCourses(limit: number = 3) {
  try {
    const res = await fetch(`${baseUrl}/course?limit=${limit}`);
    if (!res.ok) {
      return { allCourse: [] };
    }
    return await res.json();
  } catch (err) {
    console.error(err);
    return { allCourse: [] };
  }
}

export async function getChallengeById(id: string): Promise<any | undefined> {
  try {
    const res = await fetch(`${baseUrl}/challenge/${id}`);
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}

export async function getChallengeCategories() {
  try {
    const res = await fetch(`${baseUrl}/challengeCategory`);
    if (!res.ok) {
      return { challenge_categories: [] };
    }
    const data = await res.json();
    // Sort categories alphabetically
    if (data.challenge_categories) {
      data.challenge_categories.sort((a: any, b: any) =>
        a.category.localeCompare(b.category),
      );
    }
    return data;
  } catch (err) {
    return { challenge_categories: [] };
  }
}

export async function searchChallenges(query: string) {
  try {
    const res = await fetch(
      `${baseUrl}/challengesPaginated?page=1&q=${encodeURIComponent(query)}`,
    );
    if (!res.ok) {
      return { data: [] };
    }
    return await res.json();
  } catch (err) {
    console.error(err);
    return { data: [] };
  }
}
