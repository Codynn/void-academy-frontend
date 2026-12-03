import baseUrl from "./baseUrl";
import { cookies } from "next/headers";
export async function getAllChallenges() {
  try {
    const res = await fetch(`${baseUrl}/challengeBundle`);
    // const res2 = await res.json();
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}

export async function getBundleById(
  challengeId: string,
): Promise<any | undefined> {
  try {
    const res = await fetch(`${baseUrl}/challengeBundle/${challengeId}`, {
      // next: { revalidate: 60 * 60 * 6 },
      cache: "no-cache",
      headers: {
        Authorization: `Bearer ${(await cookies()).get("token")?.value}`,
      },
    });
    // const res2 = await res.json();
    const dataResponse = await res.json();
    return dataResponse?.data;
  } catch (err) {
    console.error(err);
    return;
  }
}

export async function getChallengesByIds({
  challengeIDs,
}: {
  challengeIDs: string[];
}): Promise<any[] | undefined> {
  try {
    const res = await fetch(`${baseUrl}/challengesByIds`, {
      method: "POST",
      body: JSON.stringify({ challengeIDs }),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${(await cookies()).get("token")?.value}`,
      },
    });
    const res2 = await res.json();
    return await res2;
  } catch (err) {
    console.error(err);
  }
}

export async function getChallengeById(id: string): Promise<any | undefined> {
  try {
    const res = await fetch(`${baseUrl}/challenge/${id}`);
    // const res2 = await res.json();
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}

export async function postSolution({
  challengeId,
  code,
  language,
}: {
  challengeId: string;
  code: string;
  language: string;
}): Promise<any | undefined> {
  try {
    const payload = JSON.stringify({ challengeId, code, language });
    const res = await fetch(`${baseUrl}/challenge/checkSolution/`, {
      method: "POST",
      body: payload,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${(await cookies()).get("token")?.value}`,
      },
    });
    // const res2 = await res.json();
    return await res.json();
  } catch (err) {
    console.error(err);
    return;
  }
}

export async function getEnrolledBundles() {
  try {
    const res = await fetch(`${baseUrl}/challengeBundle/enrolledBundles`, {
      headers: {
        Authorization: `Bearer ${(await cookies()).get("token")?.value}`,
      },
    });

    if (!res.ok) {
      return { enrolledBundles: [] };
    }
    return res.json();
  } catch (err) {
    return { enrolledBundles: [] };
  }
}

export async function getChallengeCategories() {
  try {
    const res = await fetch(`${baseUrl}/challengeCategory`, {
      headers: {
        Authorization: `Bearer ${(await cookies()).get("token")?.value}`,
      },
    });
    if (!res.ok) {
      return { challenge_categories: [] };
    }
    return res.json();
  } catch (err) {
    return { challenge_categories: [] };
  }
}
