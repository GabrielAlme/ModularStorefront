import { RegExpMatcher, englishDataset, englishRecommendedTransformers } from "obscenity";

const ALLOWED = ["hell", "damn"];

const dataset = englishDataset.build();

const profanityMatcher = new RegExpMatcher({
    ...dataset,
    ...englishRecommendedTransformers,
    whitelistedTerms: [...(dataset.whitelistedTerms ?? []), ...ALLOWED],
});

//checks a single string of text
export function containsProfanity(text) {
    return profanityMatcher.hasMatch(text);
}

//checks a slug, including with its dashes removed so "bad-word" can't sneak past as two words
export function slugHasProfanity(slug) {
    return containsProfanity(slug) || containsProfanity(slug.replace(/-/g, ""));
}

//checks every string anywhere inside a panel's data
export function hasProfanity(value) {
    if (typeof value === "string") return containsProfanity(value);
    if (Array.isArray(value)) return value.some(hasProfanity);
    if (value && typeof value === "object") return Object.values(value).some(hasProfanity);
    return false;
}