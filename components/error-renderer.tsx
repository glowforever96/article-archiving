"use client"
import { InfoIcon } from "lucide-react"
import ErrorPolicyAlert from "./error-policy-alert"

export interface ErrorState {
  status: "error_invalid_url" | "error_policy"
  message: string
  url?: string
}

export default function ErrorRenderer({
  errorState,
}: {
  errorState: ErrorState
}) {
  if (errorState.status === "error_invalid_url") {
    return (
      <span className="mt-1 flex items-center gap-1 text-sm text-red-500">
        <InfoIcon className="size-4" />
        {errorState.message}
      </span>
    )
  }

  if (errorState.status === "error_policy") {
    return <ErrorPolicyAlert message={errorState.message} />
  }

  return <div>알 수 없는 오류가 발생했습니다.</div>
}
