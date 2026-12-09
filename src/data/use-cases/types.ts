export interface UseCase {
  id: string;
  actor: string;
  goal: string;
  flow: string;
  outcome: string;
  source: string;
  sourceLabel: string;
}

export interface UseCaseCatalog {
  project: string;
  slug: string;
  cases: UseCase[];
}
