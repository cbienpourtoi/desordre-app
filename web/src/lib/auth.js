import { pb } from './pb.js';

const STORAGE_KEY = 'desordre.oauth';

// Scopes demandés à Discord : l'identité et l'appartenance au serveur.
// Pas « email » : on ne collecte pas l'adresse.
const DISCORD_SCOPES = 'identify guilds.members.read';

function redirectUrl() {
	return `${location.origin}/auth/callback`;
}

/** Démarre la connexion : redirige vers Discord. */
export async function startDiscordLogin() {
	const methods = await pb.collection('users').listAuthMethods();
	const provider = methods.oauth2?.providers?.find((p) => p.name === 'discord');
	if (!provider) {
		throw new Error("La connexion Discord n'est pas encore configurée sur le serveur.");
	}

	const redirect = redirectUrl();
	try {
		localStorage.setItem(
			STORAGE_KEY,
			JSON.stringify({ state: provider.state, codeVerifier: provider.codeVerifier, redirect })
		);
	} catch {
		throw new Error("Ton navigateur bloque le stockage local : la connexion n'est pas possible.");
	}

	const url = new URL(provider.authURL + encodeURIComponent(redirect));
	url.searchParams.set('scope', DISCORD_SCOPES);
	location.href = url.toString();
}

/**
 * Termine la connexion au retour de Discord.
 * @param {URLSearchParams} params
 */
export async function completeDiscordLogin(params) {
	let saved = null;
	try {
		saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
		localStorage.removeItem(STORAGE_KEY);
	} catch {
		saved = null;
	}

	if (params.get('error')) {
		throw new Error('Connexion annulée.');
	}
	if (!saved || !params.get('code')) {
		throw new Error('La connexion a expiré, recommence depuis le début.');
	}
	if (params.get('state') !== saved.state) {
		throw new Error('La vérification de sécurité a échoué, recommence.');
	}

	try {
		await pb
			.collection('users')
			.authWithOAuth2Code('discord', params.get('code'), saved.codeVerifier, saved.redirect);
	} catch (err) {
		// Message du hook serveur (ex. : pas membre du serveur Discord).
		const message = err?.response?.message || err?.message;
		throw new Error(message || 'La connexion a échoué.');
	}
}

export function logout() {
	pb.authStore.clear();
}
