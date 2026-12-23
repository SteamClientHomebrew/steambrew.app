import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { PluginDownloads } from '../../../Database';
import { GetPluginMetadata } from '../GetPluginMetadata';

const BUILD_TYPES = {
	star: { ext: 'star', contentType: 'application/octet-stream' },
	loose: { ext: 'zip', contentType: 'application/zip' },
};

/**
 * A plugin that moved between formats keeps its old build on disk, so the format has to come
 * from the plugin database. Falling back to whichever file exists would serve the outdated one.
 */
const GetBuildCandidates = async (pluginId: string) => {
	try {
		const entry = (await GetPluginMetadata()).find((plugin) => plugin.id === pluginId);
		if (entry) return [BUILD_TYPES[entry.format ?? 'loose']];
	} catch (error) {
		console.error('Failed to look up plugin format, preferring star builds:', error);
	}

	return [BUILD_TYPES.star, BUILD_TYPES.loose];
};

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);

	const pluginId = searchParams.get('id');
	const downloadName = searchParams.get('n') || 'plugin.zip';

	if (!pluginId) {
		return new Response('Missing plugin ID', { status: 400 });
	}

	if (!/^[a-f0-9]{40}$/.test(pluginId)) {
		return new Response('Invalid plugin ID', { status: 400 });
	}

	const pluginsDir = process.env.PLUGINS_DIR;
	if (!pluginsDir) return new Response('PLUGINS_DIR not configured', { status: 500 });

	let contents: Buffer | undefined;
	let contentType = 'application/zip';

	for (const candidate of await GetBuildCandidates(pluginId)) {
		try {
			contents = await readFile(join(pluginsDir, `${pluginId}.${candidate.ext}`));
			contentType = candidate.contentType;
			break;
		} catch {
			continue;
		}
	}

	if (!contents) {
		return new Response(JSON.stringify({ error: 'File not found.' }), { status: 404 });
	}

	try {
		PluginDownloads.increment(pluginId);
	} catch (err) {
		console.error('Error updating download count:', err);
	}

	return new Response(new Uint8Array(contents), {
		headers: {
			'Content-Type': contentType,
			'Content-Disposition': `attachment; filename="${downloadName}"`,
		},
	});
}
