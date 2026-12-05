<script>
	import { startDiscordLogin } from '#lib/auth.js';

	let busy = $state(false);
	let error = $state('');

	async function login() {
		busy = true;
		error = '';
		try {
			await startDiscordLogin();
		} catch (err) {
			error = err.message;
			busy = false;
		}
	}
</script>

<h1>Le Désordre Hivernal</h1>

<section class="card">
	<p>L'appli est réservée aux personnes du serveur Discord du Désordre.</p>
	<button class="primary" onclick={login} disabled={busy}>
		{busy ? 'Redirection…' : 'Se connecter avec Discord'}
	</button>
	{#if error}<p class="error">{error}</p>{/if}
</section>

<section class="card small muted">
	<p>
		On ne récupère que ton pseudo et tes rôles sur le serveur, pas ton adresse email. Toutes
		les données de l'appli sont effacées automatiquement le 10 janvier 2027.
	</p>
</section>

<p><a href="/urgences">Urgences (accessibles sans connexion)</a></p>
