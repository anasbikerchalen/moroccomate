import { register } from 'node:module';

const loaderSource = `
export async function load(url, context, nextLoad) {
  if (/\\.(webp|jpe?g|png|svg|gif|avif)$/i.test(url)) {
    return {
      format: 'module',
      shortCircuit: true,
      source: 'export default "stub-asset.webp";',
    };
  }
  return nextLoad(url, context);
}
`;

register(`data:text/javascript,${encodeURIComponent(loaderSource)}`);
