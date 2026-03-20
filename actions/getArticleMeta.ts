/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

export async function getArticleMeta(_: any, formData: FormData) {
  const url = formData.get("url")?.toString().trim()
  // 빈 제출·공백만 있으면 fetch/Microlink 쪽에서 이상 응답이 나올 수 있음
  if (!url) {
    return {
      status: "error_invalid_url" as const,
      message: "URL을 입력해 주세요.",
    }
  }

  const res = await fetch(
    `https://api.microlink.io/?url=${encodeURIComponent(url)}`
  )
  const articleMetadataResponse = await res.json()

  if (articleMetadataResponse.code === "EINVALURL") {
    return {
      status: "error_invalid_url",
      message: "유효하지 않은 URL 형식입니다.",
    }
  }

  const now = new Date()
  const nowDateString = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`

  if (articleMetadataResponse.code === "EPROXYNEEDED") {
    return {
      status: "error_policy",
      message: `페이지 정책에 의해 메타데이터 수집이 차단되었습니다😭\n 접근 주소만 대신해 보관하겠습니다.`,
      url: url,
      savedAt: nowDateString,
    }
  }

  const { data } = articleMetadataResponse

  if (data == null) {
    return {
      status: "error_policy",
      message: "메타데이터를 가져오지 못했습니다. URL만 저장할 수 있어요.",
      url,
      savedAt: nowDateString,
    }
  }

  const imageUrl = typeof data.image?.url === "string" ? data.image.url : ""

  return {
    status: "success" as const,
    title: data.title ?? "",
    description: data.description ?? "",
    url: data.url ?? url,
    image: imageUrl,
    savedAt: nowDateString,
  }
}
