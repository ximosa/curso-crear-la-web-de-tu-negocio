import type { APIRoute } from 'astro';
import { RESOURCES } from '../../lib/resources';

export function getStaticPaths() {
  return RESOURCES.map((resource) => ({
    params: { fileName: resource.fileName },
    props: { resource },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { resource } = props;
  return new Response(resource.contentMarkdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename="${resource.fileName}"`,
    },
  });
};
