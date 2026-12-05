<script>
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { completeDiscordLogin } from '#lib/auth.js';

	let error = $state('');

	$effect(() => {
		completeDiscordLogin(page.url.searchParams)
			.then(() => goto('/', { replaceState: true }))
			.catch((err) => (error = err.message));
	});
</script>

{#if error}
	<h1>Oups</h1>
	<p class="error">{error}</p>
	<a class="button" href="/connexion">Réessayer</a>
{:else}
	<p class="muted">Connexion en cours…</p>
{/if}
