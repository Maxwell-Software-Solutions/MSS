/**
 * Types for the JSON-LD nodes the generators return.
 *
 * `StructuredData` renders every node as its own <script type="application/ld+json">, so every node carries
 * '@context'. Nodes point at each other by '@id' only.
 */

/** One JSON-LD node, ready to serialise. */
export interface JsonLdNode {
  '@context': 'https://schema.org';
  '@type': string;
  '@id'?: string;
  [key: string]: unknown;
}

/** A reference to another node. */
export interface IdRef {
  '@id': string;
}

/** Page languages the site is built in. */
export type SchemaLang = 'en' | 'lt';
