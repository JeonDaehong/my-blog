/**
 * /oss 페이지 데이터. 직접 기여한 PR 과, 리뷰를 남긴 다른 사람의 PR 을 손으로 관리한다.
 *
 * 새 기여는 CONTRIBUTIONS 맨 위에, 리뷰는 해당 프로젝트 목록에 추가한다.
 * 리뷰 상태(머지·열림·닫힘)는 바뀌므로 바꿀 때 REVIEWS_AS_OF 도 같이 고친다.
 */

export type ProjectKey =
  | "paimon-rust"
  | "paimon"
  | "iceberg-rust"
  | "iceberg"
  | "gravitino"
  | "xtable"
  | "spring-kafka";

export const PROJECTS: Record<ProjectKey, { name: string; repo: string; color: string; text: string; ink: string }> = {
  "paimon-rust": { name: "Paimon-Rust", repo: "apache/paimon-rust", color: "#FFD700", text: "#1a1a1a", ink: "#b8930a" },
  paimon: { name: "Paimon", repo: "apache/paimon", color: "#FFD700", text: "#1a1a1a", ink: "#b8930a" },
  "iceberg-rust": { name: "Iceberg-Rust", repo: "apache/iceberg-rust", color: "#00BFFF", text: "#ffffff", ink: "#0a93c4" },
  iceberg: { name: "Iceberg", repo: "apache/iceberg", color: "#00BFFF", text: "#ffffff", ink: "#0a93c4" },
  gravitino: { name: "Gravitino", repo: "apache/gravitino", color: "#FF4500", text: "#ffffff", ink: "#e5470f" },
  xtable: { name: "XTable", repo: "apache/incubator-xtable", color: "#7B61FF", text: "#ffffff", ink: "#6a4fe0" },
  "spring-kafka": { name: "Spring Kafka", repo: "spring-projects/spring-kafka", color: "#6DB33F", text: "#ffffff", ink: "#4f9a2a" },
};

export type Contribution = {
  project: ProjectKey;
  pr: number;
  /** PR 본문이 아니라 특정 댓글을 가리켜야 할 때만 쓴다 */
  anchor?: string;
  /** YY.MM */
  date: string;
  tags: string[];
  /** 카드 제목. 짧게 */
  title: { ko: string; en: string };
  ko: string;
  en: string;
  /** 측정한 개선 수치. 목록에서 강조해 보여준다 */
  impact?: { ko: string; en: string };
  /** 열린 PR 에 GitHub 승인(APPROVED) 리뷰가 달렸을 때 */
  approved?: boolean;
};

export const CONTRIBUTIONS: Contribution[] = [
  { project: "paimon", pr: 11851, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "incremental diff 에서 겹치는 파일 병합", en: "Merge overlapping files in incremental diff" },
    ko: "두 태그 사이 incremental 조회가 aggregation · partial-update 테이블에서 틀린 값을 내던 문제를, 바뀌지 않은 파일 중 겹치는 것도 함께 병합하도록 고쳤습니다.",
    en: "Fixed wrong values from incremental queries between tags on aggregation and partial-update tables by also merging unchanged files that overlap." },
  { project: "paimon", pr: 12116, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "PyPaimon aggregation 에서 UPDATE_BEFORE · DELETE 철회", en: "Retract UPDATE_BEFORE and DELETE rows in PyPaimon aggregation" },
    ko: "PyPaimon 의 aggregation 머지 엔진이 UPDATE_BEFORE · DELETE 행을 만나면 NotImplementedError 를 내 철회가 있는 테이블을 읽지 못하던 문제를 고쳤습니다. Java 처럼 FieldAggregator.retract 로 철회하고 ignore-retract 도 지원합니다.",
    en: "Made PyPaimon's aggregation merge engine retract UPDATE_BEFORE and DELETE rows through FieldAggregator.retract, as Java does, instead of raising NotImplementedError, and supported ignore-retract." },
  { project: "paimon-rust", pr: 1768, impact: { ko: "listagg 약 180배", en: "listagg ~180×" }, date: "26.12", tags: ["Performance", "Core"],
    title: { ko: "listagg 입력을 누산기에 바로 덧붙이기", en: "Append listagg inputs in place" },
    ko: "listagg 가 입력마다 누산기 문자열을 통째로 복사하고, distinct 면 매번 다시 쪼개던 탓에 입력 수에 제곱으로 느려지던 것을 고쳤습니다. 키당 입력 1,000개에서 distinct 는 약 4초에서 22ms, 일반 listagg 는 527ms 에서 4ms 로 줄었습니다.",
    en: "Appended listagg inputs to the accumulator in place instead of copying it, and kept distinct tokens between inputs. With 1,000 inputs per key, distinct went from ~4 s to 22 ms and plain listagg from 527 ms to 4 ms." },
  { project: "paimon-rust", pr: 1769, impact: { ko: "merge_map 약 270배", en: "merge_map ~270×" }, date: "26.12", tags: ["Performance", "Core"],
    title: { ko: "merge_map 키를 해시로 찾기", en: "Look up merge_map keys by hash" },
    ko: "merge_map 이 들어온 키마다 누적된 엔트리 전부와 비교하던 것을, 인코딩한 키의 해시 인덱스로 찾도록 바꿨습니다. 키당 입력 100개 · 입력마다 새 키 10개일 때 약 9.4초에서 34ms 로 빨라졌습니다.",
    en: "Looked up merge_map keys through a hash index of encoded keys instead of comparing each one with every accumulated entry. With 100 inputs per key adding 10 new keys each, merging went from ~9.4 s to 34 ms." },
  { project: "iceberg-rust", pr: 3919, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "원본 컬럼이 지워진 void 파티션 필드 바인딩", en: "Bind void partition fields of dropped columns" },
    ko: "void 파티션 필드의 원본 컬럼을 지운 테이블에 커밋이 실패하던 문제를, Java 처럼 void 필드의 호환성 검사를 건너뛰어 고쳤습니다.",
    en: "Skipped the compatibility check for void partition fields, as Java does, so commits no longer fail after their source column is dropped." },
  { project: "xtable", pr: 1069, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "min/max 통계 없는 Paimon 컬럼의 NPE 수정", en: "NPE on Paimon columns without min/max" },
    ko: "값이 전부 NULL 인 컬럼이 있으면 Iceberg · Delta · Hudi 타깃 동기화가 NullPointerException 으로 실패하던 문제를 고쳤습니다.",
    en: "Fixed the NullPointerException in the Iceberg, Delta and Hudi targets when a Paimon column has no min and max stats." },
  { project: "xtable", pr: 1071, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Paimon 데이터 파일 포맷 보고", en: "Report the file format of Paimon data files" },
    ko: "ORC · Avro 로 쓴 Paimon 테이블도 Parquet 으로 보고되어, 동기화는 성공해도 Iceberg 쪽에서 읽지 못하던 문제를 고쳤습니다. 이제 실제 파일 포맷을 넘겨 ORC · Avro 테이블도 Iceberg 로 읽힙니다.",
    en: "Reported the real file format of Paimon data files, so ORC and Avro tables synced to Iceberg can be read instead of failing as \"not a Parquet file\"." },
  { project: "paimon-rust", pr: 1594, impact: { ko: "컴팩션 2배", en: "Compaction 2×" }, date: "26.12", tags: ["Performance", "Core"],
    title: { ko: "lookup 파일 캐시에 최근 DV 유지", en: "Keep recent deletion vectors in the lookup cache" },
    ko: "lookup 컴팩션이 파일을 오갈 때마다 deletion vector 를 다시 읽고 디코딩하던 것을, 최근에 쓴 것을 캐시하도록 바꿨습니다. 100만 키에 10% 갱신을 8번 돌린 측정에서 DV 읽기가 77,475번에서 8번으로 줄고 컴팩션이 약 69초에서 34초로 빨라졌습니다.",
    en: "Cached recently used deletion vectors so lookup compaction stops re-reading them every time it switches files. With 1M keys and eight rounds of 10% updates, vector reads went from 77,475 to 8 and compaction from ~69 s to ~34 s." },
  { project: "iceberg-rust", pr: 3835, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "중첩 equality 필드를 부모 struct 아래에 쓰기", en: "Write nested equality fields under their struct" },
    ko: "EqualityDeleteWriter 가 struct 안의 equality 필드를 최상위 컬럼으로 쓰던 것을, Java 가 쓰고 읽는 중첩 레이아웃으로 고쳤습니다. Java 로 읽으면 부모 struct 가 null 로 읽히거나 required 필드 누락 오류가 나던 문제가 사라졌습니다.",
    en: "Made EqualityDeleteWriter write a nested equality field under its parent struct, the layout Java writes and reads, so Java no longer reads the parent struct as null or fails on a missing required field." },
  { project: "paimon-rust", pr: 1568, impact: { ko: "집계 최대 49배", en: "Aggregation up to 49×" }, date: "26.12", tags: ["Performance", "Core"],
    title: { ko: "rbm32 · rbm64 합집합을 디코딩된 채로 유지", en: "Keep the rbm32 and rbm64 union decoded" },
    ko: "rbm32 · rbm64 집계가 행마다 비트맵을 풀고 다시 직렬화하던 것을, 합집합을 디코딩된 채로 들고 가도록 바꿨습니다. 키 하나에 10만 행일 때 rbm32 는 약 49배, rbm64 는 35초에서 27ms 로 빨라졌습니다.",
    en: "Kept the rbm32 and rbm64 union decoded between rows instead of re-serializing the bitmap per row. One key with 100k rows got ~49x faster on rbm32 and went from 35 s to 27 ms on rbm64." },
  { project: "iceberg-rust", pr: 3449, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "void 파티션 스펙의 equality delete 를 전역 적용", en: "Global equality deletes from an all-void spec" },
    ko: "모든 필드가 void 인 파티션 스펙으로 저장된 equality delete 를 Java 처럼 전역으로 적용해, 파티션을 지운 v1 테이블에서 삭제된 행이 다시 보이던 문제를 고쳤습니다.",
    en: "Applied equality deletes stored with an all-void partition spec globally, as Java does, so deleted rows no longer come back after a v1 table drops its partition field." },
  { project: "iceberg-rust", pr: 3590, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "position delete 파일의 통계를 자르지 않기", en: "Full statistics in position delete files" },
    ko: "64바이트가 넘는 데이터 파일 경로의 통계가 잘려 position delete 가 파티션 전체에 적용되던 문제를, Java 처럼 통계 자르기를 끄는 방식으로 고쳤습니다.",
    en: "Turned off statistics truncation for position delete files, like Java, so a delete file for a long data file path is no longer applied to the whole partition." },
  { project: "paimon", pr: 11711, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "삭제 뒤 partial-update 행을 새로 시작", en: "New partial-update row after a removing delete" },
    ko: "remove-record-on-delete 에서 DELETE 뒤에 온 INSERT 가 삭제된 값을 이어받던 문제를 고쳐, 컴팩션 전후 읽기 결과가 같아지게 했습니다.",
    en: "Started a new partial-update row on the first insert after a removing delete, so reads give the same result before and after full compaction." },
  { project: "paimon", pr: 11714, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "keyless nested_update 에서 한 개만 철회", en: "Retract one copy in keyless nested_update" },
    ko: "nested-key 없는 nested_update 에서 같은 행이 여러 개일 때 철회 한 번에 전부 지워지던 것을, 하나만 지우도록 고쳤습니다.",
    en: "Made a retraction in keyless nested_update remove one copy of an equal row instead of all of them." },
  { project: "paimon-rust", pr: 1480, impact: { ko: "컴팩션 −32%", en: "Compaction −32%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "lookup changelog 행을 복사 대신 slice", en: "Slice lookup changelog rows instead of copying" },
    ko: "lookup changelog 행을 take 로 복사하지 않고 원본 batch 의 slice 로 넘겨, 첫 컴팩션 시간을 약 32% 줄였습니다.",
    en: "Sliced lookup changelog rows from the source batch instead of copying them, reducing first-compaction time by ~32%." },
  { project: "paimon-rust", pr: 1440, impact: { ko: "읽기 −19%", en: "Read −19%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "Aggregation 병합 행을 입력에서 바로 모으기", en: "Gather merged aggregation rows from inputs" },
    ko: "키마다 한 줄짜리 batch 를 만들지 않고 입력 행에서 바로 모아, aggregation 테이블 읽기 시간을 약 19% 줄였습니다.",
    en: "Gathered merged aggregation rows straight from their inputs instead of building a one-row batch per key, reducing read time by ~19%." },
  { project: "paimon-rust", pr: 1483, date: "26.11", tags: ["Bug Fix", "Core"],
    title: { ko: "Lookup payload 메모리를 한 번만 계산", en: "Charge a Lookup payload once" },
    ko: "디코딩한 Lookup payload 를 컬럼마다 메모리 예산에 다시 매기던 탓에 넓은 테이블의 lookup 컴팩션이 실패하던 문제를 고쳤습니다.",
    en: "Charged a decoded Lookup payload once instead of once per column, so lookup compaction of wide tables no longer fails on the memory budget." },
  { project: "paimon-rust", pr: 1474, impact: { ko: "컴팩션 1.9배", en: "Compaction 1.9×" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "lookup changelog 를 batch 단위로 전달", en: "Hand on lookup changelog in batches" },
    ko: "changelog-producer = lookup 에서 키마다 만들던 changelog batch 를 묶어 넘겨, 첫 컴팩션을 약 1.9배 빠르게 했습니다.",
    en: "Handed on lookup changelog rows in batches instead of one batch per key, making the first compaction ~1.9x faster." },
  { project: "paimon-rust", pr: 1456, impact: { ko: "컴팩션 3.5배", en: "Compaction 3.5×" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "Lookup 파일 데이터 블록 재사용", en: "Reuse decoded Lookup File blocks" },
    ko: "lookup 컴팩션이 키마다 같은 데이터 블록을 다시 읽고 압축을 풀던 것을, 직전 블록을 재사용하도록 바꿔 DV 테이블 컴팩션을 약 3.5배 빠르게 했습니다.",
    en: "Reused the decoded data block across sorted Lookup File lookups instead of decompressing it for every key, making deletion-vector compaction ~3.5x faster." },
  { project: "iceberg-rust", pr: 3453, date: "26.11", tags: ["Bug Fix", "Core"],
    title: { ko: "struct 안 필드의 equality delete 적용", en: "Equality deletes on nested fields" },
    ko: "struct 안에 있는 필드로 정의된 equality delete 를 읽지 못하던 문제를 고쳐, 삭제된 행이 다시 보이지 않게 했습니다.",
    en: "Fixed loading equality deletes defined on fields nested in structs, so deleted rows no longer come back." },
  { project: "iceberg-rust", pr: 3433, date: "26.11", tags: ["Improvement", "Core"],
    title: { ko: "delete 파일 크기를 필요할 때 확인", en: "Resolve delete file sizes lazily" },
    ko: "크기를 모르는 delete 파일은 실제로 읽을 때 한 번만 크기를 확인하도록 바꿔, 동시 로딩에서도 중복 요청 없이 처리되게 했습니다.",
    en: "Resolved unknown delete-file sizes lazily, once per file even under concurrent loads, instead of up front." },
  { project: "paimon-rust", pr: 1420, impact: { ko: "읽기 −52%", en: "Read −52%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "Partial-update 병합 행을 입력에서 바로 모으기", en: "Gather merged partial-update rows from inputs" },
    ko: "키마다 한 줄짜리 batch 를 만들지 않고 각 컬럼을 입력 행에서 바로 모아, partial-update 테이블 읽기 시간을 약 52% 줄였습니다.",
    en: "Gathered merged partial-update rows straight from their input rows instead of building a one-row batch per key, reducing read time by ~52%." },
  { project: "paimon-rust", pr: 1419, impact: { ko: "쓰기 −11~13%", en: "Write −11–13%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "키 통계를 컬럼 단위로 계산", en: "Column-wise key stats bounds" },
    ko: "PK 데이터 파일의 키 통계(min/max)를 행마다 Datum 으로 비교하던 방식에서 컬럼 단위 스캔으로 바꿔, 쓰기 시간을 약 11~13% 줄였습니다.",
    en: "Found primary-key stats bounds with a typed scan per column instead of comparing a Datum per row, reducing write time by ~11–13%." },
  { project: "paimon-rust", pr: 1377, impact: { ko: "읽기 −54%", en: "Read −54%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "Partial-update 읽기에서 sort-merge 생략", en: "Skip sort-merge for partial-update reads" },
    ko: "불필요한 sort-merge 를 건너뛰어 partial-update 테이블 읽기를 최적화했습니다. 읽기 시간 약 54% 단축.",
    en: "Optimized partial-update table reads by bypassing unnecessary sort-merge operations, reducing read time by ~54%." },
  { project: "paimon-rust", pr: 1395, impact: { ko: "쓰기 3.4배", en: "Write 3.4×" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "쓰기에서 한 줄짜리 batch 제거", en: "Drop one-row batches in writes" },
    ko: "aggregation · partial-update 쓰기에서 불필요한 한 줄짜리 batch 생성을 없애 쓰기 성능을 약 3.4배 높였습니다.",
    en: "Eliminated unnecessary one-row batch creation during aggregation and partial-update writes, improving write performance by ~3.4x." },
  { project: "paimon-rust", pr: 1145, date: "26.11", tags: ["Bug Fix", "Core"],
    title: { ko: "부정 조건의 NULL 처리를 Java 와 일치", en: "Java-consistent NULL handling in NOT" },
    ko: "부정(NOT) 조건의 NULL 처리를 Java 의미와 맞춰, 행이 잘못 선택되거나 삭제되던 문제를 막았습니다.",
    en: "Fixed NULL handling in negated predicates to match Java semantics, preventing incorrect row selection and deletion." },
  { project: "paimon-rust", pr: 1370, impact: { ko: "읽기 −52%", en: "Read −52%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "Aggregation 읽기에서 sort-merge 생략", en: "Skip sort-merge for aggregation reads" },
    ko: "불필요한 sort-merge 를 건너뛰어 aggregation 테이블 읽기를 최적화했습니다. 읽기 시간 약 52% 단축.",
    en: "Optimized aggregation table reads by bypassing unnecessary sort-merge operations, reducing read time by ~52%." },
  { project: "paimon-rust", pr: 1338, impact: { ko: "할당 −19.6%", en: "Allocs −19.6%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "병합 승자 셀을 참조로 유지", en: "Keep winning cells by reference" },
    ko: "병합에서 이긴 셀을 참조로 유지해 키당 할당을 약 19.6%, 읽기 시간을 약 13% 줄였습니다.",
    en: "Kept winning cells by reference, reducing allocations per merged key by ~19.6% and read time by ~13%." },
  { project: "iceberg-rust", pr: 3435, date: "26.11", tags: ["Bug Fix", "Core"],
    title: { ko: "positional delete 로딩 멈춤 수정", en: "Fix hanging positional delete loads" },
    ko: "positional delete 로딩이 실패하면 재시도와 동시 로딩이 멈추던 문제를 고쳤습니다.",
    en: "Fixed positional delete loading failures that caused retries and concurrent loads to hang." },
  { project: "paimon-rust", pr: 1164, impact: { ko: "실행 −62%", en: "Exec −62%" }, date: "26.11", tags: ["Performance", "Core"],
    title: { ko: "단일 run 읽기 최적화", en: "Faster single-run reads" },
    ko: "단일 run 읽기를 최적화했습니다. 실행 시간 약 62% 단축.",
    en: "Optimized single-run reads, reducing execution time by ~62%." },
  { project: "iceberg-rust", pr: 3454, impact: { ko: "읽기 최대 +48%", en: "Read up to +48%" }, date: "26.10", tags: ["Performance", "Core"],
    title: { ko: "삭제 범위로 row selection 만들기", en: "Row selection from deleted ranges" },
    ko: "삭제 범위(deleted ranges)로 delete row selection 을 최적화했습니다. 읽기 성능 최대 48% 개선.",
    en: "Optimized delete row selection using deleted ranges, improving read performance by up to 48%." },
  { project: "paimon-rust", pr: 1190, date: "26.10", tags: ["Bug Fix", "Core"],
    title: { ko: "FLOAT/DOUBLE 비교를 Java 와 일치", en: "Java-consistent FLOAT/DOUBLE comparison" },
    ko: "FLOAT/DOUBLE 비교 결과가 Java 구현과 어긋나던 문제를 고쳤습니다.",
    en: "Fixed FLOAT/DOUBLE comparison inconsistencies with Java." },
  { project: "paimon-rust", pr: 1193, date: "26.10", tags: ["Performance", "Core"],
    title: { ko: "타입 컬럼 캐시로 sort-merge 개선", en: "Cache typed columns in sort-merge" },
    ko: "타입이 정해진 컬럼을 캐시해 sort-merge 성능을 개선했습니다.",
    en: "Cached typed columns to improve sort-merge performance." },
  { project: "paimon-rust", pr: 1162, date: "26.10", tags: ["Performance", "Core"],
    title: { ko: "버퍼와 merge row 재사용", en: "Reuse buffers and merge rows" },
    ko: "버퍼와 merge row 를 재사용해 할당을 줄였습니다.",
    en: "Reused buffers and merge rows to reduce allocations." },
  { project: "paimon-rust", pr: 1148, date: "26.10", tags: ["Performance", "Core"],
    title: { ko: "Roaring run 으로 DV 범위 생성", en: "DV ranges from Roaring runs" },
    ko: "Roaring Bitmap 의 run 을 이용해 deletion vector 범위 생성을 최적화했습니다.",
    en: "Optimized deletion-vector range generation using Roaring Bitmap runs." },
  { project: "iceberg-rust", pr: 3358, date: "26.10", tags: ["Bug Fix", "Core"],
    title: { ko: "FLOAT/DOUBLE 파티션 포맷 정렬", en: "Align FLOAT/DOUBLE partition format" },
    ko: "FLOAT/DOUBLE 파티션 값 포맷을 iceberg-java 와 맞췄습니다.",
    en: "Aligned FLOAT/DOUBLE partition formatting with iceberg-java." },
  { project: "iceberg", pr: 18027, date: "26.09", tags: ["Performance", "Core"],
    title: { ko: "범위 순회로 position delete 검사", en: "Range-based position delete checks" },
    ko: "범위 기반 순회로 벡터화 position delete 검사를 최적화했습니다.",
    en: "Optimized vectorized position-delete checks using range-based traversal." },
  { project: "iceberg", pr: 18207, date: "26.09", tags: ["Improvement", "Core"],
    title: { ko: "Spark 3.5 · 4.0 · 4.1 백포트", en: "Backport to Spark 3.5, 4.0, 4.1" },
    ko: "position delete 최적화를 Spark 3.5, 4.0, 4.1 에 백포트했습니다.",
    en: "Backported position-delete optimizations to Spark 3.5, 4.0 and 4.1." },
  { project: "iceberg", pr: 13851, date: "25.09", tags: ["Docs"],
    title: { ko: "Row-level Deletes 문서 서식 수정", en: "Fix Row-level Deletes doc format" },
    ko: "Row-level Deletes 문서의 Markdown 서식을 고쳤습니다.",
    en: "Fixed Markdown formatting in Row-level Deletes documentation." },
  { project: "gravitino", pr: 8376, date: "25.09", tags: ["Bug Fix"],
    title: { ko: "OAuth2 상위 클래스 검증 추가", en: "OAuth2 superclass validation" },
    ko: "OAuth2 토큰 검증에서 빠져 있던 상위 클래스 검사를 추가했습니다.",
    en: "Fixed missing superclass validation in OAuth2 token validation." },
  { project: "gravitino", pr: 8296, date: "25.08", tags: ["Bug Fix", "Test"],
    title: { ko: "테스트 필드 할당 수정", en: "Fix test field assignments" },
    ko: "메타데이터 서비스 테스트의 잘못된 필드 할당을 고쳤습니다.",
    en: "Fixed incorrect field assignments in metadata service tests." },
  { project: "iceberg", pr: 13853, date: "25.08", tags: ["Docs"],
    title: { ko: "Flink Table Maintenance 문서", en: "Flink Table Maintenance docs" },
    ko: "Flink Table Maintenance 작업을 문서로 정리했습니다.",
    en: "Documented Flink table maintenance operations." },
  { project: "gravitino", pr: 8255, date: "25.08", tags: ["Bug Fix", "Test"],
    title: { ko: "그룹 업데이트 누락 수정", en: "Fix skipped group updates" },
    ko: "역할 이외의 변경을 건너뛰던 그룹 업데이트를 고쳤습니다.",
    en: "Fixed group updates that skipped non-role changes." },
  { project: "gravitino", pr: 8238, date: "25.08", tags: ["Bug Fix", "Test"],
    title: { ko: "EntityCombinedFileset null 처리", en: "Null handling in EntityCombinedFileset" },
    ko: "`EntityCombinedFileset` 의 null 처리를 고쳤습니다.",
    en: "Fixed null handling in `EntityCombinedFileset`." },
  { project: "gravitino", pr: 8144, date: "25.08", tags: ["Bug Fix", "Test"],
    title: { ko: "managed 속성 null-safe 처리", en: "Null-safe managed property" },
    ko: "`managed` 속성을 null 에 안전하게 처리하도록 고쳤습니다.",
    en: "Fixed null-safe handling of the `managed` property." },
  { project: "gravitino", pr: 8098, date: "25.08", tags: ["Improvement"],
    title: { ko: "파티션 요청 검증 추가", en: "Partition request validation" },
    ko: "파티션 작업에 요청 검증을 추가했습니다.",
    en: "Added request validation for partition operations." },
  { project: "iceberg", pr: 13021, anchor: "issuecomment-2903837698", date: "25.05", tags: ["Improvement", "Core"],
    title: { ko: "Flink 테스트 JUnit 5 이전", en: "Migrate Flink tests to JUnit 5" },
    ko: "Flink catalog 테스트를 JUnit 4 에서 JUnit 5 로 옮겼습니다.",
    en: "Migrated Flink catalog tests from JUnit 4 to JUnit 5." },
  { project: "iceberg", pr: 13165, date: "25.05", tags: ["Improvement", "Core"],
    title: { ko: "JUnit 5 이전 Flink 1.19 · 1.20 백포트", en: "Backport JUnit 5 migration to Flink 1.19, 1.20" },
    ko: "JUnit 5 이전 작업을 Flink 1.19, 1.20 모듈에 백포트했습니다.",
    en: "Backported the JUnit 5 migration to Flink 1.19 and 1.20." },
  { project: "spring-kafka", pr: 3543, date: "24.10", tags: ["Improvement", "Docs"],
    title: { ko: "Retry topic 테스트와 문서 개선", en: "Retry topic tests and docs" },
    ko: "Kafka retry topic 테스트와 문서를 업데이트했습니다.",
    en: "Updated Kafka retry topic tests and documentation." },
];

/** 아직 열려 있는 내 PR. 머지되면 CONTRIBUTIONS 로 옮긴다 */
export const OPEN_PRS: Contribution[] = [
  { project: "xtable", pr: 1081, date: "26.12", tags: ["Docs"],
    title: { ko: "Spark 3.5 에서 Delta Kernel 자동 선택 범위 문서화", en: "Document when Delta Kernel is picked on Spark 3.5" },
    ko: "Spark 3.5 에서 Delta Kernel 을 알아서 고르는 건 XTableSparkSync 뿐이라, 잡 안에서 호출할 때는 useDeltaKernel(true) 가 필요하다는 점을 Spark 런타임 문서에 적습니다.",
    en: "Documents that only XTableSparkSync picks Delta Kernel on Spark 3.5 by itself, so in-job calls need useDeltaKernel(true)." },
  { project: "xtable", pr: 1080, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Delta 타깃에 timestampNtz 기능 켜기", en: "Enable timestampNtz on Delta targets" },
    ko: "이미 있는 Delta 타깃에 time zone 없는 timestamp 컬럼이 추가되면 동기화가 실패하던 문제를, 그런 컬럼이 있을 때 timestampNtz 기능을 켜서 고칩니다.",
    en: "Fixes the Delta target sync that failed when a timestamp column without time zone was added to an existing table, by enabling the timestampNtz feature." },
  { project: "xtable", pr: 1079, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Paimon TIMESTAMP 를 time zone 없는 timestamp 로 변환", en: "Paimon TIMESTAMP as timestamp without time zone" },
    ko: "Paimon TIMESTAMP 가 time zone 있는 timestamp 로 변환되어 Iceberg · Delta 타깃의 필터가 행을 놓치던 문제를, TIMESTAMP_NTZ 로 변환하도록 고칩니다.",
    en: "Converts Paimon TIMESTAMP columns to timestamps without time zone, so filters on the Iceberg and Delta targets stop missing rows." },
  { project: "xtable", pr: 1078, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Delta 타깃에 설정한 테이블 속성 유지", en: "Keep table properties set on a Delta target" },
    ko: "Standalone Delta 타깃이 동기화마다 테이블 설정을 새로 만들어, 타깃에 직접 켠 delta.enableDeletionVectors 같은 속성이 사라지던 문제를 고칩니다.",
    en: "Keeps properties set on a Standalone Delta target, such as delta.enableDeletionVectors, instead of dropping them on every sync." },
  { project: "xtable", pr: 1070, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "DV 있는 Paimon append 테이블 동기화 실패 처리", en: "Fail the sync on Paimon deletion vectors" },
    ko: "Paimon append 테이블의 deletion vector 를 무시해 삭제된 행이 Iceberg · Delta 에 남던 것을, 조용히 성공하지 않고 동기화를 실패시키도록 바꿉니다.",
    en: "Fails the sync when a Paimon append table has deletion vectors, instead of reporting success while deleted rows stay in the targets." },
  { project: "iceberg-rust", pr: 3916, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "chrono 범위 밖 날짜 · 타임스탬프 포맷", en: "Dates and timestamps outside chrono's range" },
    ko: "chrono 가 표현하지 못하는 날짜 · 타임스탬프에서 panic 하던 포맷과 파싱을, 400년 주기를 이용해 모든 값에서 동작하게 고칩니다.",
    en: "Formats and parses every date and timestamp value, including those outside chrono's range, instead of panicking." },
  { project: "xtable", pr: 1067, date: "26.12", tags: ["RFC"],
    title: { ko: "RFC-6 : Iceberg 소스의 row-level delete", en: "RFC-6: Row-level deletes from Iceberg sources" },
    ko: "Iceberg 소스의 row-level delete 를 무시하거나 실패시키는 대신 변환하는 방법을 제안하는 RFC 입니다. 1단계는 Iceberg v3 deletion vector 를 Delta 가 그대로 가리키게 합니다.",
    en: "An RFC for converting row-level deletes from Iceberg sources instead of ignoring them. Phase 1 points Delta at Iceberg v3 deletion vectors without copying." },
  { project: "iceberg", pr: 19449, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Flink : 지워진 컬럼의 equality delete 읽기", en: "Flink: equality deletes on dropped columns" },
    ko: "equality delete 컬럼이 테이블에서 지워진 뒤 Flink 읽기 · 재작성이 실패하던 문제를, 이전 스키마에서 필드를 찾도록 고칩니다.",
    en: "Fixes Flink reads and rewrites of equality deletes whose columns were later dropped, by falling back to older schemas." },
  { project: "iceberg", pr: 19393, date: "26.12", tags: ["Bug Fix"],
    title: { ko: "Data · MR : 지워진 컬럼의 equality delete 읽기", en: "Data, MR: equality deletes on dropped columns" },
    ko: "GenericReader 와 MR 입력 포맷도 지워진 컬럼의 equality delete 를 읽을 수 있게 고칩니다.",
    en: "Fixes GenericReader and the MR input format for equality deletes on dropped columns." },
  { project: "iceberg", pr: 19346, approved: true, date: "26.12", tags: ["Bug Fix", "Core"],
    title: { ko: "커밋 검증에서 지워진 eq delete 컬럼 찾기", en: "Find dropped equality delete columns in commit validation" },
    ko: "커밋 검증용 delete 인덱스가 현재 스키마만 보던 탓에 rewrite · overwrite 가 실패하던 문제를 고칩니다.",
    en: "Passes all table schemas to the commit-validation delete index, so rewrites and overwrites stop failing on dropped columns." },
  { project: "paimon-rust", pr: 1549, date: "26.11", tags: ["Bug Fix", "Core"],
    title: { ko: "철회된 partial-update sum 이중 계산 수정", en: "Don't count a retracted partial-update sum twice" },
    ko: "병합이 철회로 시작하면 sum 이 이전 값을 두 번 세던 문제를 Java 수정과 같은 방식으로 고칩니다.",
    en: "Fixes a partial-update sum counting a retracted value twice when a merge starts with a retraction, following the Java fix." },
  { project: "iceberg-rust", pr: 3352, date: "26.10", tags: ["Bug Fix", "Core"],
    title: { ko: "timestamp · binary 파티션 값을 Java 처럼 포맷", en: "Format timestamp and binary partitions like Java" },
    ko: "파티션 경로의 timestamp · binary 값 포맷을 iceberg-java 와 맞춥니다.",
    en: "Formats timestamp and binary partition values in paths the same way as iceberg-java." },
  { project: "gravitino", pr: 8398, date: "25.09", tags: ["Bug Fix"],
    title: { ko: "GravitinoServer.main 의 confPath 안전 처리", en: "Safe confPath handling in GravitinoServer.main" },
    ko: "GRAVITINO_TEST 가 설정되고 인자가 없을 때 ArrayIndexOutOfBoundsException 이 나던 것을 막습니다.",
    en: "Guards against an ArrayIndexOutOfBoundsException when GRAVITINO_TEST is set but no argument is given." },
];

export type Issue = {
  project: ProjectKey;
  num: number;
  /** closed 는 해결(completed)만. not planned 로 닫힌 것은 closed + wontfix */
  status: "open" | "closed";
  wontfix?: boolean;
  /** YY.MM, 연 날짜 */
  date: string;
  ko: string;
  en: string;
};

/** 직접 연 이슈. 질문 · 문의성 이슈는 뺐다 */
export const ISSUES: Issue[] = [
  { project: "xtable", num: 1077, status: "open", date: "26.12", ko: "기존 Delta 타깃에 time zone 없는 timestamp 컬럼이 추가되면 동기화 실패", en: "Delta target sync fails when a timestamp without time zone column is added" },
  { project: "xtable", num: 1076, status: "open", date: "26.12", ko: "Paimon TIMESTAMP 를 time zone 있는 timestamp 로 변환해 타깃 필터가 행을 놓침", en: "Paimon TIMESTAMP becomes a timestamp with time zone, so target filters miss rows" },
  { project: "xtable", num: 1075, status: "open", date: "26.12", ko: "Delta 타깃이 동기화마다 타깃에 설정한 테이블 속성을 지움", en: "Delta target drops table properties set on the target on every sync" },
  { project: "xtable", num: 1068, status: "closed", date: "26.12", ko: "Paimon 소스가 ORC · Avro 파일을 Parquet 으로 보고", en: "Paimon source reports ORC and Avro files as Parquet" },
  { project: "iceberg-rust", num: 3899, status: "open", date: "26.12", ko: "주석 없는 BYTE_ARRAY 문자열과 반대 isAdjustedToUTC 타임스탬프를 읽지 못함", en: "Unannotated BYTE_ARRAY strings and opposite isAdjustedToUTC timestamps don't read" },
  { project: "xtable", num: 1066, status: "open", date: "26.12", ko: "Paimon 소스가 deletion vector 를 무시해 삭제 행이 되살아남", en: "Paimon source ignores deletion vectors, so deleted rows come back" },
  { project: "xtable", num: 1065, status: "closed", date: "26.12", ko: "전부 NULL 인 컬럼이 있으면 Paimon 동기화가 NPE 로 실패", en: "Paimon sync fails with an NPE when a column is all NULL" },
  { project: "iceberg", num: 19448, status: "open", date: "26.12", ko: "cleanExpiredMetadata 가 살아 있는 equality delete 의 스키마를 지울 수 있음", en: "cleanExpiredMetadata can remove a schema a live equality delete needs" },
  { project: "iceberg-rust", num: 3834, status: "closed", date: "26.12", ko: "EqualityDeleteWriter 가 중첩 equality 필드를 최상위 컬럼으로 씀", en: "EqualityDeleteWriter writes a nested equality field as a top-level column" },
  { project: "paimon-rust", num: 1567, status: "closed", date: "26.11", ko: "rbm32 · rbm64 집계가 행마다 비트맵을 다시 직렬화", en: "rbm32 and rbm64 re-serialize the bitmap for every row" },
  { project: "paimon", num: 11501, status: "open", date: "26.11", ko: "remove-record-on-delete 에서 write buffer 안의 -D 뒤 +I 가 다른 writer 의 컬럼을 유지", en: "-D then +I in one write buffer keeps another writer's columns" },
  { project: "paimon-rust", num: 1543, status: "open", date: "26.11", ko: "병합이 철회로 시작하면 partial-update sum 이 두 번 셈", en: "Partial-update sum counts a retracted value twice" },
  { project: "paimon-rust", num: 1482, status: "closed", date: "26.11", ko: "넓은 테이블의 lookup 컴팩션이 메모리 예산 초과로 실패", en: "Lookup compaction of wide tables fails on the memory budget" },
  { project: "iceberg-rust", num: 3673, status: "open", date: "26.11", ko: "중첩 equality delete 에서 null 부모와 null leaf 를 구분하지 못함", en: "Nested equality delete loads a null parent and a null leaf the same" },
  { project: "paimon-rust", num: 1336, status: "closed", date: "26.11", ko: "aggregation · partial-update 병합이 키마다 한 줄짜리 batch 생성", en: "Merges build a one-row batch per key" },
  { project: "iceberg-rust", num: 3575, status: "closed", date: "26.10", ko: "기록된 delete 파일 크기를 무시하는 스캔 옵션", en: "Scan option to ignore recorded delete-file sizes" },
  { project: "paimon-rust", num: 1192, status: "closed", date: "26.10", ko: "sort merge 에서 시스템 컬럼을 batch 당 한 번만 downcast", en: "Downcast system columns once per batch in sort merge" },
  { project: "paimon-rust", num: 1189, status: "closed", date: "26.10", ko: "FLOAT/DOUBLE 파티션 필터 · 통계가 NaN · -0.0 에서 Java 와 다름", en: "FLOAT/DOUBLE partition filters disagree with Java on NaN and -0.0" },
  { project: "paimon-rust", num: 1174, status: "open", date: "26.10", ko: "부호 비트가 있는 NaN 을 Java 와 다르게 비교", en: "Sign-bit NaN compared differently from Java" },
  { project: "paimon-rust", num: 1163, status: "closed", date: "26.10", ko: "단일 run PK 구간은 sort merge 생략", en: "Skip the sort merge for single-run primary-key sections" },
  { project: "paimon-rust", num: 1161, status: "closed", date: "26.10", ko: "sort merge 의 키당 할당 줄이기", en: "Avoid per-key allocations in sort merge" },
  { project: "paimon-rust", num: 1159, status: "open", date: "26.10", ko: "FLOAT/DOUBLE 통계 pruning 이 >, >= 에서 NaN 행을 버림", en: "Stats pruning drops NaN rows for >, >=" },
  { project: "iceberg", num: 18552, status: "open", date: "26.10", ko: "REST commitTransaction 이 변경 없는 테이블의 요구 조건을 커밋 시점에 검사하지 않음", en: "REST commitTransaction doesn't check requirements on unchanged tables" },
  { project: "paimon-rust", num: 1146, status: "closed", date: "26.10", ko: "Roaring run 으로 DV 행 범위 만들기", en: "Build deletion-vector row ranges from roaring runs" },
  { project: "paimon-rust", num: 1143, status: "closed", date: "26.10", ko: "부정 조건이 NULL 행과 매칭되어 delete_by_predicate 가 지움", en: "Negated predicates match NULL rows and delete them" },
  { project: "iceberg-rust", num: 3464, status: "closed", date: "26.10", ko: "64바이트 넘는 string/binary 값의 bounds 를 Parquet writer 가 버림", en: "Parquet writer drops bounds for values longer than 64 bytes" },
  { project: "iceberg-rust", num: 3450, status: "closed", date: "26.10", ko: "중첩 필드를 쓰는 equality delete 가 있으면 스캔 실패", en: "Scan fails when an equality delete uses a nested field" },
  { project: "iceberg-rust", num: 3434, status: "closed", date: "26.10", ko: "positional delete 로딩 실패 후 다음 로딩이 멈춤", en: "Failed positional-delete load hangs later loads" },
  { project: "iceberg-rust", num: 3381, status: "closed", date: "26.10", ko: "원본 컬럼이 지워진 identity/truncate 필드에서 partition_to_path panic", en: "partition_to_path panics when the source column was dropped" },
  { project: "iceberg-rust", num: 3367, status: "open", date: "26.10", ko: "position delete writer 에 write.delete.granularity 지원", en: "Support write.delete.granularity for position delete writers" },
  { project: "iceberg-rust", num: 3349, status: "open", date: "26.10", ko: "파티션 경로의 timestamp · binary 포맷이 iceberg-java 와 다름", en: "Partition paths format timestamp and binary differently from Java" },
  { project: "iceberg", num: 18026, status: "closed", date: "26.09", ko: "Spark 벡터화 읽기가 행마다 position delete 인덱스를 조회 (스캔 CPU 43~58%)", en: "Vectorized reads probe the position delete index per row (43–58% of scan CPU)" },
  { project: "iceberg", num: 15584, status: "closed", wontfix: true, date: "26.03", ko: "스키마가 같으면 멀티 토픽 → 멀티 테이블 라우팅이 모든 테이블에 씀", en: "Multi-topic to multi-table routing writes to every table when schemas match" },
];

export type Thread = {
  project: ProjectKey;
  /** 메일링리스트 주소 */
  list: string;
  /** lists.apache.org 메시지 id. 내가 보낸 첫 메일 */
  id: string;
  /** YY.MM */
  date: string;
  kind: "discuss" | "vote";
  /** 내가 연 스레드 */
  started?: boolean;
  title: { ko: string; en: string };
};

/** dev@ 메일링리스트에 직접 열거나 참여한 스레드 */
export const THREADS: Thread[] = [
  { project: "paimon", list: "dev@paimon.apache.org", id: "lfdltm406ox241pt77ldcdlcdm3w4g4h", date: "26.12", kind: "vote",
    title: { ko: "Paimon Vector Index 0.7.0 릴리스 투표 (RC1)", en: "Release vote: Paimon Vector Index 0.7.0 (RC1)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "fw8l08w0vdskclchx3s3vp9n629m5p99", date: "26.12", kind: "vote",
    title: { ko: "Paimon Full Text 0.3.0 릴리스 투표 (RC1)", en: "Release vote: Paimon Full Text 0.3.0 (RC1)" } },
  { project: "paimon-rust", list: "dev@paimon.apache.org", id: "6lkg4mt0cojq03h21t9nh4qtxf9f2ghv", date: "26.12", kind: "vote",
    title: { ko: "Paimon Rust 0.6.0 릴리스 투표 (RC1)", en: "Release vote: Paimon Rust 0.6.0 (RC1)" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "7gg896llhcvsgyzjc7wf3jjn63qd8dwm", date: "26.12", kind: "discuss", started: true,
    title: { ko: "날짜 · 타임스탬프 JSON 단일 값 직렬화의 연도 형식", en: "Year format in JSON single-value serialization for dates and timestamps" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "h98g6sxm6mj2vcqmj3rf6vxsrx01gnb8", date: "26.12", kind: "discuss", started: true,
    title: { ko: "스펙의 uuid 값 정렬 순서", en: "Sort order for uuid values in the spec" } },
  { project: "xtable", list: "dev@xtable.apache.org", id: "xnt1njc2qd0q0cyfftrkb6879sfjt5ms", date: "26.12", kind: "discuss", started: true,
    title: { ko: "RFC-6 : Iceberg 소스의 row-level delete", en: "RFC-6: Row-level deletes from Iceberg sources" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "vo3brrxms60ky04jbpllb0jd6f21dm55", date: "26.11", kind: "vote",
    title: { ko: "Paimon 2.2.0 · PyPaimon 2.2.0 릴리스 투표 (RC1)", en: "Release vote: Paimon 2.2.0 and PyPaimon 2.2.0 (RC1)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "yv3j7kqnhb1ytshmcg8wthn9nsht84rn", date: "26.11", kind: "vote",
    title: { ko: "Paimon 2.1.1 · PyPaimon 2.1.1 릴리스 투표 (RC2)", en: "Release vote: Paimon 2.1.1 and PyPaimon 2.1.1 (RC2)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "1sgksj9wr3b0fv5o5v1rfbk5n269j0yy", date: "26.11", kind: "vote",
    title: { ko: "Paimon Vector Index 0.6.0 릴리스 투표 (RC4)", en: "Release vote: Paimon Vector Index 0.6.0 (RC4)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "x16115pgz8bhyjqjnp6zq7664x04qbym", date: "26.11", kind: "vote",
    title: { ko: "Paimon Vector Index 0.6.0 릴리스 투표 (RC3)", en: "Release vote: Paimon Vector Index 0.6.0 (RC3)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "6pvh64n1hknj7tp3opvlp1b5dzqm7n3n", date: "26.11", kind: "vote",
    title: { ko: "Paimon Vector Index 0.6.0 릴리스 투표 (RC2)", en: "Release vote: Paimon Vector Index 0.6.0 (RC2)" } },
  { project: "paimon-rust", list: "dev@paimon.apache.org", id: "5fl85qy8hsx5rnm66fg5x3y8gdv9f1nv", date: "26.11", kind: "discuss", started: true,
    title: { ko: "merge · deletion vector 경로 리뷰 지원 제안", en: "Offering reviews on the merge and deletion vector paths" } },
  { project: "paimon-rust", list: "dev@paimon.apache.org", id: "gn4zpqws3g7484xffc01p1jsg0y0hh28", date: "26.11", kind: "vote",
    title: { ko: "Paimon Rust 0.5.0 릴리스 투표 (RC2)", en: "Release vote: Paimon Rust 0.5.0 (RC2)" } },
  { project: "paimon", list: "dev@paimon.apache.org", id: "wo7pbhm556cn89cptq4sykdkvj4swg1p", date: "26.11", kind: "vote",
    title: { ko: "Paimon Full Text 0.2.0 릴리스 투표 (RC2)", en: "Release vote: Paimon Full Text 0.2.0 (RC2)" } },
  { project: "iceberg-rust", list: "dev@iceberg.apache.org", id: "l4q7d9vmryob2357vv2s6k756s0n4ghl", date: "26.10", kind: "vote",
    title: { ko: "Iceberg Rust 0.11.0 릴리스 투표 (RC3)", en: "Release vote: Iceberg Rust 0.11.0 (RC3)" } },
  { project: "paimon-rust", list: "dev@paimon.apache.org", id: "nxn3tcchgz6po5zy18g1g8dpzng92hl4", date: "26.10", kind: "vote",
    title: { ko: "Paimon Rust 0.5.0 릴리스 투표 (RC1)", en: "Release vote: Paimon Rust 0.5.0 (RC1)" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "14t3xrr1bc57r0wp7j4c10rsp97j9fdl", date: "26.10", kind: "vote",
    title: { ko: "Iceberg v4 스펙에 File 타입 추가 투표", en: "Vote: add the File type to the Iceberg v4 spec" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "mnsz63p0jc19ohgw7l0wflxx3wnnjtdl", date: "26.10", kind: "vote",
    title: { ko: "v4 AMT 기본 스펙 PR 머지 투표", en: "Vote: merge the baseline v4 AMT spec PR" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "5v8j1zj2l8ntygph47r0k61xyskxc5o1", date: "26.09", kind: "discuss", started: true,
    title: { ko: "벡터화 읽기의 행 단위 position delete 조회 줄이기", en: "Reducing per-row position delete probes in vectorized reads" } },
  { project: "iceberg", list: "dev@iceberg.apache.org", id: "y0f6x4bl5bh38ogw21v80x1gj172wyhw", date: "26.09", kind: "discuss",
    title: { ko: "Iceberg Summit 2027 선정 위원회 자원", en: "Volunteering for the Iceberg Summit 2027 selection committee" } },
];

export type ReviewStatus = "merged" | "open" | "closed";

export type Review = {
  pr: number;
  status: ReviewStatus;
  author: string;
  ko: string;
  en: string;
  /** 리뷰만 한 게 아니라 공동 작성자로 들어간 PR */
  coauthor?: boolean;
};

/** 리뷰 상태를 확인한 날짜 */
export const REVIEWS_AS_OF = "2026-12-22";

export const REVIEWS: { project: ProjectKey; label: string; items: Review[] }[] = [
  {
    project: "iceberg-rust",
    label: "Iceberg-Rust",
    items: [
      { pr: 3841, status: "merged", author: "gengliangwang", ko: "파티션 없는 스펙 파일도 changed-partition-count 에 세기", en: "Count unpartitioned-spec files in changed-partition-count" },
      { pr: 3811, status: "merged", author: "DE-Dobby", ko: "기록된 delete 파일 크기를 무시하는 스캔 옵션", en: "Scan option to ignore recorded delete-file sizes" },
      { pr: 3622, status: "merged", author: "linzch3", ko: "unsigned 정렬 타입의 deprecated min/max 통계 무시", en: "Ignore deprecated min/max stats for unsigned-sorted types" },
      { pr: 3522, status: "merged", author: "ump45nose", ko: "date 컬럼 bounds 를 timestamp 로 승격", en: "Promote date column bounds to timestamp" },
      { pr: 3331, status: "merged", author: "fallintoplace", ko: "유한하지 않은 decimal 값 거부", en: "Reject non-finite decimal values" },
      { pr: 3999, status: "open", author: "alexanderbianchi", ko: "물리 페이지 오프셋으로 Parquet row group 을 split 에 배정", en: "Assign Parquet row groups to splits by physical page offsets" },
      { pr: 3997, status: "open", author: "jugalpanchal", ko: "위치 기반 프로젝션에서 안 쓰는 Parquet leaf 제외 (perf)", en: "Prune unused Parquet leaves in positional projection (perf)" },
      { pr: 3959, status: "open", author: "DE-Dobby", ko: "cow_rewrite 에 기록된 delete 파일 크기를 무시하는 옵션", en: "Option to ignore recorded delete-file sizes in cow_rewrite" },
      { pr: 3907, status: "open", author: "Anoshor", ko: "파티션 요약이 모자란 매니페스트에서 panic 대신 오류", en: "Error instead of panic on manifests with too few partition summaries" },
      { pr: 3882, status: "open", author: "brunoalano", ko: "스캔이 drop 되면 delete 파일 로딩 중단", en: "Abort delete file loads when the scan is dropped" },
      { pr: 3872, status: "open", author: "gengliangwang", ko: "스펙 필드 이름으로 쓴 V1 매니페스트 리스트 파일 수 읽기", en: "Read V1 manifest list file counts written with spec field names" },
      { pr: 3871, status: "open", author: "Goldloli", ko: "chrono 범위 밖 datum 을 panic 없이 포맷", en: "Format datums outside chrono's range without panicking" },
      { pr: 3844, status: "open", author: "SAMARTHJAISWAL", ko: "스냅샷 요약에서 deletion vector 따로 세기", en: "Count deletion vectors separately in snapshot summaries" },
      { pr: 3839, status: "open", author: "gengliangwang", ko: "부동소수점이 아닌 컬럼에 NaN 가정하지 않기", en: "Don't assume NaNs in non-floating-point columns" },
      { pr: 3830, status: "open", author: "hcrosse", ko: "프로젝션의 잘못된 primitive 타입 불일치 거부", en: "Reject invalid primitive type mismatches in projection" },
      { pr: 3819, status: "open", author: "fivetran-MichaelLee", ko: "디코딩할 수 없는 매니페스트 bounds 건너뛰기", en: "Skip manifest bounds that cannot be decoded" },
      { pr: 3806, status: "open", author: "ump45nose", ko: "첫 필드가 아니어도 Parquet field id 감지", en: "Detect Parquet field ids on any field" },
      { pr: 3771, status: "open", author: "Gri-ffin", ko: "list · map 안의 값을 metrics 에서 제외", en: "Skip values inside lists and maps in metrics" },
      { pr: 3756, status: "open", author: "Shekharrajak", ko: "name-mapped 읽기에서 null struct 유지", en: "Preserve null structs in name-mapped reads" },
      { pr: 3754, status: "open", author: "CaptainAni187", ko: "파티션 분할에서 처음 나온 순서 유지", en: "Keep first-occurrence order in the partition splitter" },
      { pr: 3717, status: "open", author: "SAMARTHJAISWAL", ko: "IN · NOT IN 바인딩 시 범위 밖 리터럴 제거", en: "Drop out-of-range literals when binding IN and NOT IN" },
      { pr: 3906, status: "closed", author: "HyukjinKwon", ko: "파티션 식별에 spec ID 포함", en: "Include spec ID in partition identity" },
      { pr: 3905, status: "closed", author: "HyukjinKwon", ko: "이름이 바뀐 컬럼 프로젝션 시 필드 정체성 유지", en: "Preserve field identity when projecting renamed columns" },
      { pr: 3332, status: "closed", author: "fallintoplace", ko: "null 중첩 JSON 리터럴 허용", en: "Accept null nested JSON literals" },
      { pr: 3333, status: "closed", author: "fallintoplace", ko: "raw 리터럴의 float overflow 거부", en: "Reject float overflow in raw literals" },
      { pr: 3438, status: "merged", author: "ewoodbury", ko: "하위 필드가 없을 때도 struct 존재 여부 유지", en: "Preserve struct presence when it has no child fields" },
      { pr: 3437, status: "merged", author: "zhangfengcdt", ko: "ID 없는 파일의 중첩 struct 를 null 로 읽기", en: "Read nested structs in files without field IDs as null" },
      { pr: 3483, status: "merged", author: "anoopj", ko: "승격된 파티션 값·bounds 확장으로 잘못된 pruning 방지", en: "Widen promoted partition values and bounds to avoid wrong pruning" },
      { pr: 3516, status: "merged", author: "anoopj", ko: "파티션 승격 전에 삭제된 엔트리 건너뛰기 (perf)", en: "Skip deleted entries before partition promotion (perf)" },
      { pr: 3386, status: "merged", author: "anoopj", ko: "FLBA decimal page-index 테스트", en: "Tests for FLBA decimal page index" },
      { pr: 3502, status: "merged", author: "ump45nose", ko: "NaN row group bounds 를 might-match 로 처리", en: "Treat NaN row group bounds as might-match" },
      { pr: 3476, status: "merged", author: "spicysharkco", ko: "float JSON 을 Java 처럼 읽기", en: "Read float JSON the same way as Java" },
      { pr: 3432, status: "merged", author: "jopdorp", ko: "원본 컬럼이 지워진 정수 파티션 값 포맷", en: "Format integer partition values whose source column was dropped" },
      { pr: 3253, status: "merged", author: "jopdorp", ko: "스냅샷 작업의 삭제 파일 보고, 매니페스트 재작성", en: "Report deleted files in snapshot operations and rewrite manifests" },
      { pr: 3420, status: "merged", author: "xanderbailey", ko: "원본 컬럼이 지워진 파티션 이름 검사 생략", en: "Skip partition name checks when the source column was dropped" },
      { pr: 3424, status: "merged", author: "anuragmantri", ko: "FileScanTask 에 컬럼 통계 유지 옵션", en: "Option to keep column stats in FileScanTask" },
      { pr: 3377, status: "merged", author: "YuangGao", ko: "REST freshness-aware 테이블 로딩", en: "Freshness-aware table loading for REST" },
      { pr: 3243, status: "merged", author: "advancedxy", ko: "decimal·binary truncate 리터럴 수정", en: "Fix decimal and binary truncate literals" },
      { pr: 3145, status: "merged", author: "linhongyu510", ko: "DV delete task 검증", en: "Validate DV delete tasks" },
      { pr: 3697, status: "merged", author: "c-thiel", coauthor: true, ko: "eq delete 대기자 깨우기", en: "Wake equality-delete waiters" },
      { pr: 3507, status: "merged", author: "rich7420", ko: "비교 불가한 page index bounds 페이지 유지", en: "Keep pages whose page index bounds are not comparable" },
      { pr: 3670, status: "merged", author: "CTTY", ko: "매니페스트 병렬 파싱 (perf)", en: "Parse manifests concurrently (perf)" },
      { pr: 3704, status: "merged", author: "CTTY", ko: "FileScanTask 에 split offsets 전달", en: "Carry split offsets on FileScanTask" },
      { pr: 3698, status: "open", author: "iceberg-kitten", ko: "경로 기반 position delete 의 파티션 검증", en: "Validate partitions of path-based position deletes" },
      { pr: 3624, status: "open", author: "darshpatel1052", ko: "Parquet leaf index 로 프로젝션", en: "Project by Parquet leaf index" },
      { pr: 3587, status: "closed", author: "alexanderbianchi", ko: "delete 파일 디코딩을 CPU 런타임에서", en: "Decode delete files on the CPU runtime" },
      { pr: 3566, status: "merged", author: "ewoodbury", ko: "매니페스트 파티션 필드를 ID 로 매칭", en: "Match manifest partition fields by ID" },
      { pr: 3564, status: "merged", author: "CTTY", ko: "MergingSnapshotProducer·ManifestFilter", en: "MergingSnapshotProducer and ManifestFilter" },
      { pr: 3540, status: "merged", author: "comphead", ko: "승격 컬럼 필터링 시 매칭 행 유지", en: "Keep matching rows when filtering promoted columns" },
      { pr: 3537, status: "open", author: "sankarreddy-atlan", ko: "truncate 된 row group 통계로 파일 경계", en: "File boundaries from truncated row group stats" },
      { pr: 3508, status: "open", author: "mattfaltyn", ko: "파일에 없는 nullable 컬럼의 비교 필터링", en: "Comparison filtering on nullable columns missing from the file" },
      { pr: 3485, status: "open", author: "ump45nose", ko: "date→timestamp 승격 컬럼 프로젝션", en: "Project date→timestamp promoted columns" },
      { pr: 3479, status: "closed", author: "lyne7-sc", ko: "이름이 바뀐 컬럼의 필드 정체성 유지", en: "Keep field identity for renamed columns" },
      { pr: 3441, status: "closed", author: "dhruvarya-db", ko: "파티션 스펙 변경 액션", en: "Update partition spec action" },
      { pr: 3357, status: "open", author: "cappyzawa", ko: "안 쓰는 page index 미리 읽기 생략", en: "Skip prefetching unused page indexes" },
      { pr: 3306, status: "closed", author: "LuciferYang", ko: "중첩 required 필드 IS NULL 바인딩", en: "Bind IS NULL on nested required fields" },
      { pr: 3302, status: "merged", author: "mbutrovich", ko: "파일에 없는 컬럼 필터를 파티션 값·initial-default 로 평가", en: "Evaluate filters on missing columns with partition values and initial-default" },
      { pr: 2961, status: "merged", author: "brgr-s", ko: "eq delete 를 해시 키셋으로 RowFilter 안에서 적용", en: "Apply equality deletes inside RowFilter with a hashed key set" },
      { pr: 2921, status: "open", author: "1fanwang", ko: "puffin LZ4 footer 압축", en: "LZ4 footer compression for Puffin" },
      { pr: 2906, status: "open", author: "LuciferYang", ko: "중첩 leaf 컬럼 조건", en: "Predicates on nested leaf columns" },
      { pr: 3087, status: "closed", author: "JanKaul", ko: "delete 적용 e2e 테스트", en: "End-to-end tests for applying deletes" },
      { pr: 3232, status: "closed", author: "laskoviymishka", ko: "DV blob 직렬화", en: "DV blob serialization" },
      { pr: 3291, status: "closed", author: "unikdahal", ko: "파일 단위 position delete 인덱스 로더", en: "Per-file position delete index loader" },
      { pr: 3329, status: "closed", author: "unikdahal", ko: "정렬 position delete writer", en: "Sorted position delete writer" },
      { pr: 3345, status: "closed", author: "unikdahal", ko: "delete 파일 크기 지연 확인", en: "Lazily check delete file sizes" },
    ],
  },
  {
    project: "paimon-rust",
    label: "Paimon-Rust",
    items: [
      { pr: 1497, status: "merged", author: "XiaoHongbo-Hope", ko: "BTree Bloom 필터와 null 비트맵을 스캔 간 공유", en: "Share BTree Bloom filters and null bitmaps across scans" },
      { pr: 1625, status: "merged", author: "QuakeWang", ko: "컴팩션 계획 중 선택한 스냅샷 유지", en: "Preserve the selected snapshot during compaction planning" },
      { pr: 1601, status: "merged", author: "taoran92", ko: "컬럼 이름 변경 후에도 sequence.field 바인딩 유지", en: "Keep sequence.field bindings across column renames" },
      { pr: 1587, status: "merged", author: "QuakeWang", ko: "불확실한 커밋 뒤 DML 재실행 막기", en: "Avoid replaying DML after an uncertain commit" },
      { pr: 1454, status: "open", author: "QuakeWang", ko: "같은 버킷의 오래된 PK DV 컴팩션 거부", en: "Reject stale same-bucket PK DV compaction" },
      { pr: 1329, status: "merged", author: "suxiaogang223", ko: "딕셔너리 인코딩 예산 소진 전 flush", en: "Flush before the dictionary encoding budget runs out" },
      { pr: 1319, status: "merged", author: "PDGGK", ko: "UPDATE 로 버킷 키가 바뀌면 행 이동", en: "Move rows when UPDATE changes the bucket key" },
      { pr: 1214, status: "merged", author: "QuakeWang", ko: "DataFusion replace_tag", en: "DataFusion replace_tag" },
      { pr: 1210, status: "merged", author: "JingsongLi", ko: "Arrow row ID 입력으로 삭제", en: "Delete by Arrow row ID input" },
      { pr: 1188, status: "merged", author: "JingsongLi", ko: "버킷별 append writer 설정 유지", en: "Keep per-bucket append writer settings" },
      { pr: 1176, status: "merged", author: "QuakeWang", ko: "non-DE append 테이블 full-text prefilter", en: "Full-text prefilter for non-DE append tables" },
      { pr: 1144, status: "merged", author: "JingsongLi", ko: "upsert 용 Arrow 레이아웃 정규화", en: "Normalize Arrow layout for upserts" },
      { pr: 1139, status: "merged", author: "reswqa", ko: "partial-update 삭제 상태 보존", en: "Preserve delete state in partial-update" },
      { pr: 1434, status: "merged", author: "dragonknightk", ko: "partial-update 에서 혼자 온 UPDATE_BEFORE 를 철회로 처리", en: "Treat a lone UPDATE_BEFORE as a retraction in partial-update" },
      { pr: 1417, status: "merged", author: "QuakeWang", ko: "재시도된 스냅샷 게시 뒤 파일 보존", en: "Preserve files after a replayed snapshot publication" },
      { pr: 1267, status: "closed", author: "QuakeWang", ko: "local-cache 확장 제외", en: "Exclude local-cache extension" },
      { pr: 1390, status: "closed", author: "suxiaogang223", ko: "소비된 merge batch 회수", en: "Reclaim consumed merge batches" },
    ],
  },
  {
    project: "paimon",
    label: "Paimon (Java)",
    items: [
      { pr: 12066, status: "merged", author: "taoran92", ko: "PyPaimon PK 벡터 검색 사전 필터의 중복 deletion vector 읽기 제거", en: "Avoid redundant deletion vector reads when pre-filtering PyPaimon primary-key vector searches" },
      { pr: 11800, status: "merged", author: "houlinchn", ko: "$files 에서 time travel 스냅샷의 파티션 나열", en: "List partitions of the time-travel snapshot in $files" },
      { pr: 11798, status: "merged", author: "QuakeWang", ko: "PK sorted-index 스캔에 계획된 스냅샷 사용", en: "Use the planned snapshot for primary-key sorted-index scans" },
      { pr: 12093, status: "open", author: "skyyyy955", ko: "컬럼 이름 변경 시 array 집계 옵션 유지", en: "Preserve array aggregation options on column rename" },
      { pr: 11274, status: "open", author: "houlinchn", ko: "병합이 철회로 시작할 때 partial-update sum 수정", en: "Fix partial-update sums when a merge starts with a retraction" },
    ],
  },
  {
    project: "xtable",
    label: "XTable",
    items: [
      { pr: 1073, status: "open", author: "Indian-boult", ko: "Delta column mapping 메타데이터에 원본 field id 넣지 않기", en: "Keep source field ids out of Delta column mapping metadata" },
      { pr: 1060, status: "open", author: "the-other-tim-brown", ko: "밀리초 컬럼의 Iceberg timestamp 통계를 마이크로초로", en: "Write Iceberg timestamp stats in micros for millisecond columns" },
      { pr: 1058, status: "open", author: "shubhammittal92", ko: "Paimon 파티션 값을 타입 있는 값으로 변환", en: "Convert Paimon partition values to typed values" },
      { pr: 1057, status: "open", author: "shubhammittal92", ko: "레코드 키가 nullable 이 되면 Iceberg identifier 필드 맞추기", en: "Reconcile Iceberg identifier fields when a record key becomes nullable" },
      { pr: 1036, status: "open", author: "sahilkhan786000", ko: "Delta column mapping 에서 generated 파티션 해석 수정", en: "Fix generated partition resolution with Delta column mapping" },
      { pr: 1027, status: "open", author: "Indian-boult", ko: "row-level delete 파일이 있는 Iceberg 소스 동기화 실패 처리", en: "Fail the sync when an Iceberg source has row-level delete files" },
      { pr: 1020, status: "open", author: "Indian-boult", ko: "Delta Standalone timestamp 통계를 밀리초 · UTC 오프셋으로 쓰기", en: "Write Delta Standalone timestamp stats with milliseconds and a UTC offset" },
    ],
  },
  {
    project: "iceberg",
    label: "Iceberg (Java)",
    items: [
      { pr: 19596, status: "open", author: "ksaiharshavinay", ko: "데이터 매니페스트 추가 뒤 파일 크기 요약 믿지 않기", en: "Don't trust the file-size summary after appending a data manifest" },
      { pr: 19522, status: "open", author: "ajanko-shopify", ko: "Flink : 중단된 체크포인트 뒤 IcebergSink upsert 중복 행", en: "Flink: duplicate rows in IcebergSink upsert after an aborted checkpoint" },
      { pr: 19473, status: "open", author: "jin-won-park", ko: "startsWith residual 의 null 파티션 값 처리", en: "Handle null partition values in startsWith residuals" },
      { pr: 19436, status: "open", author: "Shahzeb-DataEngineer", ko: "lt · ltEq 가 NULL 과 매칭되던 문제", en: "lt/ltEq matching NULL values in evaluators" },
      { pr: 19427, status: "closed", author: "HyukjinKwon", ko: "position delete 재작성 그룹에서 파티션 스펙 섞지 않기", en: "Don't mix partition specs in position delete rewrite groups" },
      { pr: 18626, status: "merged", author: "kinolaev", ko: "추가된 데이터 파일은 동시 DV 검증 생략", en: "Skip concurrent DV validation for added data files" },
      { pr: 18478, status: "merged", author: "jiwen624", ko: "timestamp_ns 파티션 IN/NOT IN 오류", en: "Fix IN/NOT IN on timestamp_ns partitions" },
      { pr: 18997, status: "open", author: "regadas", ko: "ManifestReader 에 addedFiles·deletedFiles 추가", en: "Add addedFiles and deletedFiles to ManifestReader" },
      { pr: 18993, status: "open", author: "fmorillo7694", ko: "v4 테이블에서 새 equality delete 거부", en: "Reject new equality deletes in v4 tables" },
      { pr: 18981, status: "open", author: "iceberg-kitten", ko: "delete 파일 제거 시 append 로 분류하지 않기", en: "Avoid append classification when removing delete files" },
      { pr: 18846, status: "open", author: "jiwen624", ko: "CoW 와 eq delete 경합 시 삭제 행 부활", en: "Deleted rows resurrected when CoW races with equality deletes" },
      { pr: 18673, status: "closed", author: "rajendrag", ko: "메타데이터 삭제에서 null 파티션 보존", en: "Preserve null partitions in metadata deletes" },
      { pr: 18631, status: "merged", author: "mikepapadim", ko: "delete 파일 복사 시 equality field ID 보존", en: "Keep equality field IDs when copying delete files" },
      { pr: 18622, status: "open", author: "Neuw84", ko: "UUID bounds unsigned 정렬", en: "Unsigned ordering for UUID bounds" },
      { pr: 18617, status: "open", author: "autoCAT6", ko: "메타데이터 삭제의 NULL 의미 보존", en: "Preserve NULL semantics in metadata deletes" },
      { pr: 18603, status: "open", author: "sezruby", ko: "UPDATE delete 충돌 범위 축소", en: "Narrow the delete conflict scope for UPDATE" },
      { pr: 18495, status: "closed", author: "ebyhr", ko: "1.11.x 백포트 : DV 공유 Puffin 보존", en: "1.11.x backport: preserve Puffin files shared by DVs" },
      { pr: 18268, status: "closed", author: "zhang-arvin", ko: "고아 merged DV Puffin 삭제", en: "Delete orphaned merged DV Puffin files" },
      { pr: 18224, status: "open", author: "hemanthboyina", ko: "동시에 추가된 DV 감지", en: "Detect concurrently added DVs" },
      { pr: 18343, status: "closed", author: "grantatspothero", ko: "delete file index 병렬 로딩", en: "Load the delete file index in parallel" },
    ],
  },
];

export function issueUrl(project: ProjectKey, num: number) {
  return `https://github.com/${PROJECTS[project].repo}/issues/${num}`;
}

export function threadUrl(id: string) {
  return `https://lists.apache.org/thread/${id}`;
}

export function prUrl(project: ProjectKey, pr: number, anchor?: string) {
  return `https://github.com/${PROJECTS[project].repo}/pull/${pr}${anchor ? `#${anchor}` : ""}`;
}
