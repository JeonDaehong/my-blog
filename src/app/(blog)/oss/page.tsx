import type { Metadata } from "next";
import OssContent from "./OssContent";

export const metadata: Metadata = {
  title: "OSS · 오픈소스 기여",
  description:
    "Apache Iceberg, Paimon, Gravitino, XTable 등 오픈소스 프로젝트에 기여한 PR, 직접 연 이슈와 메일링리스트 논의, 리뷰한 PR 을 모았습니다.",
};

export default function OssPage() {
  return <OssContent />;
}
