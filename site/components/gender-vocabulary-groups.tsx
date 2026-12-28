"use client";
import Image from "next/image";
import type { ReactNode } from "react";
import { avatarDetails } from "@/lib/avatar-preference";

export type VocabularyGroup = "feminine" | "masculine" | "other";
export const vocabularyGroups: VocabularyGroup[] = ["feminine", "masculine", "other"];
export function vocabularyGroup(gender?: string): VocabularyGroup {
  return gender === "masculine" || gender === "feminine" ? gender : "other";
}
export function GenderVocabularyHeader({ group }: { group: VocabularyGroup }) {
  const avatar = group === "feminine" ? avatarDetails.female : group === "masculine" ? avatarDetails.male : null;
  return <header className="pg-vocab-group-header">
    {avatar && <Image src={avatar.image} alt={avatar.name} width={76} height={76} className="pg-vocab-avatar" />}
    <h3>{group === "other" ? "Other words and phrases" : group + " forms"}</h3>
  </header>;
}
export function GenderVocabularyGroups<T>({ items, getGroup, renderItem }: {
  items: T[]; getGroup: (item: T) => VocabularyGroup; renderItem: (item: T, index: number) => ReactNode;
}) {
  const groups = vocabularyGroups.map(group => ({ group, items: items.filter(item => getGroup(item) === group) })).filter(x => x.items.length);
  return <div className="pg-vocab-groups" data-group-count={groups.length}>{groups.map(({ group, items }) =>
    <section key={group} className="pg-vocab-group">
      <GenderVocabularyHeader group={group} />
      <div className="pg-vocab-word-list">{items.map(renderItem)}</div>
    </section>)}</div>;
}
