import { NextRequest, NextResponse } from "next/server";

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";
const LEETCODE_FETCH_TIMEOUT_MS = 8000;

type RawCalendarResponse = {
  data?: {
    matchedUser?: {
      userCalendar?: {
        submissionCalendar?: string | Record<string, number>;
      } | null;
      submitStats?: {
        acSubmissionNum?: Array<{ count: number; difficulty: string }>;
      } | null;
    } | null;
  };
  errors?: Array<{ message?: string }>;
};

const CALENDAR_QUERY = `
  query userProfileCalendar($username: String!, $year: Int) {
    matchedUser(username: $username) {
      userCalendar(year: $year) {
        submissionCalendar
      }
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

async function fetchCalendar(username: string, year: number) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    LEETCODE_FETCH_TIMEOUT_MS,
  );

  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://leetcode.com",
        referer: `https://leetcode.com/${username}/`,
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({
        query: CALENDAR_QUERY,
        variables: { username, year },
      }),
      // The client revalidates on demand; the response itself is cached at the
      // edge via the Cache-Control header below, so skip the data cache here.
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`LeetCode request failed with status ${response.status}`);
    }

    return (await response.json()) as RawCalendarResponse;
  } finally {
    clearTimeout(timeoutId);
  }
}

function parseCalendar(calendar?: string | Record<string, number>) {
  if (!calendar) return {};
  if (typeof calendar === "string") {
    try {
      return JSON.parse(calendar) as Record<string, number>;
    } catch {
      return {};
    }
  }

  return calendar;
}

export async function GET(request: NextRequest) {
  const username = request.nextUrl.searchParams.get("username");

  if (!username) {
    return NextResponse.json({ error: "Missing username" }, { status: 400 });
  }

  try {
    const currentYear = new Date().getUTCFullYear();
    const [currentResult, previousResult] = await Promise.allSettled([
      fetchCalendar(username, currentYear),
      fetchCalendar(username, currentYear - 1),
    ]);

    const current =
      currentResult.status === "fulfilled" ? currentResult.value : null;
    const previous =
      previousResult.status === "fulfilled" ? previousResult.value : null;
    if (
      currentResult.status === "rejected" &&
      previousResult.status === "rejected"
    ) {
      throw currentResult.reason;
    }

    const currentCalendar = parseCalendar(
      current?.data?.matchedUser?.userCalendar?.submissionCalendar,
    );
    const previousCalendar = parseCalendar(
      previous?.data?.matchedUser?.userCalendar?.submissionCalendar,
    );
    const submissionCalendar = { ...previousCalendar, ...currentCalendar };

    const solved = (response: RawCalendarResponse | null) =>
      response?.data?.matchedUser?.submitStats?.acSubmissionNum?.find(
        (item) => item.difficulty === "All",
      )?.count;
    const totalSolved = solved(current) ?? solved(previous);

    if (totalSolved == null && Object.keys(submissionCalendar).length === 0) {
      throw new Error("LeetCode returned no profile data");
    }

    return NextResponse.json(
      {
        status: "success",
        totalSolved: totalSolved ?? 0,
        submissionCalendar,
      },
      {
        headers: {
          "Cache-Control":
            "public, max-age=300, s-maxage=1800, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    console.error("Failed to fetch LeetCode data:", error);
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { status: "error", message: "LeetCode request timed out" },
        { status: 504 },
      );
    }
    return NextResponse.json(
      { status: "error", message: "Unable to load LeetCode activity" },
      { status: 502 },
    );
  }
}
