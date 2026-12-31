import { component$ } from '@qwik.dev/core';
import { useDocumentHead, useLocation } from '@qwik.dev/router';

/**
 * The RouterHead component is placed inside of the document `<head>` element.
 */
export const RouterHead = component$(() => {
  const head = useDocumentHead();
  const loc = useLocation();
  const canonical = new URL(loc.url.pathname, loc.url.origin).href;
  // Nested Markdown routes can supply a more specific description than their layout.
  const description = head.meta
    .filter((item) => item.name === 'description')
    .at(-1)?.content;

  return (
    <>
      <title>{`${head.title}`}</title>
      <meta content={`${head.title}`} property="og:title" />
      <meta content="#5CBDF4" name="theme-color" />
      <meta content={canonical} property="og:url" />
      <meta content="website" property="og:type" />
      {description && (
        <>
          <meta name="description" content={description} />
          <meta property="og:description" content={description} />
        </>
      )}

      <link rel="canonical" href={canonical} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="apple-touch-icon" href="/favicon.png" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {head.meta
        .filter((item) => item.name !== 'description')
        .map(({ httpEquiv, ...meta }, i) => (
          <meta
            {...meta}
            content={
              meta.property === 'og:image' && meta.content
                ? new URL(meta.content, loc.url).href
                : meta.content
            }
            http-equiv={httpEquiv}
            key={i}
          />
        ))}

      {head.links.map((l, i) => (
        <link {...l} key={i} />
      ))}

      {head.styles.map((s, i) => (
        <style {...s.props} key={i} dangerouslySetInnerHTML={s.style} />
      ))}

      {head.scripts.map((s, i) => (
        <script {...s.props} key={i} dangerouslySetInnerHTML={s.script} />
      ))}
    </>
  );
});
