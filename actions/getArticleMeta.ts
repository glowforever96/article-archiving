/* eslint-disable @typescript-eslint/no-explicit-any */
"use server"

export async function getArticleMeta(_: any, formData: FormData) {
  const url = formData.get("url")?.toString()

  const res = await fetch(`https://api.microlink.io/?url=${url}`)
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

  return {
    status: "success",
    title: data.title,
    description: data.description,
    url: data.url,
    image: data.image.url,
    savedAt: nowDateString,
  }
}
