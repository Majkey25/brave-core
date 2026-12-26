// Cheerio Select and css-select 5 still use the node predicates removed in domutils 4.
export * from "domutils-core";
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from "domhandler";
